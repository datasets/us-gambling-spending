Americans spent $214 billion on legal gambling in 2025, after their winnings were paid back: almost twice the $112 billion they spent on tickets to films, concerts, theatre and sports. In 1959 it was the other way round.

This dataset gives what Americans spend each year on gambling (casinos, lotteries and betting on horse races) and on entertainment (cinema, live shows, spectator sports, museums, amusement parks and clubs), with total consumer spending for scale. The figures come from the US Bureau of Economic Analysis (BEA): gambling since 1929, the other categories since 1959.

## What stands out

- **Gambling overtook entertainment tickets in 1980 and has stayed ahead.** In 1959 Americans spent $640 million on gambling and $1.6 billion on tickets to films, shows and sports. By 2025 it was $214 billion against $112 billion.
- **Casinos take most of it.** Casino gambling was $162 billion in 2025, three-quarters of the total. Lotteries were $45 billion and pari-mutuel betting, such as on horse races, $6 billion.
- **Gambling takes about 1% of all consumer spending,** just below its 2006 peak of 1.1%.
- **The pandemic widened the gap.** In 2020 ticket spending fell to $37 billion while gambling fell less, to $125 billion: more than three times as much.

These figures compare nominal spending, not inflation-adjusted consumption.

## Data

- `data/gambling-vs-tickets.csv`: one row per year, 1959-2025, for the charts. Columns: `gambling_billions` (gambling, net of winnings), `tickets_billions` (admissions to films, live entertainment and spectator sports, BEA line 213) and `gambling_share_pct` (gambling as a percentage of all consumer spending).
- `data/us-gambling-spending.csv`: the full series, one row per year and BEA table line (1,058 rows, 14 lines). Columns:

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

## Method

The figures are personal consumption expenditures in millions of current (nominal) US dollars, from the BEA's NIPA flat files, with lines as in Table 2.4.5U, Personal Consumption Expenditures by Type of Product, which starts in 1959. For lines 1, 209, 210 and 226, the history from 1929 to 1958 comes from the same BEA series, which correspond to lines 1, 76, 77 and 79 of Table 2.4.5. Gambling is measured net of winnings: what players stake minus what is paid back to them ([BEA explains](https://apps.bea.gov/scb/issues/2021/02-february/0221-illegal-activity.htm) gambling services as players' net losses). The chart table is computed from the full series by `scripts/build.mjs`.

## Caveats

- **Net of winnings.** The gambling lines count the service consumers pay for: amounts wagered minus prizes and winnings paid out. They are not the total amount bet. Admissions are what consumers pay to get in.
- **Legal gambling only.** BEA [leaves illegal gambling out](https://apps.bea.gov/scb/issues/2021/02-february/0221-illegal-activity.htm) of these figures. Betting that was illegal in earlier decades is missing from them, so part of the growth since 1959 reflects gambling becoming legal.
- **No separate sports betting line.** The table splits gambling only into casino gambling, lotteries and pari-mutuel net receipts.
- **Rounding.** BEA rounds each line separately, so parts can differ from their total by a million dollars or so.
- **Revisions.** BEA revises these estimates in its annual updates and comprehensive revisions. This snapshot is the vintage published on 25 November 2026 (with the GDP second estimate for the third quarter of 2026); later releases can change any year.
- **Inflation.** Values are nominal. BEA publishes price indexes and chained-dollar versions of the same lines (Tables 2.4.4U and 2.4.6U), not included here.

## Source and licence

- U.S. Bureau of Economic Analysis, "Table 2.4.5U. Personal Consumption Expenditures by Type of Product," NIPA underlying detail, annual, release of 25 November 2026, retrieved 28 November 2026 from the NIPA flat files at https://apps.bea.gov/national/Release/TXT/ (`NipaDataA.txt`, `SeriesRegister.txt`, `TablesRegister.txt`). Interactive table: https://apps.bea.gov/iTable/?reqid=19&step=2&isuri=1&categories=underlying

Licence: public domain (US-PD). BEA says: "Unless stated otherwise, the information posted on the BEA web site is in the public domain and may be used or reproduced without specific permission. A citation such as "Source: U.S. Bureau of Economic Analysis" would be appreciated." (https://www.bea.gov/help/faq/145). Source: U.S. Bureau of Economic Analysis.

Related: [US Consumer Spending by Category](https://datahub.io/core/us-consumer-spending) has every line of the same BEA table (about 400 categories, annual and monthly), so gambling can be compared with anything else Americans buy.

## Upkeep

This is a frozen snapshot taken on 2026-11-28 (BEA release of 25 November 2026). `scripts/fetch.mjs` downloads the BEA flat files into `archive/` and `scripts/build.mjs` rebuilds the CSV from them.
