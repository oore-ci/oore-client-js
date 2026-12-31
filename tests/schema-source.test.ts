import { expect, test } from 'bun:test'
import { fetchSchema } from '../scripts/schema-source'

const base = 'https://raw.githubusercontent.com/karyalabs/oore/v1'
const current = `${base}/contracts/openapi.json`

async function resolve(status: number, override?: string) {
  const paths: string[] = []
  const result = await fetchSchema(override, async (url) => {
    if (
      url === 'https://api.github.com/repos/karyalabs/oore/releases?per_page=100'
    ) {
      return Response.json([
        { tag_name: 'draft', draft: true, published_at: '2026-12-03' },
        { tag_name: 'v0', draft: false, published_at: '2026-12-01' },
        { tag_name: 'v1', draft: false, published_at: '2026-12-02' },
      ])
    }
    paths.push(url)
    return new Response(null, { status })
  })
  return { paths, url: result.schemaUrl, status: result.response.status }
}

test('prefers the published core contract', async () => {
  expect(await resolve(200)).toEqual({
    paths: [current],
    url: current,
    status: 200,
  })
})

test('reports a failed contract request as it is', async () => {
  expect(await resolve(503)).toEqual({
    paths: [current],
    url: current,
    status: 503,
  })
})

test('explicit schema URLs never fall back', async () => {
  const url = 'https://example.org/spec.json'
  expect(await resolve(404, url)).toEqual({ paths: [url], url, status: 404 })
})
