import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { afterEach, test } from 'node:test'
import { createContactApi } from './contact-api.mjs'

const activeServers = new Set()
const configuredEnv = {
  RESEND_API_KEY: 'test-key',
  CONTACT_FROM_EMAIL: 'Portfolio <portfolio@example.com>',
  CONTACT_TO_EMAIL: 'owner@example.com',
}

async function startApi(options = {}) {
  const handle = createContactApi(options)
  const server = createServer((request, response) => {
    void handle(request, response)
  })
  await new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', resolve)
  })
  activeServers.add(server)
  const address = server.address()
  return {
    server,
    url: `http://127.0.0.1:${address.port}`,
  }
}

afterEach(async () => {
  await Promise.all([...activeServers].map((server) => new Promise((resolve) => {
    server.close(() => resolve())
    server.closeAllConnections?.()
  })))
  activeServers.clear()
})

test('health endpoint reports readiness without exposing credentials', async () => {
  const { url } = await startApi({ env: configuredEnv })
  const response = await fetch(`${url}/api/health`)
  const payload = await response.json()

  assert.equal(response.status, 200)
  assert.match(response.headers.get('x-request-id'), /^[0-9a-f-]{36}$/)
  assert.deepEqual(payload, { status: 'ok', contactDeliveryConfigured: true })
  assert.equal(JSON.stringify(payload).includes('test-key'), false)
})

test('valid contact messages are delivered once with normalized email', async () => {
  const sent = []
  const { url } = await startApi({
    env: configuredEnv,
    sendEmail: async (contact) => sent.push(contact),
  })
  const response = await fetch(`${url}/api/contact`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      name: 'Wenes Benedict',
      email: 'WENES@example.com',
      message: 'Hello, I would like to discuss a project.',
    }),
  })

  assert.equal(response.status, 200)
  assert.equal((await response.json()).ok, true)
  assert.deepEqual(sent, [{
    name: 'Wenes Benedict',
    email: 'wenes@example.com',
    message: 'Hello, I would like to discuss a project.',
  }])
})

test('invalid payloads are rejected before delivery', async () => {
  const { url } = await startApi({
    env: configuredEnv,
    sendEmail: async () => assert.fail('invalid submissions must not be sent'),
  })
  const response = await fetch(`${url}/api/contact`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'A', email: 'not-an-email', message: 'short' }),
  })

  assert.equal(response.status, 400)
  assert.match((await response.json()).error, /Name must be/)
})

test('contact submissions fail honestly when delivery is not configured', async () => {
  const { url } = await startApi({ env: {} })
  const response = await fetch(`${url}/api/contact`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      name: 'A Visitor',
      email: 'visitor@example.com',
      message: 'A sufficiently long message.',
    }),
  })

  assert.equal(response.status, 503)
  assert.match((await response.json()).error, /not configured/)
})

test('contact endpoint rate-limits repeated submissions', async () => {
  const { url } = await startApi({ env: configuredEnv, limit: 1, sendEmail: async () => {} })
  const submit = () => fetch(`${url}/api/contact`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      name: 'A Visitor',
      email: 'visitor@example.com',
      message: 'A sufficiently long message.',
    }),
  })

  assert.equal((await submit()).status, 200)
  const limited = await submit()
  assert.equal(limited.status, 429)
  assert.equal(limited.headers.get('retry-after'), '900')
})

test('oversized requests are rejected', async () => {
  const { url } = await startApi({ env: configuredEnv })
  const response = await fetch(`${url}/api/contact`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ message: 'x'.repeat(11_000) }),
  })

  assert.equal(response.status, 413)
})
