import nominees from "#lib/data/cla2027/nominees.json" with {type: "json"}

export const GET = () => {
  return Response.json(nominees)
}