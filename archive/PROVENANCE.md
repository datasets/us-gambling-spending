# Provenance

All files retrieved on 2026-11-28 by `scripts/fetch.mjs` from https://apps.bea.gov/national/Release/TXT/ with the User-Agent `datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`. Publisher: US Bureau of Economic Analysis (BEA), US Department of Commerce. Files are stored unchanged; `sources.json` records the same details as fetched.

| File | URL | Last-Modified (server) | sha256 |
|---|---|---|---|
| `NipaDataA.txt` | https://apps.bea.gov/national/Release/TXT/NipaDataA.txt | Wed, 25 Nov 2026 13:30:02 GMT | `ee5f1db60c96fa17784a6efe7c728f57a993187318b2989bea2fd296fd7f5b3c` |
| `SeriesRegister.txt` | https://apps.bea.gov/national/Release/TXT/SeriesRegister.txt | Wed, 25 Nov 2026 13:30:03 GMT | `ca115f99e36952117ab91fdecc1b1a602296d6d70ee05ab5efec0a76d093c0d0` |
| `TablesRegister.txt` | https://apps.bea.gov/national/Release/TXT/TablesRegister.txt | Wed, 25 Nov 2026 13:30:04 GMT | `b157006a64691e479f8dc37a9268c2bdcc8ce19db44df14354a0e9ebe38b2c8f` |

- `NipaDataA.txt` holds every annual NIPA series (columns `SeriesCode`, `Period`, `Value`; values are in the series' default scale, here millions of dollars, with thousands separators). `SeriesRegister.txt` maps each series code to its label, metric (`Current Dollars`), default scale (`-6`, millions) and the table lines it appears on (`U20405:226` is Table 2.4.5U line 226). `TablesRegister.txt` gives `U20405` as "Table 2.4.5U. Personal Consumption Expenditures by Type of Product".
- Vintage: the server timestamps match BEA's release of 25 November 2026, "GDP (Second Estimate) and Corporate Profits, 3rd Quarter 2026" (https://www.bea.gov/news/2026/gdp-second-estimate-and-corporate-profits-3rd-quarter-2026), issued the same day as Personal Income and Outlays for October 2026. The flat files always hold the latest vintage, so re-running `fetch.mjs` after a later release will give different files.
- The BEA API needs a registered key; the flat files do not, so they were used instead. The directory listing at /national/Release/TXT/ returns 403; the files themselves are public.
- Cross-check: for 2024 and 2025, all 11 lines (211-217, 226-229) match a Table 2.4.5U extract taken from BEA's interactive table on 25 November 2026, and lines 213-216 and 226 match FRED's annual series (DGAMRC1A027NBEA and others, vintage 2026-11-25) for every year 1959-2025.

## Licence

From BEA's FAQ "Is permission needed to reproduce information from the BEA web site?", https://www.bea.gov/help/faq/145, quoted verbatim:

> Unless stated otherwise, the information posted on the BEA web site is in the public domain and may be used or reproduced without specific permission. A citation such as "Source: U.S. Bureau of Economic Analysis" would be appreciated. Organizations may use the BEA logo on a web page as an aid to establishing link identity, but use of the logo for any other purpose is prohibited.

BEA's citation guidelines (https://www.bea.gov/help/guidelines-for-citing-bea) ask that the vintage of the estimates be identified where applicable. No BEA logo is included here.

Citation for this dataset: U.S. Bureau of Economic Analysis, "Table 2.4.5U. Personal Consumption Expenditures by Type of Product," release of 25 November 2026 (retrieved 28 November 2026).
