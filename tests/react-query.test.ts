import { expect, test } from 'bun:test'
import { QueryClient } from '@tanstack/react-query'

import { listProjectsOptions } from '../src/react-query.js'
import { clientWith } from './client-with.js'

test('a generated query factory drives cache identity and fetching', async () => {
  const client = clientWith(() =>
    Response.json({
      projects: [],
      total: 0,
    }),
  )
  const queryClient = new QueryClient()
  const options = listProjectsOptions({
    client,
    query: { limit: 20 },
  })

  const result = await queryClient.fetchQuery(options)

  expect(options.queryKey[0]).toEqual({
    _id: 'listProjects',
    baseUrl: 'https://oore.test',
    query: { limit: 20 },
    tags: ['Projects'],
  })
  expect(result).toEqual({ projects: [], total: 0 })
})
