// Run against a local production build or preview: BASE_URL=http://localhost:3100 MEMBER_ENABLED=0 node tests/membership-smoke.mjs
import assert from "node:assert/strict";
const base = process.env.BASE_URL ?? "http://localhost:3000";
const expected = process.env.MEMBER_ENABLED === "1" ? 401 : 503;
const get = path => fetch(base + path, { redirect: "manual" });
for (const path of ["/", "/articles/anito-cel-vs-carvykti", "/directory/lentiviral-vector-cdmo", "/tracker", "/tools/lvv-cogs-calculator", "/tools/cdmo-scorecard", "/collaborate", "/request-cdmo-shortlist", "/members"]) {
  const res = await get(path);
  assert.equal(res.status, 200, path);
  console.log("Public page:", path, res.status);
  await res.arrayBuffer();
}
for (const dataset of ["global","us","asia","europe","plasmid","upstream","downstream","clinical","sales-model"]) {
  const res = await get("/api/member/download?dataset=" + dataset);
  assert.equal(res.status, expected, dataset);
  assert.match(res.headers.get("cache-control") ?? "", /no-store/);
  assert.equal(res.headers.get("content-disposition"),null);
}
const items = await get("/api/member/items");
assert.equal(items.status,expected);
assert.match(items.headers.get("cache-control") ?? "", /no-store/);
const session = await get("/api/member/session");
assert.deepEqual(await session.json(), {member:null,enabled:expected===401});
const csrf = await fetch(base+"/api/member/auth", {method:"POST",headers:{"Origin":"https://unrelated.example","Content-Type":"application/json"},body:JSON.stringify({action:"send",email:"nobody@example.com",agreed:true})});
assert.equal(csrf.status,403);
console.log("Anonymous downloads and saved records denied; session and origin protection passed.");
