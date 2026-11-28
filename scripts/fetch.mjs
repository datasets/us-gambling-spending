// Download the BEA NIPA flat files this dataset is built from into archive/, unchanged.
//   node scripts/fetch.mjs        (no dependencies; Node 18+)
//
// BEA publishes every NIPA series (including the underlying-detail tables such
// as Table 2.4.5U) as flat files at https://apps.bea.gov/national/Release/TXT/.
// They always hold the latest vintage, so running this again after a new BEA
// release gives different files. This dataset is a frozen snapshot of the
// files as of the release of 25 November 2026 (see archive/PROVENANCE.md).
//
//   NipaDataA.txt       every annual NIPA series: SeriesCode, Period, Value
//   SeriesRegister.txt  series code -> label, metric, scale, TableId:LineNo, parents
//   TablesRegister.txt  table id -> table title

import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ARCHIVE = join(dirname(fileURLToPath(import.meta.url)), "..", "archive");
const BASE = "https://apps.bea.gov/national/Release/TXT/";
const HEADERS = { "User-Agent": "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)" };
const FILES = ["NipaDataA.txt", "SeriesRegister.txt", "TablesRegister.txt"];

const out = { retrieved: new Date().toISOString().slice(0, 10), files: [] };
for (const name of FILES) {
  const url = BASE + name;
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 1000 || !buf.subarray(0, 1).toString().match(/[%A-Za-z]/)) throw new Error(`${name}: unexpected response`);
  writeFileSync(join(ARCHIVE, name), buf);
  const sha256 = createHash("sha256").update(buf).digest("hex");
  out.files.push({ name, url, bytes: buf.length, lastModified: res.headers.get("last-modified"), sha256 });
  console.log(`${name}  ${buf.length} bytes  last-modified ${res.headers.get("last-modified")}  sha256 ${sha256}`);
}
writeFileSync(join(ARCHIVE, "sources.json"), JSON.stringify(out, null, 2) + "\n");
