interface GitHubRelease {
  tag_name: string
  draft: boolean
  published_at: string | null
}

const SOURCE_REPOSITORY = 'karyalabs/oore'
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
  return { schemaUrl, response: await request(schemaUrl) }
}
