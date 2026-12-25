import { createOoreClient } from '../src/client.js'

/** A client whose requests are answered by `respond`. */
export const clientWith = (
  respond: (request: Request) => Response | Promise<Response>,
  token: string | (() => string) = 'secret-token',
) =>
  createOoreClient({
    baseUrl: 'https://oore.test',
    fetch: (async (request: Request) =>
      respond(request)) as unknown as typeof globalThis.fetch,
    token,
  })
