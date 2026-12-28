// Refreshes content/dofe-centres.json: the health institutions and orientation institutes that are "Active"
// in the Department of Foreign Employment's own public search:
//   https://foreignjob.dofe.gov.np/Home/MedicalAgency and /Home/OrientationCenter
// Run: node scripts/fetch-dofe-centres.mjs
// Then check the change with `git diff`, run the tests, and publish as usual.
// The better addresses of the ministry's 2082 notice are in content/medical-notice-2082.json, by the portal's id.

import { writeFile } from "node:fs/promises";

const BASE = "https://foreignjob.dofe.gov.np/Home/";

async function get(path) {
  for (let i = 0; i < 3; i++) {
    try {
      const response = await fetch(BASE + path, { signal: AbortSignal.timeout(30_000) });
      if (response.ok) return await response.json();
    } catch {
      // Try again below.
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  throw new Error(`No answer: ${path}`);
}

/** The medical search gives at most 100 rows, so ask by letters until the total it reports is reached. */
async function allMedical() {
  const found = new Map();
  const add = (rows) => rows.forEach((row) => found.set(row.id, row));
  const first = await get("Get_MedicalAgency?Name=");
  const total = first[0].rowTotal;
  add(first);
  for (const letter of "eiaourntslmpchdgbkyvw") {
    if (found.size >= total) break;
    const rows = await get(`Get_MedicalAgency?Name=${letter}`);
    add(rows);
    if (rows.length < 100) continue;
    for (const next of "aeiourntslmpchdgbkyvw") {
      if (found.size >= total) break;
      add(await get(`Get_MedicalAgency?Name=${letter}${next}`));
    }
  }
  if (found.size !== total) throw new Error(`Medical: ${found.size} of ${total} found, nothing saved.`);
  return [...found.values()];
}

const clean = (value) => String(value ?? "").replace(/(&amp;|&)(amp;)*/g, "&").replace(/\s+/g, " ").trim();
const title = (text) => text.toLowerCase().replace(/(^|[\s(,&-])([a-z])/g, (_, before, letter) => before + letter.toUpperCase());

/** "Kathmandu N.P.-9,Gaushala, Kathmandu,BAGMATI" → "Gaushala, Kathmandu-9". The district is kept on its own. */
function shortAddress(raw) {
  const parts = clean(raw).split(",").map((p) => p.trim());
  if (parts.length < 4) return "";
  const local = parts.slice(0, -2);
  let split = 0;
  local.forEach((p, i) => {
    if (/-\d+$/.test(p)) split = i;
  });
  const town = title(
    local
      .slice(0, split + 1)
      .join(", ")
      .replace(/sub-metropolitian city|metropolitian city|rural municipality|municipality|\s*n\.?p\.?(?=-)|\.p\.(?=-)/gi, "")
      .replace(/\s*-0*(\d+)/g, "-$1")
      .replace(/-0\b/g, ""),
  );
  const tole = title(local.slice(split + 1).filter((p) => /[a-z]{3}/i.test(p)).join(", "));
  return [tole, town].filter(Boolean).join(", ");
}

const byName = (a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase());
const listed = await allMedical();
const medical = listed
  .filter((row) => row.statusName === "Active")
  .map((row) => ({
    id: row.id,
    name: clean(row.name),
    district: title(clean(row.district)),
    address: shortAddress(row.address),
    phone: clean(row.telephone),
    website: clean(row.website),
  }))
  .sort(byName);

// One row for each country group an institute trains for: join them.
const institutes = new Map();
for (const row of await get("Get_OrientationAgency?Name=&StatusID=")) {
  if (row.statusName !== "Active") continue;
  const known = institutes.get(row.orientationID);
  if (known) known.groups.push(clean(row.clusterName));
  else
    institutes.set(row.orientationID, {
      id: row.orientationID,
      name: clean(row.orName),
      district: title(clean(row.district)),
      address: shortAddress(row.address),
      groups: [clean(row.clusterName)],
    });
}
const orientation = [...institutes.values()].sort(byName);
if (medical.length < 100 || orientation.length < 70) throw new Error("Far fewer than expected: the source may have changed, nothing saved.");

const lines = (rows) => rows.map((row) => `    ${JSON.stringify(row)}`).join(",\n");
await writeFile(
  new URL("../content/dofe-centres.json", import.meta.url),
  `{\n  "fetched": "${new Date().toISOString().slice(0, 10)}",\n  "medical": [\n${lines(medical)}\n  ],\n  "orientation": [\n${lines(orientation)}\n  ]\n}\n`,
);
console.log(`Saved ${medical.length} active of ${listed.length} health institutions and ${orientation.length} orientation institutes.`);
