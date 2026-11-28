# Fact check: us-gambling-spending

Claim (README "What stands out"): As of 2025, Americans spent $214.0 billion on gambling after winnings were paid out, 1.90 times the $112.5 billion spent on admissions to movies, live entertainment and spectator sports. In 1959 gambling was $0.64 billion against $1.63 billion. Gambling first came out ahead in 1980 ($6.70 billion against $6.39 billion) and has stayed ahead every year since. Also: casino $162.3bn (76%), lotteries $45.4bn (from $1m in 1959), pari-mutuel $6.3bn; gambling 1.03% of PCE in 2025, peak 1.12% in 2006; 2020 admissions $37.0bn vs gambling $125.2bn.

Lines: 226 Gambling, 213 Admissions to specified spectator amusements (= 214 + 215 + 216), 227-229 gambling parts, 1 total PCE. Values in `million_usd`.

Recompute (run in the dataset root):

```sh
python3 -c '
import csv
v={(int(r["year"]),int(r["line"])):int(r["million_usd"]) for r in csv.DictReader(open("data/us-gambling-spending.csv"))}
g,a=v[2025,226],v[2025,213]
print("2025 gambling",g,"admissions",a,"ratio",round(g/a,4))
print("1959 gambling",v[1959,226],"admissions",v[1959,213])
ahead=[y for y in range(1959,2026) if v[y,226]>v[y,213]]
print("first ahead",ahead[0],v[ahead[0],226],v[ahead[0],213],"ahead every year since:",ahead==list(range(ahead[0],2026)))
print("casino",v[2025,227],"share",round(v[2025,227]/g,4),"lotteries",v[2025,228],"lotteries 1959",v[1959,228],"parimutuel",v[2025,229])
s={y:v[y,226]/v[y,1] for y in range(1929,2026)}; pk=max(s,key=s.get)
print("share PCE 2025",round(100*s[2025],3),"peak",pk,round(100*s[pk],3))
print("2020 admissions",v[2020,213],"gambling",v[2020,226],"ratio",round(v[2020,226]/v[2020,213],4))
'
```

Output:

```
2025 gambling 214027 admissions 112458 ratio 1.9032
1959 gambling 643 admissions 1631
first ahead 1980 6702 6390 ahead every year since: True
casino 162312 share 0.7584 lotteries 45443 lotteries 1959 1 parimutuel 6272
share PCE 2025 1.026 peak 2006 1.122
2020 admissions 36991 gambling 125218 ratio 3.3851
```

Things to check: the 2025 values against BEA's interactive Table 2.4.5U (lines 213 and 226); the licence quote against https://www.bea.gov/help/faq/145; that gambling is net of winnings (BEA NIPA Handbook chapter 5; BEA working paper WP2019-4).
