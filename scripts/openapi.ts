export interface OpenApiOperation {
  operationId?: string
  responses?: Record<
    string,
    { content?: Record<string, unknown> } | undefined
  >
  tags?: ReadonlyArray<string>
}

export interface OpenApiDocument {
  components?: { schemas?: Record<string, unknown> }
  openapi?: string
  paths?: Record<string, Record<string, OpenApiOperation>>
}

export const HTTP_METHODS = new Set([
  'delete',
  'get',
  'head',
  'options',
  'patch',
  'post',
  'put',
  'trace',
])

export const camelCase = (value: string): string =>
  value
    .replace(/[-_]+([a-zA-Z0-9])/g, (_, character: string) =>
      character.toUpperCase(),
    )
    .replace(/^[A-Z]/, (character) => character.toLowerCase())

export const pascalCase = (value: string): string => {
  const camel = camelCase(value)
  return camel.length ? `${camel[0]?.toUpperCase()}${camel.slice(1)}` : camel
}

/** The committed schema the package is generated from. */
export const schemaFile = new URL('../openapi/openapi.json', import.meta.url)
export const readSchema = (): Promise<OpenApiDocument> =>
  Bun.file(schemaFile).json()

export const operationsOf = (document: OpenApiDocument) =>
  Object.values(document.paths ?? {}).flatMap((path) =>
    Object.entries(path)
      .filter(([method]) => HTTP_METHODS.has(method))
      .map(([method, operation]) => ({ method, operation })),
  )
