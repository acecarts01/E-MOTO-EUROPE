# Phase 2 — Product keyword audit, all EU markets

Source: Semrush Keyword Overview → Bulk Analysis, pulled 2026-12-09.
Markets (one per site language): DE, AT, CH, UK (English), FR, IT, ES, PT, NL, PL, CZ.
Keywords were written the way locals search (local language, local word order, no accents where locals drop them).
Rule: a product stays if its target keyword has **≥ 100 searches/month and KD ≤ 30 in at least one market**.
All 393 keyword rows live in `keyword-bank.csv` (186 pass the rule).

## Verdict on the 8 current products

| Product | Passing keywords (market: volume / KD) | Verdict |
|---|---|---|
| HYPER-DRIVE 2000W kit + battery | UK 2000w ebike kit 590/9 · DE e bike umbausatz mit akku 390/15 · IT kit bici elettrica con batteria 260/8 · FR kit velo electrique avec batterie 210/21 | **KEEP** |
| ETM RTR Sport | UK etm rtr 1,300/5 · DE 320/6 · NL 210/8 · FR 140/9 | **KEEP**. Strongest own product |
| Strike Cycles Shadow | 0–30 in every market | **DROP** |
| ULTRA-DRIVE 3000W kit | UK 3000w ebike kit 390/4 · FR kit velo electrique 3000w 110/14 | **KEEP** (was "weak" on DE data only) |
| CNC throttle grip | UK ebike throttle 1,300/13 · IT acceleratore bici elettrica 1,600/30 · NL gashendel elektrische fiets 720/15 · DE gasgriff e bike 170/10 | **KEEP** |
| 250W Pedelec kit | DE e bike nachrüstsatz 880/16 · UK 250w ebike conversion kit 210/10 | **KEEP** |
| 72V 42Ah battery | UK 72v battery 1,300/5 · DE 320/18 · PL bateria 72v 320/7 · FR 210/9 · ES 110/18 | **KEEP** |
| Torp TC500 controller | UK torp tc500 170/6 · DE 110/3 · UK sur ron controller 320/5 | **KEEP** |

**Result: 7 keep, 1 drop (Strike Cycles Shadow).**

## What the markets show

| Market | Biggest passing demand |
|---|---|
| PL | sur ron 110,000/17 · talaria 9,900 (KD 31, just over) · motocykl elektryczny 8,100/11 · sur ron light bee 8,100/12 · kask crossowy 4,400/11 · elektryczny cross 3,600/18 |
| FR | casque moto cross 9,900/22 · talaria 8,100/26 · moto cross electrique 6,600/15 · batterie velo electrique 4,400/21 · sur ron 3,600/15 |
| UK | electric motorbike 14,800/26 · talaria 14,800/13 · electric dirt bike 12,100/9 · sur ron 5,400/13 · ebike battery 3,600/9 |
| IT | moto elettrica 18,100/21 · talaria 12,100/28 · batteria bici elettrica 2,400/13 · moto cross elettrica 1,900/14 |
| ES | moto electrica 18,100/26 · talaria 4,400/21 · casco motocross 3,600/20 |
| PT | mota eletrica 14,800/17 · sur ron 3,600/14 · capacete motocross 2,400/14 |
| CH | sur ron 12,100 (KD 30) · talaria 1,900/18 · motocross helm 1,300/9 |
| AT | sur ron 9,900/24 · motocross helm 1,600/13 |
| CZ | sur ron 8,100/17 · elektrická motorka 5,400/13 · talaria 2,400/17 |
| NL | elektrische crossmotor 2,900/15 · crosshelm 2,400/15 · accu elektrische fiets 1,600/24 |
| DE | motocross helm 6,600/20 · talaria 5,400/12 · sur ron 1,600/29 |

Takeaways:
1. **Sur-Ron and Talaria are the two biggest demand drivers in every market.** The site stocks neither.
2. **Motocross helmets and goggles** pass in every market. Riding gear is a must-have category.
3. **E-bike batteries, chargers, motors and throttles** pass in most markets. Parts are a solid second category.
4. **Germany is one of the smaller markets.** Poland, France, Italy and Spain have more demand.
5. Watt-specific kit searches (1000w, 2000w, 3000w) only have demand in the UK and, weakly, in FR.

## Caution
- Semrush volumes for small markets (AT, CH) look inflated for "sur ron" (9,900–12,100 vs DE 1,600). Treat single outliers with care.
- The UK has strong demand, but the current shipping policy (`CLAUDE.md`) covers EU-27 + CH only.
