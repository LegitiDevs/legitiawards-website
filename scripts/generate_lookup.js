import nominees from "#lib/data/cla2027/nominees.json" with { type: "json" }

let uniqueNominees = [];
for (let category in nominees.category) {
  let currCategory = nominees.category[category];
  for (let nominee of currCategory) {
    if (uniqueNominees.includes(nominee)) continue
    uniqueNominees.push(nominee)
  }
}

let lookup = {}

for (let nominee of uniqueNominees) {
  lookup[nominee] = {}

  let legitiDevsRes = await fetch(`https://api.legiti.dev/v4/worlds/${nominee}`)
  if (legitiDevsRes.ok) {
    let data = await legitiDevsRes.json();
    lookup[nominee] = {title: data.name, subtitle: data.owner_name}
    continue
  }

  let playerDBRes = await fetch(`https://playerdb.co/api/player/minecraft/${nominee}`)
  if (playerDBRes.ok) {
    let data = await playerDBRes.json();
    lookup[nominee] = {title: data.data.player.username}
    continue
  }

  lookup[nominee] = {title: nominee}
}

console.log(JSON.stringify(lookup, null, 2))