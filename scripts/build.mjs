// Build data/us-gambling-spending.csv from the BEA flat files in archive/.
// Plain Node (18+), no dependencies. Deterministic: same archive in, same CSV out.
//
// Source: BEA NIPA Table 2.4.5U, Personal Consumption Expenditures by Type of
// Product (current dollars, millions), via the NIPA flat files (archive/PROVENANCE.md).
// Licence: public domain (US federal government; bea.gov/help/faq/145).
//
// Run from the dataset root: node scripts/build.mjs

import { readFileSync, writeFileSync } from "node:fs";

const TABLE = "U20405";

// Lines of Table 2.4.5U kept, with their parent line inside this selection
// (null = top of the selection). Checked against BEA's series register below.
const LINES = [
  [1, null],
  [209, null],
  [210, 209], [211, 210], [212, 210], [213, 210], [214, 213], [215, 213], [216, 213], [217, 210],
  [226, 209], [227, 226], [228, 226], [229, 226],
];

function parseCsv(text) {
  const out = [];
  for (const line of text.replace(/\r/g, "").split("\n")) {
    if (!line) continue;
    const cells = [];
    let cur = "", q = false;
    for (const ch of line) {
      if (ch === '"') q = !q;
      else if (ch === "," && !q) { cells.push(cur); cur = ""; }
      else cur += ch;
    }
    cells.push(cur);
    out.push(cells);
  }
  return out;
}

// Series register: find the current-dollar series on each line of U20405.
const reg = parseCsv(readFileSync("archive/SeriesRegister.txt", "utf8"));
if (reg[0].join("|") !== "%SeriesCode|SeriesLabel|MetricName|CalculationType|DefaultScale|TableId:LineNo|SeriesCodeParents") throw new Error("SeriesRegister header changed");
const byLine = new Map();
for (const [code, label, metric, calc, scale, tables, parents] of reg.slice(1)) {
  for (const t of tables.split("|")) {
    const [tid, ln] = t.split(":");
    if (tid !== TABLE) continue;
    if (metric !== "Current Dollars" || calc !== "Level" || scale !== "-6") throw new Error(`${code}: not current dollars in millions`);
    if (byLine.has(+ln)) throw new Error(`line ${ln} appears twice`);
    byLine.set(+ln, { code, label, parents: parents.split("|") });
  }
}

const tables = parseCsv(readFileSync("archive/TablesRegister.txt", "utf8"));
const title = tables.find((r) => r[0] === TABLE)?.[1];
if (title !== "Table 2.4.5U. Personal Consumption Expenditures by Type of Product") throw new Error(`unexpected table title: ${title}`);

const series = LINES.map(([line, parent]) => {
  const s = byLine.get(line);
  if (!s) throw new Error(`line ${line} not in register`);
  if (parent !== null && !s.parents.includes(byLine.get(parent).code)) throw new Error(`line ${line}: parent ${parent} not in ${s.parents}`);
  // Drop BEA's footnote references, e.g. "Gambling (91)" -> "Gambling".
  const category = s.label.replace(/\s*\((?:\d+|parts? of [^)]*|\d+(?:, \d+)*,? and [^)]*)\)$/, "").trim();
  return { line, parent, code: s.code, category };
});

// Annual values.
const want = new Map(series.map((s) => [s.code, s]));
const values = new Map(); // code -> Map(year -> value)
const data = parseCsv(readFileSync("archive/NipaDataA.txt", "utf8"));
if (data[0].join("|") !== "%SeriesCode|Period|Value") throw new Error("NipaDataA header changed");
for (const [code, period, raw] of data.slice(1)) {
  if (!want.has(code)) continue;
  if (!/^\d{4}$/.test(period)) throw new Error(`${code}: unexpected period ${period}`);
  const v = raw.replace(/,/g, "");
  if (!/^-?\d+$/.test(v)) throw new Error(`${code} ${period}: unexpected value ${raw}`);
  if (!values.has(code)) values.set(code, new Map());
  if (values.get(code).has(+period)) throw new Error(`${code} ${period}: duplicate`);
  values.get(code).set(+period, Number(v));
}

const rows = [];
for (const s of series) {
  const vals = values.get(s.code);
  if (!vals) throw new Error(`${s.code}: no data`);
  for (const [year, v] of vals) rows.push({ year, ...s, v });
}
rows.sort((a, b) => a.year - b.year || a.line - b.line);

// Checks: last year, children add up to parents within rounding (BEA rounds each line).
const maxYear = Math.max(...rows.map((r) => r.year));
if (maxYear !== 2025) throw new Error(`expected last year 2025, got ${maxYear}`);
const get = (y, l) => rows.find((r) => r.year === y && r.line === l)?.v;
let maxGap = 0;
for (const y of new Set(rows.map((r) => r.year))) {
  for (const [p, kids] of [[210, [211, 212, 213, 217]], [213, [214, 215, 216]], [226, [227, 228, 229]]]) {
    if (kids.some((k) => get(y, k) === undefined)) continue;
    const gap = Math.abs(kids.reduce((a, k) => a + get(y, k), 0) - get(y, p));
    maxGap = Math.max(maxGap, gap);
    if (gap > 3) throw new Error(`${y}: line ${p} = ${get(y, p)} but its parts differ by ${gap}`);
  }
}

const header = "year,line,category,parent_line,series_code,million_usd";
const q = (s) => (/[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
const lines = rows.map((r) => [r.year, r.line, q(r.category), r.parent ?? "", r.code, r.v].join(","));
writeFileSync("data/us-gambling-spending.csv", [header, ...lines].join("\n") + "\n");
console.log(`wrote data/us-gambling-spending.csv: ${rows.length} rows, ${series.length} lines, ${Math.min(...rows.map((r) => r.year))}-${maxYear}; max parts-vs-total gap ${maxGap}`);

// Chart table: gambling against spectator admissions (line 213: movies, live entertainment, spectator sports), in
// billions, with gambling's share of all consumer spending (line 1). 1959 on, when line 213 starts.
const chart = [];
for (let y = 1959; y <= maxYear; y++) {
  const g = get(y, 226), a = get(y, 213), t = get(y, 1);
  if ([g, a, t].some((v) => v === undefined)) throw new Error(`${y}: missing line for chart table`);
  chart.push([y, (g / 1000).toFixed(2), (a / 1000).toFixed(2), ((100 * g) / t).toFixed(3)].join(","));
}
writeFileSync("data/gambling-vs-tickets.csv",
  ["year,gambling_billions,tickets_billions,gambling_share_pct", ...chart].join("\n") + "\n");
console.log(`wrote data/gambling-vs-tickets.csv: ${chart.length} rows`);
