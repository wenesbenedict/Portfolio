import { createReadStream, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createContactApi } from './contact-api.mjs'
import { loadEnvironment } from './env.mjs'

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const publicRoot = resolve(projectRoot, 'dist')
const indexFile = join(publicRoot, 'index.html')
const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.xml': 'application/xml; charset=utf-8',
}
const handleApiRequest = createContactApi({ env: loadEnvironment() })

function securityHeaders(response, allowSameOriginFrame = false) {
  response.setHeader('x-content-type-options', 'nosniff')
  response.setHeader('referrer-policy', 'strict-origin-when-cross-origin')
  response.setHeader('x-frame-options', allowSameOriginFrame ? 'SAMEORIGIN' : 'DENY')
  response.setHeader('permissions-policy', 'camera=(), microphone=(), geolocation=()')
}

function sendFile(request, response, filePath, immutable = false) {
  const file = statSync(filePath)
  securityHeaders(response, extname(filePath).toLowerCase() === '.pdf')
  response.writeHead(200, {
    'content-type': mimeTypes[extname(filePath).toLowerCase()] ?? 'application/octet-stream',
    'content-length': file.size,
    'cache-control': immutable ? 'public, max-age=31536000, immutable' : 'no-cache',
    'x-content-type-options': 'nosniff',
  })
  if (request.method === 'HEAD') {
    response.end()
    return
  }
  createReadStream(filePath).pipe(response)
}

async function serveStatic(request, response) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    securityHeaders(response)
    response.writeHead(405, { allow: 'GET, HEAD', 'content-type': 'text/plain; charset=utf-8' })
    response.end('Method not allowed.')
    return
  }

  let pathname
  try {
    pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname)
  } catch {
    response.writeHead(400)
    response.end('Bad request.')
    return
  }

  const requestedFile = resolve(publicRoot, `.${pathname}`)
  const pathFromRoot = relative(publicRoot, requestedFile)
  const isInsideRoot = pathFromRoot === '' || (
    pathFromRoot !== '..' &&
    !pathFromRoot.startsWith(`..${sep}`) &&
    !pathFromRoot.startsWith(sep)
  )

  if (!isInsideRoot) {
    response.writeHead(404)
    response.end('Not found.')
    return
  }

  try {
    const file = statSync(requestedFile)
    if (file.isFile()) {
      sendFile(request, response, requestedFile, pathname.startsWith('/assets/'))
      return
    }
  } catch {
    // Unknown paths fall back to the single-page application entry point.
  }

  try {
    sendFile(request, response, indexFile)
  } catch {
    response.writeHead(503, { 'content-type': 'text/plain; charset=utf-8' })
    response.end('Production site files are missing. Run npm run build first.')
  }
}

const port = Number.parseInt(process.env.PORT ?? '4173', 10)
const host = process.env.HOST ?? '0.0.0.0'
if (!Number.isInteger(port) || port < 1 || port > 65_535) {
  throw new Error('PORT must be an integer between 1 and 65535.')
}

const server = createServer(async (request, response) => {
  try {
    if (request.url?.startsWith('/api/')) {
      await handleApiRequest(request, response)
      return
    }
    await serveStatic(request, response)
  } catch (error) {
    console.error('[server] request failed:', error?.message ?? 'unknown error')
    if (!response.headersSent) response.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' })
    if (!response.writableEnded) response.end('Internal server error.')
  }
})

server.requestTimeout = 15_000
server.headersTimeout = 10_000
server.keepAliveTimeout = 5_000
server.listen(port, host, () => {
  console.log(`Portfolio server listening at http://${host}:${port}`)
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(() => process.exit(0))
    server.closeIdleConnections?.()
  })
}
