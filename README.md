How much Americans spend each year on gambling, and on tickets and admissions to movies, live shows, spectator sports, museums and amusement parks. Figures are personal consumption expenditures in millions of current (nominal) US dollars, from the US Bureau of Economic Analysis (BEA) NIPA personal consumption expenditure series (BEA flat files), with lines as in Table 2.4.5U, Personal Consumption Expenditures by Type of Product, from 1959. For lines 1, 209, 210 and 226, earlier history (1929-1958) comes from the same BEA series, which corresponds to Table 2.4.5 lines 1, 76, 77 and 79; Table 2.4.5U itself starts in 1959. Release of 25 November 2026. Gambling is measured net of winnings: what players stake minus what is paid back to them. Coverage is 1959-2025 for every line, and 1929-2025 for gambling, recreation services, line 210 and total consumer spending.

## What stands out

As of 2025, Americans spent $214.0 billion on gambling after winnings were paid out, 1.90 times the $112.5 billion they spent on admissions to movies, live entertainment and spectator sports. It was the other way round in 1959, when gambling was $0.64 billion against $1.63 billion for those admissions. Gambling first came out ahead in 1980 ($6.70 billion against $6.39 billion) and remained ahead through 2025.

Casino gambling is most of it: $162.3 billion in 2025, or 76% of the gambling total, with lotteries at $45.4 billion (up from $1 million in 1959) and pari-mutuel net receipts at $6.3 billion. Gambling took 1.03% of all consumer spending in 2025, just below its 2006 peak of 1.12%. The gambling-to-admissions ratio peaked in 2020 at 3.39, with admissions at $37.0 billion against $125.2 billion for gambling (the dollar gap peaked in 2021 at $108.6 billion).

These are current dollars, not adjusted for inflation; both series are in the same dollars, so the ratio between them is unaffected by applying a common deflator.

## Data

`data/us-gambling-spending.csv`: one row per year and table line (1,058 rows, 14 lines).

- `year`: calendar year.
- `line`: line number in Table 2.4.5U.
- `category`: BEA's label for the line, without BEA's footnote numbers.
- `parent_line`: the line this one is part of. Empty for total spending (line 1) and recreation services (line 209).
- `series_code`: BEA's series code, for example `DGAMRC` for gambling.
- `million_usd`: spending in millions of current US dollars, as published.

| Line | Category | Part of | From |
|---:|---|---:|---:|
| 1 | Personal consumption expenditures (all consumer spending) | | 1929 |
| 209 | Recreation services | | 1929 |
| 210 | Membership clubs, sports centers, parks, theaters, and museums | 209 | 1929 |
| 211 | Membership clubs and participant sports centers | 210 | 1959 |
| 212 | Amusement parks, campgrounds, and related recreational services | 210 | 1959 |
| 213 | Admissions to specified spectator amusements | 210 | 1959 |
| 214 | Motion picture theaters | 213 | 1959 |
| 215 | Live entertainment, excluding sports | 213 | 1959 |
| 216 | Spectator sports | 213 | 1959 |
| 217 | Museums and libraries | 210 | 1959 |
| 226 | Gambling | 209 | 1929 |
| 227 | Casino gambling | 226 | 1959 |
| 228 | Lotteries | 226 | 1959 |
| 229 | Pari-mutuel net receipts | 226 | 1959 |

Recreation services (line 209) also includes lines not in this dataset (audio-video and streaming services, pets, package tours and others), so lines 210 and 226 do not add up to it. Gambling (line 226) has the same values as line 79 of BEA's published Table 2.4.5 and line 91 of Table 2.5.5.

## Caveats

- **Net of winnings.** The gambling lines count the service consumers pay for: amounts wagered minus prizes and winnings paid out. They are not the total amount bet. Admissions are what consumers pay to get in.
- **No separate sports betting line.** The table splits gambling only into casino gambling, lotteries and pari-mutuel net receipts.
- **Rounding.** BEA rounds each line separately, so parts can differ from their total by a million dollars or so.
- **Revisions.** BEA revises these estimates in its annual updates and comprehensive revisions. This snapshot is the vintage published on 25 November 2026 (with the GDP second estimate for the third quarter of 2026); later releases can change any year.
- **Inflation.** Values are nominal. BEA publishes price indexes and chained-dollar versions of the same lines (Tables 2.4.4U and 2.4.6U), not included here.

## Source and licence

- U.S. Bureau of Economic Analysis, "Table 2.4.5U. Personal Consumption Expenditures by Type of Product," NIPA underlying detail, annual, release of 25 November 2026, retrieved 28 November 2026 from the NIPA flat files at https://apps.bea.gov/national/Release/TXT/ (`NipaDataA.txt`, `SeriesRegister.txt`, `TablesRegister.txt`). Interactive table: https://apps.bea.gov/iTable/?reqid=19&step=2&isuri=1&categories=underlying

Licence: public domain (US-PD). BEA says: "Unless stated otherwise, the information posted on the BEA web site is in the public domain and may be used or reproduced without specific permission. A citation such as "Source: U.S. Bureau of Economic Analysis" would be appreciated." (https://www.bea.gov/help/faq/145). Source: U.S. Bureau of Economic Analysis.

This is a frozen snapshot taken on 2026-11-28. `scripts/fetch.mjs` downloads the BEA flat files into `archive/` and `scripts/build.mjs` rebuilds the CSV from them.
