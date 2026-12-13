import { randomUUID } from 'node:crypto'

const MAX_BODY_BYTES = 10 * 1024
const DEFAULT_RATE_LIMIT = 5
const DEFAULT_RATE_WINDOW_MS = 15 * 60 * 1000

class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

function json(response, status, payload, requestId) {
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'x-request-id': requestId,
  })
  response.end(JSON.stringify(payload))
}

async function readJson(request) {
  const contentType = request.headers['content-type'] ?? ''
  if (!contentType.toLowerCase().startsWith('application/json')) {
    throw new HttpError(415, 'Send this request as JSON.')
  }

  const contentLength = Number(request.headers['content-length'])
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    request.resume()
    throw new HttpError(413, 'Your message is too large. Please shorten it and try again.')
  }

  const chunks = []
  let size = 0
  for await (const chunk of request) {
    size += chunk.length
    if (size > MAX_BODY_BYTES) {
      request.resume()
      throw new HttpError(413, 'Your message is too large. Please shorten it and try again.')
    }
    chunks.push(chunk)
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw new HttpError(400, 'The request body must be valid JSON.')
  }
}

function validateContact(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'Please provide your name, email, and message.')
  }

  // Quietly accept bot submissions without sending or revealing the honeypot.
  if (typeof body.website === 'string' && body.website.trim()) return null

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (name.length < 2 || name.length > 100) {
    throw new HttpError(400, 'Name must be between 2 and 100 characters.')
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new HttpError(400, 'Please enter a valid email address.')
  }
  if (message.length < 10 || message.length > 5000) {
    throw new HttpError(400, 'Message must be between 10 and 5,000 characters.')
  }

  return { name, email, message }
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }
    return entities[character]
  })
}

async function sendWithResend(contact, env) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.RESEND_API_KEY}`,
      'content-type': 'application/json',
    },
    signal: AbortSignal.timeout(10_000),
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL,
      to: [env.CONTACT_TO_EMAIL],
      reply_to: contact.email,
      subject: 'Portfolio contact message',
      text: `${contact.name} (${contact.email}) sent a message:\n\n${contact.message}`,
      html: `<p><strong>${escapeHtml(contact.name)}</strong> &lt;${escapeHtml(contact.email)}&gt; sent a message:</p><pre style="white-space:pre-wrap;font:inherit">${escapeHtml(contact.message)}</pre>`,
    }),
  })

  if (!response.ok) {
    throw new Error(`Resend returned HTTP ${response.status}`)
  }
}

export function createContactApi({
  env = process.env,
  sendEmail = sendWithResend,
  now = Date.now,
  limit = DEFAULT_RATE_LIMIT,
  windowMs = DEFAULT_RATE_WINDOW_MS,
} = {}) {
  const requestsByIp = new Map()

  function isRateLimited(ip) {
    const currentTime = now()
    let entry = requestsByIp.get(ip)
    if (!entry || currentTime >= entry.resetAt) {
      entry = { count: 0, resetAt: currentTime + windowMs }
      requestsByIp.set(ip, entry)
    }
    entry.count += 1

    if (requestsByIp.size > 10_000) {
      for (const [key, value] of requestsByIp) {
        if (currentTime >= value.resetAt) requestsByIp.delete(key)
      }
      while (requestsByIp.size > 10_000) {
        requestsByIp.delete(requestsByIp.keys().next().value)
      }
    }

    return entry.count > limit
  }

  return async function handleApiRequest(request, response) {
    const pathname = new URL(request.url ?? '/', 'http://localhost').pathname
    if (!pathname.startsWith('/api/')) return false

    const requestId = randomUUID()
    if (pathname === '/api/health') {
      if (request.method !== 'GET') {
        json(response, 405, { error: 'Method not allowed.' }, requestId)
      } else {
        json(response, 200, {
          status: 'ok',
          contactDeliveryConfigured: Boolean(
            env.RESEND_API_KEY && env.CONTACT_FROM_EMAIL && env.CONTACT_TO_EMAIL,
          ),
        }, requestId)
      }
      return true
    }

    if (pathname !== '/api/contact') {
      json(response, 404, { error: 'API route not found.' }, requestId)
      return true
    }

    if (request.method !== 'POST') {
      response.setHeader('allow', 'POST')
      json(response, 405, { error: 'Method not allowed.' }, requestId)
      return true
    }

    const ip = request.socket?.remoteAddress ?? 'unknown'
    if (isRateLimited(ip)) {
      response.setHeader('retry-after', String(Math.ceil(windowMs / 1000)))
      json(response, 429, { error: 'Too many messages. Please try again later.' }, requestId)
      return true
    }

    try {
      const contact = validateContact(await readJson(request))
      if (!contact) {
        json(response, 200, { ok: true }, requestId)
        return true
      }

      if (!env.RESEND_API_KEY || !env.CONTACT_FROM_EMAIL || !env.CONTACT_TO_EMAIL) {
        json(response, 503, {
          error: 'Message delivery is not configured yet. Please use the direct email link instead.',
        }, requestId)
        return true
      }

      await sendEmail(contact, env)
      json(response, 200, { ok: true, message: 'Your message has been sent.' }, requestId)
    } catch (error) {
      if (error instanceof HttpError) {
        json(response, error.status, { error: error.message }, requestId)
      } else {
        // Log only a request ID and provider error; never log submitted contact details.
        console.error(`[contact-api] delivery failed (${requestId}):`, error?.message ?? 'unknown error')
        json(response, 502, {
          error: 'We could not deliver your message right now. Please try again or email directly.',
        }, requestId)
      }
    }

    return true
  }
}
