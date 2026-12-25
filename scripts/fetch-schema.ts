import {
  operationsOf,
  readSchema,
  schemaFile,
  type OpenApiDocument,
} from './openapi'
import { fetchSchema } from './schema-source'

const { schemaUrl, response } = await fetchSchema(process.env.OORE_OPENAPI_URL)
if (!response.ok) {
  throw new Error(
    `Could not fetch ${schemaUrl}: ${response.status} ${response.statusText}`,
  )
}

const schema = (await response.json()) as OpenApiDocument
if (!schema.openapi?.startsWith('3.') || !schema.paths) {
  throw new Error(`${schemaUrl} did not return an OpenAPI 3 document`)
}

const operationIdsOf = (document: OpenApiDocument) =>
  operationsOf(document).map(({ operation }) => operation.operationId)

const operationIds = operationIdsOf(schema)
if (
  operationIds.some((operationId) => !operationId) ||
  new Set(operationIds).size !== operationIds.length
) {
  throw new Error('Every operation must have a unique operationId')
}

// A sync must never silently drop operations or schemas: a stale or
// partial source would otherwise ship a release that removes live APIs.
const current = await readSchema()
const removedOperations = operationIdsOf(current).filter(
  (operationId) => !operationIds.includes(operationId),
)
const removedSchemas = Object.keys(current.components?.schemas ?? {}).filter(
  (name) => !(name in (schema.components?.schemas ?? {})),
)
if (
  (removedOperations.length > 0 || removedSchemas.length > 0) &&
  process.env.OORE_ALLOW_SCHEMA_REMOVALS !== 'true'
) {
  throw new Error(
    [
      `${schemaUrl} removes ${removedOperations.length} operations and ${removedSchemas.length} schemas.`,
      ...removedOperations.map((operationId) => `  operation ${operationId}`),
      ...removedSchemas.map((name) => `  schema ${name}`),
      'Set OORE_ALLOW_SCHEMA_REMOVALS=true to accept the removals.',
    ].join('\n'),
  )
}

await Bun.write(schemaFile, `${JSON.stringify(schema, null, 2)}\n`)

console.log(`Fetched ${operationIds.length} operations from ${schemaUrl}.`)
