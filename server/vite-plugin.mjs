import { createContactApi } from './contact-api.mjs'

function mountApi(middlewares, env) {
  const handleApiRequest = createContactApi({ env })

  middlewares.use((request, response, next) => {
    if (!request.url?.startsWith('/api/')) {
      next()
      return
    }

    void handleApiRequest(request, response).catch((error) => {
      console.error('[contact-api] unexpected request failure:', error?.message ?? 'unknown error')
      if (!response.headersSent) {
        response.writeHead(500, {
          'content-type': 'application/json; charset=utf-8',
          'cache-control': 'no-store',
        })
      }
      if (!response.writableEnded) response.end(JSON.stringify({ error: 'Internal server error.' }))
    })
  })
}

export function contactApiPlugin({ env = process.env } = {}) {
  return {
    name: 'portfolio-contact-api',
    configureServer(server) {
      mountApi(server.middlewares, env)
    },
    configurePreviewServer(server) {
      mountApi(server.middlewares, env)
    },
  }
}
