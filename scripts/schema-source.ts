interface GitHubRelease {
  tag_name: string
  draft: boolean
  published_at: string | null
}

const SOURCE_REPOSITORY = 'oore-ci/oore'
// The newest published Oore release, in any channel. Its spec holds
// only operations that a released server serves. docs.oore.build tracks
// stable only and blocks GitHub-hosted runners, so it is not used.
export async function fetchSchema(
  url: string | undefined,
  request: (url: string, init?: RequestInit) => Promise<Response> = fetch,
) {
  if (url !== undefined) return { schemaUrl: url, response: await request(url) }
  const token = process.env.GITHUB_TOKEN
  const response = await request(
    `https://api.github.com/repos/${SOURCE_REPOSITORY}/releases?per_page=100`,
    {
      headers: {
        accept: 'application/vnd.github+json',
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
    },
  )
  if (!response.ok) {
    throw new Error(
      `Could not list ${SOURCE_REPOSITORY} releases: ${response.status} ${response.statusText}`,
    )
  }
  const latest = ((await response.json()) as Array<GitHubRelease>)
    .filter((release) => !release.draft && release.published_at)
    .sort((a, b) => b.published_at!.localeCompare(a.published_at!))[0]
  if (!latest) throw new Error(`${SOURCE_REPOSITORY} has no published release`)
  const base = `https://raw.githubusercontent.com/${SOURCE_REPOSITORY}/${latest.tag_name}`
  const schemaUrl = `${base}/contracts/openapi.json`
  const spec = await request(schemaUrl)
  // Only pre-extraction releases need the legacy path. Keep the same tag
  // and surface permission errors, throttling and invalid schemas directly.
  if (spec.status !== 404) return { schemaUrl, response: spec }
  const legacy = `${base}/apps/docs/public/openapi.json`
  return { schemaUrl: legacy, response: await request(legacy) }
}
