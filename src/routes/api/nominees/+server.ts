import { CURRENT_EVENT } from "#lib/constants.ts"

export const GET = async ({ url }) => {
  if (url.searchParams.get("lookup") != null) {
    const { default: lookup } = await import(`#lib/data/${CURRENT_EVENT}/lookup.json`, { with: { type: "json" } })
    return Response.json(lookup)
  }

  const { default: nominees } = await import(`#lib/data/${CURRENT_EVENT}/nominees.json`, { with: { type: "json" } })
  return Response.json(nominees)
}