# @oore/client

The TypeScript client for the Oore API, generated from the OpenAPI spec in
karyalabs/oore (`contracts/openapi.json`), plus hand-written helpers.

## Commands

Use Bun 1.4.4.

| Task | Command |
| --- | --- |
| Install | `bun ci` |
| Spec of the newest Oore release | `bun run fetch-schema` |
| Spec of another revision | `OORE_OPENAPI_URL=<url or file://> bun run fetch-schema` |
| Everything, before handoff | `bun run check` |

## Rules

- Do not edit `src/generated` or `openapi/openapi.json` by hand. Fetch the spec,
  run `bun run check` and commit all it generates. CI fails on a dirty tree.
- Fetching fails when the new spec drops an operation or schema. That is a
  breaking change, so ask before setting `OORE_ALLOW_SCHEMA_REMOVALS=true`.
- Change `src/msw-scenarios.ts` when the package's mock scenarios should cover a
  feature. The web demo keeps its own handlers in oore-web `src/demo`.
- Conventional commits (`feat(schema): ...`) drive Release Please. Do not change
  the version or `CHANGELOG.md` by hand. Merging its release pull request
  publishes to npm, so that needs a person's approval.
