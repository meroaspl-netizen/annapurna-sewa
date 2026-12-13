// Refreshes content/ssf-hospitals.json from the Social Security Fund's own list
// (the same data https://ssf.gov.np/affiliated-hospitals shows).
// Run: node scripts/fetch-ssf-hospitals.mjs
// Then check the change with `git diff`, run the tests, and publish as usual.

import { writeFile } from "node:fs/promises";

const SOURCE = "https://ssf.gov.np/affiliated-hospitals";
const API = "https://ssf.gov.np/api/getMoUHospitals?province=";

// The Fund's own spelling has a few slips; show the official province names.
const PROVINCES = [
  { id: 1, ne: "कोशी प्रदेश", en: "Koshi Province" },
  { id: 2, ne: "मधेश प्रदेश", en: "Madhesh Province" },
  { id: 3, ne: "बागमती प्रदेश", en: "Bagmati Province" },
  { id: 4, ne: "गण्डकी प्रदेश", en: "Gandaki Province" },
  { id: 5, ne: "लुम्बिनी प्रदेश", en: "Lumbini Province" },
  { id: 6, ne: "कर्णाली प्रदेश", en: "Karnali Province" },
  { id: 7, ne: "सुदूरपश्चिम प्रदेश", en: "Sudurpashchim Province" },
];

const clean = (value) => String(value ?? "").replace(/\s+/g, " ").trim();

/** Nepal's rough box; anything outside it is a typo in the source, so no map link. */
function coordinates(lat, lon) {
  const la = Number.parseFloat(clean(lat));
  const lo = Number.parseFloat(clean(lon));
  if (la >= 26 && la <= 31 && lo >= 80 && lo <= 89) {
    return { lat: Number(la.toFixed(6)), lon: Number(lo.toFixed(6)) };
  }
  return {};
}

const hospitals = [];
for (const province of PROVINCES) {
  const response = await fetch(API + province.id, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`Province ${province.id}: HTTP ${response.status}`);
  let rows = await response.json();
  if (!Array.isArray(rows)) rows = Object.values(rows);
  for (const row of rows) {
    const name = clean(row.name);
    if (!name) continue;
    hospitals.push({
      name,
      province: province.id,
      district: clean(row.district),
      address: clean(row.address),
      ...coordinates(row.latitude, row.longitude),
    });
  }
  console.log(`${province.en}: ${rows.length}`);
}

if (hospitals.length < 50) throw new Error(`Only ${hospitals.length} hospitals: the source may have changed, nothing saved.`);

hospitals.sort(
  (a, b) => a.province - b.province || a.district.localeCompare(b.district, "ne") || a.name.localeCompare(b.name, "ne"),
);

const data = {
  source: SOURCE,
  fetched: new Date().toISOString().slice(0, 10),
  provinces: PROVINCES,
  hospitals,
};

await writeFile(new URL("../content/ssf-hospitals.json", import.meta.url), `${JSON.stringify(data, null, 2)}\n`);
console.log(`Saved ${hospitals.length} hospitals.`);
