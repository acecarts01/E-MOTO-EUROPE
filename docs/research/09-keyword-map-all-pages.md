# Keyword map: every page, every locale

Source: Semrush, every list **bulk-refreshed** with *Update metrics → All keywords* on 2026-12-09. This replaces the earlier, unrefreshed version of this file.

It covers 11 databases: DE, AT, CH, UK, FR, IT, ES, PT, NL, PL and CZ. There are 1062 keywords in total:
- the site-keyword lists
- the transactional long-tail lists (kaufen / preis / günstig / for sale / prix / prezzo / precio / kopen / cena …)

The raw refreshed pulls are in `raw/site-keywords-refreshed/`.

Machine-readable version: `keyword-map-all-pages.csv`.

## Selection rules (keyword-engine)
1. **Primary keyword.** It must be **KD ≤ 28** and have real volume. **Transactional** intent comes first. **Commercial** is used only when the page has no Transactional option, and it's marked. When two keywords qualify, the higher volume wins, then the lower KD.
2. **Owner override.** `e bike kaufen` is the primary for the e-bikes category in DE, AT and CH, at the owner's request. Its KD is 50 / 42 / 33, so it's a long-term target. The page will rank first on its KD ≤ 28 secondaries.
3. **Secondary keywords.** 5–8 per page, and 3–5 on the homepage. They must be Transactional or Commercial and KD ≤ 28. Where a page has fewer, it's marked ⚠ n/5 and listed in `keyword-gaps.csv`.
4. **Held keywords.** These are Transactional or Commercial terms above KD 28, or with no KD. They're used only in body copy and LSI, never as a target.
5. **Informational keywords** go to `informational-keywords-for-blogs.csv`, the blog backlog. **Question keywords** go to `faq-intents.csv`. Neither is ever a primary or secondary on a money page.
6. **Volume floor.** 20+ for Transactional and Question keywords, 50+ for Commercial and Informational. 144 keywords fell below it.
7. **One keyword, one page.** Across every primary and secondary, the number of duplicates is 0.
8. Values are shown as `keyword volume/KD`. "–" means Semrush returned no KD, even after the refresh.

## Totals
- **43 pages** mapped, with **231 primaries** and **224 secondaries** across all locales.
- **289** informational keywords are in the blog backlog. **7** question keywords are in the FAQ list.
- **243** page/locale cells are flagged in `keyword-gaps.csv`. These are thin clusters or cells with no KD ≤ 28 primary. Most are small markets (PT, CZ, PL, CH), where Semrush has little long-tail data. Per the skill, they get supplemented with `[generated]` modifiers before build. Off-topic keywords are never used to fill them.
## Homepage vs. e-motos category (re-sourced 2026-12-09)
The first pass gave the homepage only tiny e-dirt-bike terms, such as DE `e dirt bike kaufen` at 20 searches. So a homepage-specific candidate list was pulled for all 11 markets and bulk-refreshed: store-level head terms × kaufen / preis / for sale / prix / prezzo / precio / kopen / cena / preço.

The data shows the strongest buy-intent head term in every market is **"e-motorcycle"** (e motorrad / electric motorbike / moto électrique …), not "e-dirt bike". So:
- **Homepage** gets the e-motorcycle head family.
- The **e-motos & e-dirt bikes category** gets the dirt-bike, motocross and enduro family.

Both pages now have real clusters, and no keyword is on both. Homepage primaries:

| Market | Old primary | New primary |
|---|---|---|
| DE | e dirt bike kaufen 20/9 | **e motorrad kaufen 390/11** |
| AT | elektro motocross kaufen 30/15 | **elektro motorrad 1,900/19** |
| CH | elektro motocross kaufen 20/17 | **e motorrad 1,300/21** |
| UK | electric dirt bike for sale 260/9 | **electric motorbike for sale 320/20** |
| FR | moto cross electrique pas cher 110/10 (Commercial) | **moto electrique 49,500/25** |
| IT | moto cross elettrica prezzo 20/6 | **moto elettrica prezzo 480/13** |
| ES | moto cross electrica precio 20/7 | **moto electrica precio 720/11** |
| PT | – | **moto eletrica preço 480/7** |
| NL | elektrische dirtbike 720/13 | **elektrische motor kopen 140/12** |
| PL | – | **motor elektryczny cena 40/6**: Poland has no head term at KD ≤ 28 with buy intent |
| CZ | – | **elektromotorka 3,600/20** |

Two things to watch:
- **Compliance.** "E-motorrad / electric motorbike" reads like a road vehicle. The homepage copy must keep the off-road framing: *"Ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only)"* and *"nicht zulässig im Geltungsbereich der StVZO (sofern kein L1e-B CoC vorliegt)"*. Never imply road legality.
- **Used goods dropped.** Terms for second-hand bikes (`occasion`, `bazar`, `gebraucht`, `used` …) are removed, because the store doesn't sell second-hand bikes.

- Product pages: the rows marked `product-*` in the CSV come from catalogs 04 and 06. Those catalog pulls **have not been bulk-refreshed yet**, so re-pull them before writing product pages.

### Compare page /compare

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| en | ⚠ none at KD ≤28 | – | sur ron vs talaria 50/– |

### Guide: legal status (StVZO / L1e / pedelec)

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **talaria straßenzulassung 20/1** | sur ron zulassung 20/4; e dirt bike straßenzulassung 110/8 ⚠ 2/5 | – |
| it | **sur ron omologata 20/6** | – ⚠ 0/5 | – |

### Guide: range & battery care

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| en | **ebike range 320/22** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |

### Guide: best e-bikes / e-dirt bikes (tests)

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | ⚠ none at KD ≤28 | – | e bike test 2,900/29; e mtb test 590/31 |
| de (AT) | ⚠ none at KD ≤28 | – | e bike test 260/30; e mtb test 140/30 |
| de-CH | **e bike test 390/27** _(no T keyword at KD ≤28: Commercial used)_ | e mtb test 110/21 ⚠ 1/5 | – |
| en | **best ebike 1,600/28** _(no T keyword at KD ≤28: Commercial used)_ | best electric mountain bike 1,000/26; best electric dirt bike 260/9 ⚠ 2/5 | – |
| fr | **meilleur vtt electrique 590/14** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| it | **migliore mtb elettrica 70/8** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| es | **mejor bicicleta electrica 320/13** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| nl | **beste koop elektrische fiets 590/26** _(Transactional, verified in Semrush NL 10 Dec 2026, replaces the Commercial pick)_ | elektrische fiets beste koop 480/26; elektrische fiets kopen in duitsland 260/14; goedkope elektrische fiets kopen 210/10; elektrische fiets dikke banden kopen 210/14; elektrische fiets kopen duitsland 210/16 ✓ 5/5 | – |
| pl | **najlepszy rower elektryczny 480/12** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |

### Subsidies page /subsidies

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| fr | ⚠ none at KD ≤28 | – | aide achat velo electrique 4,400/39 |

### Payment page (Klarna / instalments)

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **e bike klarna 30/10** | – ⚠ 0/5 | – |
| it | **bici elettrica a rate 1,000/11** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| es | **bicicleta electrica a plazos 50/12** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |

### Model: Sur-Ron Light Bee

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **sur ron light bee kaufen 110/6** | – ⚠ 0/5 | – |
| en | **sur ron light bee for sale 110/16** | – ⚠ 0/5 | sur ron light bee price 170/– |
| fr | **sur ron light bee prix 70/4** | – ⚠ 0/5 | – |
| it | **sur ron light bee prezzo 50/8** | sur ron light bee 480/11 ⚠ 1/5 | – |
| es | **sur ron light bee precio 90/4** | – ⚠ 0/5 | – |
| pl | **sur ron light bee cena 20/5** | – ⚠ 0/5 | – |

### Model: Talaria Sting

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **talaria sting kaufen 20/6** | – ⚠ 0/5 | – |
| en | **talaria sting price 20/11** | – ⚠ 0/5 | talaria sting for sale 30/–; buy talaria sting 20/– |
| it | **talaria sting 880/13** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| es | **talaria sting 390/15** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |

### Model: Talaria XXX

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| en | **talaria xxx 1,900/14** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| it | **talaria xxx 170/15** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |

### Components: spare parts & tuning (Sur-Ron/Talaria)

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **sur ron ersatzteile 30/0** | – ⚠ 0/5 | – |
| de (AT) | **sur ron tuning 20/2** | – ⚠ 0/5 | – |

### Brand hub: Sur-Ron

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **sur ron kaufen 260/3** | sur ron preis 170/7; sur ron günstig 30/12 ⚠ 2/5 | – |
| de (AT) | **sur ron kaufen 140/10** | sur ron preis 110/11 ⚠ 1/5 | – |
| de-CH | **sur ron kaufen 110/10** | sur ron preis 20/19 ⚠ 1/5 | – |
| en | **sur ron for sale 320/16** | sur ron price 210/20; buy sur ron 50/20 ⚠ 2/5 | cheap sur ron 70/– |
| fr | **sur ron pas cher 210/10** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | sur ron prix 880/–; acheter sur ron 20/– |
| it | **sur ron prezzo 170/15** | – ⚠ 0/5 | – |
| es | **sur ron precio 170/6** | comprar sur ron 20/3 ⚠ 1/5 | – |
| nl | **sur ron kopen 720/9** | sur ron prijs 260/9 ⚠ 1/5 | – |
| pl | **sur ron cena 1,000/15** | – ⚠ 0/5 | – |
| cs | **sur ron cena 20/3** | – ⚠ 0/5 | sur ron prodej 20/– |

### Brand hub: Talaria

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **talaria kaufen 20/4** | talaria preis 20/10 ⚠ 1/5 | – |
| en | **buy talaria 20/4** | – ⚠ 0/5 | cheap talaria 110/–; talaria for sale 110/–; talaria price 30/– |
| fr | ⚠ none at KD ≤28 | – | talaria prix 110/– |
| it | **talaria prezzo 480/12** | – ⚠ 0/5 | – |
| es | **talaria precio 50/11** | – ⚠ 0/5 | – |
| nl | **talaria kopen 20/6** | – ⚠ 0/5 | – |

### Brand hub: Stark Varg

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **stark varg preis 1,300/17** | stark varg kaufen 390/12 ⚠ 1/5 | – |
| en | **stark varg for sale 260/9** | buy stark varg 20/8 ⚠ 1/5 | stark varg price 480/–; cheap stark varg 50/– |
| fr | **stark varg prix 880/19** | stark varg 18,100/23 ⚠ 1/5 | – |
| it | **stark varg prezzo 1,900/15** | stark varg 14,800/27 ⚠ 1/5 | – |
| es | **stark varg precio 2,400/15** | stark varg 12,100/22 ⚠ 1/5 | comprar stark varg 40/– |
| pt | **stark varg 2,900/22** | – ⚠ 0/5 | – |
| nl | **stark varg prijs 720/14** | stark varg kopen 90/12 ⚠ 1/5 | – |

### Brand hub: E Ride Pro

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **e ride pro 2,900/15** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| de-CH | **e ride pro 590/9** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| en | **e ride pro 2,900/13** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| it | **e ride pro 320/8** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| es | **e ride pro 320/7** | – ⚠ 0/5 | – |

### Brand hub: Segway

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **segway dirt ebike 30/18** | – ⚠ 0/5 | – |
| en | **segway dirt ebike 20/22** | – ⚠ 0/5 | – |
| fr | **segway x260 prix 20/18** | – ⚠ 0/5 | – |

### Brand hub: Bafang

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **bafang 1,900/15** | – ⚠ 0/5 | – |
| en | **bafang 1,000/16** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| it | **bafang 720/13** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| pt | ⚠ none at KD ≤28 | – | bafang 110/30 |
| pl | **bafang 1,300/20** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |

### Kits: e-bike motors

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **mittelmotor umbausatz 20/4** | nabenmotor umbausatz 20/10; bafang mittelmotor kaufen 20/13 ⚠ 2/5 | – |
| de (AT) | **mittelmotor umbausatz 30/4** | – ⚠ 0/5 | – |
| de-CH | **mittelmotor umbausatz 30/11** | – ⚠ 0/5 | – |
| it | **motore centrale bici 40/9** | – ⚠ 0/5 | – |
| es | **motor central bicicleta 20/7** | – ⚠ 0/5 | – |
| pt | **motor bicicleta eletrica 110/10** | – ⚠ 0/5 | – |

### Conversion kits category

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **e bike umbausatz mit akku 390/23** | e bike umbausatz kaufen 20/17 ⚠ 1/5 | – |
| en | **ebike conversion kit for sale 20/3** | cheap ebike conversion kit 320/28 ⚠ 1/5 | ebike conversion kit price 20/42 |
| it | **kit conversione bici elettrica prezzo 20/8** | – ⚠ 0/5 | – |
| nl | **bafang ombouwset 30/5** | voorwielmotor ombouwset 20/5; bafang middenmotor kopen 20/10; ombouwset elektrische fiets 880/28 ⚠ 3/5 | – |
| pl | **bafang zestaw 20/2** | – ⚠ 0/5 | – |

### Batteries: chargers

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **e bike ladegerät 48v 20/9** | – ⚠ 0/5 | – |
| en | **ebike charger price 20/7** | – ⚠ 0/5 | – |
| it | **caricabatterie bici elettrica 260/10** | – ⚠ 0/5 | – |
| es | **cargador bicicleta electrica 210/12** | – ⚠ 0/5 | – |
| nl | **oplader elektrische fiets 720/11** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |

### Batteries & charging category

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **e bike akku kaufen 260/20** | e bike akku 36v 210/18; e bike akku 52v 20/6; e bike akku preis 20/14; e bike akku günstig 20/19 ⚠ 4/5 | – |
| de (AT) | **e bike akku preis 30/12** | e bike akku kaufen 20/19 ⚠ 1/5 | – |
| de-CH | **e bike akku kaufen 20/10** | – ⚠ 0/5 | – |
| en | **ebike battery for sale 70/16** | cheap ebike battery 50/17; 72v battery price 20/16; buy ebike battery 20/20 ⚠ 3/5 | ebike battery price 30/– |
| fr | ⚠ none at KD ≤28 | – | batterie velo electrique prix 260/–; acheter batterie velo electrique 20/– |
| it | **batteria bici elettrica prezzo 140/8** | – ⚠ 0/5 | – |
| es | **comprar bateria bicicleta electrica 20/9** | – ⚠ 0/5 | – |
| nl | **accu elektrische fiets kopen 170/22** | accu elektrische fiets prijs 40/18 ⚠ 1/5 | – |
| pl | **bateria do roweru elektrycznego cena 20/7** | – ⚠ 0/5 | – |

### Components: throttles & displays

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **e bike display 880/16** | – ⚠ 0/5 | – |
| fr | **afficheur velo electrique 40/10** | – ⚠ 0/5 | – |
| pl | **manetka do roweru elektrycznego 390/18** | – ⚠ 0/5 | – |

### Gear: helmets

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **motocross helm kaufen 70/18** | – ⚠ 0/5 | – |
| de (AT) | **motocross helm kaufen 30/12** | – ⚠ 0/5 | – |
| de-CH | ⚠ none at KD ≤28 | – | motocross helm kaufen 30/– |
| en | **cheap motocross helmet 30/9** | motocross helmet price 20/9 ⚠ 1/5 | motocross helmet for sale 30/–; buy motocross helmet 20/– |
| fr | **acheter casque moto cross 20/28** | – ⚠ 0/5 | casque moto cross pas cher 390/–; casque moto cross prix 20/– |
| it | **casco cross prezzo 20/9** | – ⚠ 0/5 | – |
| es | **casco motocross precio 20/9** | comprar casco motocross 20/12 ⚠ 1/5 | – |
| nl | **crosshelm kopen 50/9** | goedkope crosshelm 20/11; crosshelm aanbieding 20/18; crosshelm kind 210/9 ⚠ 3/5 | – |

### Gear: goggles

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **motocross brille kaufen 20/10** | – ⚠ 0/5 | – |
| de-CH | ⚠ none at KD ≤28 | – | motocross brille kaufen 20/– |
| en | **motocross goggles for sale 20/8** | – ⚠ 0/5 | – |
| it | **occhiali cross 170/13** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| nl | **crossbril 590/9** | crossbril kopen 40/9; goedkope crossbril 20/7 ⚠ 2/5 | – |

### Gear: boots

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **motocross stiefel günstig 20/11** | motocross stiefel kaufen 20/11 ⚠ 1/5 | – |
| de-CH | ⚠ none at KD ≤28 | – | motocross stiefel kaufen 20/– |
| en | **buy alpinestars boots 20/9** | buy motocross boots 20/11; cheap alpinestars boots 20/16; cheap motocross boots 110/9 ⚠ 3/5 | motocross boots for sale 90/– |
| fr | ⚠ none at KD ≤28 | – | bottes moto cross pas cher 140/– |
| es | **botas motocross oferta 20/3** | botas motocross 1,000/16 ⚠ 1/5 | – |
| nl | **crosslaarzen kopen 20/9** | – ⚠ 0/5 | – |

### Gear: gloves

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de (AT) | **motocross handschuhe 170/9** | – ⚠ 0/5 | – |
| en | **buy motocross gloves 20/6** | – ⚠ 0/5 | motocross gloves for sale 20/– |
| it | **guanti cross 260/14** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| nl | **crosshandschoenen 260/5** | – ⚠ 0/5 | – |

### Gear: body armour

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de (AT) | **motocross brustpanzer 110/11** | – ⚠ 0/5 | – |
| de-CH | **motocross protektoren 30/9** | – ⚠ 0/5 | – |
| fr | **pare pierre moto cross 720/13** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| pt | **colete motocross 390/8** | – ⚠ 0/5 | – |

### Brand hub: Alpinestars

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | ⚠ none at KD ≤28 | – | alpinestars 22,200/48 |
| de (AT) | **alpinestars 6,600/26** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| de-CH | **alpinestars 5,400/15** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| en | ⚠ none at KD ≤28 | – | alpinestars 14,800/41 |
| fr | ⚠ none at KD ≤28 | – | alpinestars 14,800/44 |
| it | ⚠ none at KD ≤28 | – | alpinestars 27,100/40 |
| es | **alpinestars 14,800/25** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| pt | **alpinestars 6,600/26** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| nl | ⚠ none at KD ≤28 | – | alpinestars 6,600/40 |
| pl | **alpinestars 9,900/20** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| cs | **alpinestars 3,600/14** | – ⚠ 0/5 | – |

### Brand hub: Fox Racing

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **fox racing 5,400/21** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| de (AT) | **fox racing 1,300/17** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| de-CH | **fox racing 720/18** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| fr | **fox racing 4,400/26** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| it | **fox racing 2,400/25** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| es | **fox racing 2,900/20** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| pt | ⚠ none at KD ≤28 | – | fox racing 720/36 |
| nl | **fox racing 1,300/25** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| pl | ⚠ none at KD ≤28 | – | fox racing 1,300/39 |
| cs | **fox racing 720/12** | – ⚠ 0/5 | – |

### Brand hub: Leatt

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **leatt 4,400/17** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| de (AT) | **leatt 880/19** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| de-CH | **leatt 880/15** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| en | ⚠ none at KD ≤28 | – | leatt 1,600/34 |
| fr | **leatt 1,600/16** | – ⚠ 0/5 | – |
| it | **leatt 1,900/19** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| es | ⚠ none at KD ≤28 | – | leatt 2,400/36 |
| pl | **leatt 2,900/12** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |
| cs | **leatt 720/14** _(brand/model name (navigational))_ | – ⚠ 0/5 | – |

### Safety gear category

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| fr | **equipement moto cross 1,600/18** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| it | **abbigliamento cross 260/16** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| pt | **equipamento motocross 480/15** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| nl | **crosskleding 260/17** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |

### E-motos: kids & pit bikes

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de-CH | **kinder elektro motorrad 140/16** | elektro motocross kinder 20/7 ⚠ 1/5 | – |
| en | **electric pit bike for sale 20/13** | – ⚠ 0/5 | – |
| it | **pit bike elettrica prezzo 20/7** | – ⚠ 0/5 | – |
| nl | **elektrische crossmotor kind 480/11** _(no T keyword at KD ≤28: Commercial used)_ | elektrische pitbike 260/14 ⚠ 1/5 | – |
| pl | **cross elektryczny dla dzieci 1,900/11** | pit bike elektryczny 480/8 ⚠ 1/5 | – |

### Homepage (primary per locale)

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **e motorrad kaufen 390/11** | elektro motorrad kaufen 260/19; elektromotorrad kaufen 170/24; elektromotorrad preis 20/10; e motorrad preis 20/12; elektro motorrad preis 20/12 | – |
| de (AT) | **elektro motorrad 1,900/19** | e motorrad kaufen 90/19; elektromotorrad kaufen 20/14; elektro motorrad kaufen 20/19 | – |
| de-CH | **e motorrad 1,300/21** | elektromotorrad kaufen 20/8; elektro motorrad kaufen 20/13 ⚠ 2/3 | – |
| en | **electric motorbike for sale 320/20** | electric motorbike price 210/19; buy electric motorbike 90/16; cheap electric motorbike 90/19 | electric motorbike shop 20/43 |
| fr | **moto electrique 49,500/25** | moto electrique pas cher 590/19; acheter moto electrique 30/8; acheter moto electrique adulte 20/20 | moto electrique prix 390/–; moto electrique adulte pas cher 140/–; moto electrique vente 20/32; moto electrique adulte prix 20/– |
| it | **moto elettrica prezzo 480/13** | moto elettrica vendita 50/12; moto elettrica 18,100/19; moto elettrica economica 140/10 | – |
| es | **moto electrica precio 720/11** | moto electrica venta 40/24; moto electrica oferta 20/24; moto electrica barata 390/12 | moto electrica 18,100/30; comprar moto electrica 390/29 |
| pt | **moto eletrica preço 480/7** | comprar moto eletrica 70/10; moto eletrica venda 30/18; moto eletrica 18,100/16; mota eletrica 14,800/16; mota eletrica barata 110/13 | moto eletrica barata 110/–; comprar mota eletrica 30/– |
| nl | **elektrische motor kopen 140/12** | elektrische motor prijs 20/7; elektrische motor te koop 20/9; elektrische motor 2,900/15 | – |
| pl | **motor elektryczny cena 40/6** | – ⚠ 0/3 | – |
| cs | **elektromotorka 3,600/20** | elektromotorka cena 20/6 ⚠ 1/3 | – |

### E-motos & e-dirt bikes category

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **e dirt bike 1,000/14** | e dirt bike kaufen 20/9; e motocross kaufen 20/9; e crossbike kaufen 20/12; elektro enduro kaufen 20/17; elektro motocross kaufen 20/25; elektro cross kaufen 20/25; e enduro 880/10; elektro crossmotorrad 590/14 | – |
| de (AT) | **elektro motocross kaufen 30/15** | elektro enduro kaufen 20/13; elektro cross kaufen 20/15 ⚠ 2/5 | – |
| de-CH | **elektro dirt bike 170/6** | elektro dirtbike 170/6; e motocross kaufen 20/9; elektro cross kaufen 20/9; elektro motocross kaufen 20/17 ⚠ 4/5 | – |
| en | **electric dirt bike for sale 260/9** | e dirt bike for sale 70/12; electric motocross bike for sale 40/18; electric scrambler for sale 20/5; electric enduro bike for sale 20/7; cheap electric motocross bike 20/11; e dirt bike price 20/11; electric trail bike for sale 20/11; electric off road bike for sale 20/13 | – |
| fr | **enduro electrique prix 20/14** | moto cross electrique pas cher 110/10 ⚠ 1/5 | moto electrique cross 1,000/–; moto cross electrique adulte pas cher 70/–; moto cross electrique prix 50/–; moto electrique cross prix 50/–; moto cross electrique adulte prix 20/– |
| it | **moto cross elettrica adulti prezzo 90/7** | moto cross elettrica prezzo 20/6; enduro elettrica prezzo 20/8 ⚠ 2/5 | – |
| es | **moto enduro electrica precio 50/7** | moto electrica cross precio 20/5; moto cross electrica precio 20/7 ⚠ 2/5 | – |
| nl | **elektrische dirtbike 720/13** | elektrische dirtbike kopen 70/6; elektrische crossmotor kopen 30/9; elektrische crossmotor prijs 20/3; elektrische enduro te koop 20/6; elektrische offroad motor 20/7; elektrische motorcross kopen 20/9; elektrische crossmotor te koop 20/14; elektrische crossmotor 2,900/12 | – |
| pl | **elektryczny cross cena 20/14** | – ⚠ 0/5 | motocykl elektryczny sklep 30/31 |
| cs | **elektricke enduro 170/5** | – ⚠ 0/5 | – |

### E-bikes: e-MTB

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **e mtb kaufen 260/24** | e mtb angebot 40/10; e mtb preis 20/26; e bike fully 8,100/25; e mtb günstig 90/14 ⚠ 4/5 | e mountainbike 12,100/45 |
| de (AT) | **e mtb kaufen 30/12** | e mtb angebot 20/9; e mtb günstig 20/13; e mountainbike 1,600/22 ⚠ 3/5 | – |
| de-CH | **e mtb kaufen 90/9** | e mountainbike 1,900/18 ⚠ 1/5 | – |
| en | **electric mountain bike for sale 720/13** | buy electric mountain bike 110/24; electric mountain bike price 20/20; electric mountain bike 12,100/28; full suspension electric mountain bike 1,900/16 ⚠ 4/5 | cheap electric mountain bike 320/– |
| fr | ⚠ none at KD ≤28 | – | vtt electrique pas cher 720/–; vtt electrique promo 480/–; vtt electrique prix 210/–; acheter vtt electrique 20/– |
| it | **mtb elettrica economica 110/14** | mtb elettrica prezzo 20/14; mtb elettrica 3,600/23; mtb elettrica biammortizzata 320/7; mtb elettrica offerta 90/11 ⚠ 4/5 | – |
| es | **comprar bicicleta electrica montaña 20/12** | bicicleta electrica montaña barata 90/14 ⚠ 1/5 | – |
| nl | **elektrische mountainbike kopen 260/23** | elektrische mountainbike prijs 20/17; elektrische mountainbike 6,600/24; e mtb 1,300/21; elektrische mountainbike aanbieding 210/25; goedkope elektrische mountainbike 90/26 | – |
| cs | **celoodpruzene elektrokolo 90/9** | – ⚠ 0/5 | – |

### E-bikes: folding

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **e klapprad kaufen 140/22** | e klapprad günstig 20/20 ⚠ 1/5 | – |
| de (AT) | **e klapprad 320/25** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| en | **folding electric bike for sale 140/17** | folding electric bike price 20/21 ⚠ 1/5 | folding electric bike 8,100/31; cheap folding electric bike 210/31; buy folding electric bike 140/32 |
| fr | **acheter velo electrique pliant 20/25** | velo electrique pliant pas cher 480/23 ⚠ 1/5 | velo electrique pliant prix 20/– |
| it | **bici elettrica pieghevole prezzo 20/14** | bici elettrica pieghevole 6,600/20; bici elettrica pieghevole economica 110/14; bici elettrica pieghevole offerta 90/13 ⚠ 3/5 | – |
| es | **bicicleta electrica plegable precio 40/12** | comprar bicicleta electrica plegable 20/20; bicicleta electrica plegable 3,600/20; bicicleta electrica plegable barata 260/21 ⚠ 3/5 | – |
| pt | **bicicleta eletrica dobravel preço 20/8** | – ⚠ 0/5 | – |
| nl | **elektrische vouwfiets kopen 1,000/27** | elektrische vouwfiets prijs 20/20; goedkope elektrische vouwfiets 140/20 ⚠ 2/5 | elektrische vouwfiets 9,900/29; elektrische vouwfiets aanbieding 590/30 |
| pl | **rower elektryczny skladany 3,600/15** | – ⚠ 0/5 | – |
| cs | **skladaci elektrokolo 1,600/11** | – ⚠ 0/5 | – |

### E-bikes: cargo

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **e lastenrad kaufen 110/12** | e lastenrad preis 20/26; e lastenrad günstig 50/28 ⚠ 2/5 | – |
| de (AT) | **e lastenrad 260/23** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| de-CH | **e lastenrad 20/15** | – ⚠ 0/5 | – |
| en | **electric cargo bike for sale 40/8** | buy electric cargo bike 20/8; electric cargo bike price 20/10; electric cargo bike 1,900/21 ⚠ 3/5 | – |
| fr | ⚠ none at KD ≤28 | – | velo cargo electrique pas cher 110/–; velo cargo electrique prix 70/– |
| it | **cargo bike elettrica prezzo 20/6** | – ⚠ 0/5 | – |
| es | **bicicleta electrica de carga 210/17** | – ⚠ 0/5 | – |
| nl | **elektrische bakfiets prijs 20/6** | – ⚠ 0/5 | elektrische bakfiets 9,900/44; elektrische bakfiets kopen 880/45; elektrische bakfiets aanbieding 480/35; goedkope elektrische bakfiets 320/39 |
| pl | **rower elektryczny cargo 480/17** | – ⚠ 0/5 | – |

### E-bikes: fat bikes

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **fatbike e bike kaufen 20/10** | – ⚠ 0/5 | – |
| de-CH | **fatbike e bike 30/10** | – ⚠ 0/5 | – |
| en | **fat tyre electric bike 2,400/11** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| fr | **fat bike electrique pas cher 210/19** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | fat bike electrique prix 30/–; acheter fat bike electrique 20/– |
| it | **fat bike elettrica prezzo 20/5** | fat bike elettrica offerta 70/20 ⚠ 1/5 | – |
| es | **fat bike electrica precio 20/8** | comprar fat bike electrica 20/14 ⚠ 1/5 | – |
| nl | ⚠ none at KD ≤28 | – | fatbike 110,000/59; fatbike kopen 14,800/67; goedkope fatbike 1,600/37; fatbike prijs 720/42; fatbike aanbieding 720/49; fatbike elektrisch 390/44 |
| cs | **fatbike elektrokolo 110/8** | – ⚠ 0/5 | – |

### E-bikes: S-pedelec (45 km/h)

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **s pedelec kaufen 720/26** | s pedelec preis 20/19; s pedelec günstig 70/9 ⚠ 2/5 | – |
| de (AT) | **s pedelec kaufen 30/11** | – ⚠ 0/5 | – |
| de-CH | **s pedelec 1,000/17** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | s pedelec kaufen 30/– |
| nl | **speed pedelec kopen 880/18** | speed pedelec aanbieding 390/19; speed pedelec prijs 50/19; goedkope speed pedelec 50/7 ⚠ 3/5 | speed pedelec 12,100/39 |

### E-bikes: city & trekking

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | ⚠ none at KD ≤28 | – | e trekkingbike kaufen 20/– |
| de (AT) | ⚠ none at KD ≤28 | – | e trekkingbike kaufen 20/– |
| de-CH | **e citybike 90/10** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| en | **electric hybrid bike 1,600/16** _(no T keyword at KD ≤28: Commercial used)_ | electric city bike 480/28 ⚠ 1/5 | – |
| es | **bicicleta electrica urbana 720/22** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| nl | ⚠ none at KD ≤28 | – | elektrische stadsfiets 1,300/42; elektrische stadsfiets kopen 20/32; goedkope elektrische stadsfiets 20/44 |
| pl | **rower elektryczny miejski 1,000/27** | – ⚠ 0/5 | – |

### E-bikes: women / men

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **e bike herren 22,200/25** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| de (AT) | **e bike damen 1,600/13** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| de-CH | **e bike damen 1,300/13** _(no T keyword at KD ≤28: Commercial used)_ | e bike herren 390/12 ⚠ 1/5 | – |
| en | **electric bike for women 260/10** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| fr | **velo electrique femme 9,900/19** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | – |
| nl | **elektrische fiets dames kopen 90/13** | goedkope elektrische fiets dames 260/15 ⚠ 1/5 | elektrische fiets dames 14,800/46; elektrische fiets dames aanbieding 1,900/47; elektrische fiets dames prijs 20/41 |

### Brand hubs: e-bike brands (only if stocked)

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **ktm e bike 18,100/17** | specialized e bike 6,600/19; orbea e bike 1,900/21; haibike 22,200/20; gazelle e bike 9,900/19; engwe 4,400/24; super73 880/17 | cube e bike 49,500/37; tenways 12,100/30; fiido 9,900/45; vanmoof 9,900/48 |
| de (AT) | **cube e bike 6,600/18** | ktm e bike 4,400/14; haibike 1,900/18; gazelle e bike 110/15; vanmoof 590/28; orbea e bike 480/14 | fiido 1,000/31 |
| de-CH | **haibike 1,300/15** | ktm e bike 1,000/11; specialized e bike 1,000/21; gazelle e bike 110/15; cube e bike 5,400/23; orbea e bike 480/11; super73 260/15 | vanmoof 590/32; fiido 210/29 |
| en | **haibike 5,400/16** | specialized ebike 1,900/25; tenways 1,600/16; orbea ebike 1,300/11; gazelle ebike 480/27 ⚠ 4/5 | fiido 3,600/29; super73 1,300/44 |
| fr | **cube velo electrique 2,900/22** | specialized velo electrique 140/20 ⚠ 1/5 | fiido 8,100/39; haibike 2,900/29 |
| it | **engwe 12,100/22** | specialized bici elettrica 480/20; haibike 3,600/23; orbea bici elettrica 110/18 ⚠ 3/5 | fiido 6,600/41 |
| es | **engwe 3,600/20** _(brand/model name (navigational))_ | fiido 3,600/25; haibike 1,900/22; cube bicicleta electrica 170/10; orbea bicicleta electrica 170/15 ⚠ 4/5 | – |
| nl | **tenways 22,200/23** _(no T keyword at KD ≤28: Commercial used)_ | haibike 1,000/17; vanmoof 12,100/27; fiido 5,400/28; engwe 2,900/21; super73 1,600/20 | gazelle e bike 9,900/35 |
| pl | **engwe 5,400/24** | fiido 4,400/26 ⚠ 1/5 | – |
| cs | **cube elektrokolo 2,400/15** _(no T keyword at KD ≤28: Commercial used)_ | fiido 210/25 ⚠ 1/5 | – |

### E-bikes category

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| de | **e bike kaufen 18,100/50** _(owner override (KD 50))_ | e bike angebot 480/20; e bike online shop 320/15; e bike günstig 3,600/19 ⚠ 3/5 | e bike preis 390/49; e bike händler 210/63 |
| de (AT) | **e bike kaufen 5,400/42** _(owner override (KD 42))_ | e bike angebot 210/16; e bike online shop 30/2; e bike günstig 590/12 ⚠ 3/5 | e bike preis 90/40; e bike händler 20/46 |
| de-CH | **e bike kaufen 4,400/33** _(owner override (KD 33))_ | e bike online shop 30/10; e bike angebot 20/15; e bike händler 20/23 ⚠ 3/5 | e bike günstig 720/32; e bike preis 20/– |
| en | **electric bike for sale 1,900/22** | cheap electric bike 3,600/26 ⚠ 1/5 | electric bike 90,500/53; electric bike shop 2,900/66; ebike shop 1,600/55; electric bike price 1,300/37; buy electric bike 1,300/– |
| fr | **velo electrique pas cher 4,400/25** | velo electrique prix 2,400/28; acheter velo electrique 480/28; velo electrique promo 1,000/19 ⚠ 3/5 | magasin velo electrique 880/44 |
| it | **bici elettrica prezzo 880/28** | bici elettrica vendita 390/12; bici elettrica economica 1,600/28 ⚠ 2/5 | bici elettrica 90,500/37; ebike 14,800/30; bici elettrica offerta 2,400/29 |
| es | **comprar bicicleta electrica 720/25** | bicicleta electrica barata 1,600/13; bicicleta electrica oferta 260/12 ⚠ 2/5 | bicicleta electrica 33,100/40; ebike 6,600/47; bicicleta electrica precio 480/41 |
| pt | **bicicleta eletrica preço 480/11** | bicicleta eletrica promoção 20/6; ebike 5,400/19; bicicleta eletrica 4,400/17 ⚠ 3/5 | bicicleta eletrica barata 210/–; comprar bicicleta eletrica 170/– |
| nl | ⚠ none at KD ≤28 | – | elektrische fiets 135,000/67; e bike 14,800/50; elektrische fiets aanbieding 4,400/42; goedkope elektrische fiets 4,400/50; elektrische fiets kopen 4,400/69; elektrische fiets prijs 210/51 |
| pl | **sklep rowery elektryczne 170/9** | rower elektryczny promocja 390/17; rowery elektryczne promocja 260/11 ⚠ 2/5 | rower elektryczny 110,000/60; ebike 18,100/30; tani rower elektryczny 720/31; rower elektryczny cena 720/50; rowery elektryczne cena 590/47; rowery elektryczne sklep 170/55 |
| cs | **elektrokolo akce 390/10** _(no T keyword at KD ≤28: Commercial used)_ | – ⚠ 0/5 | elektrokola 22,200/30; elektrokolo 22,200/33; elektrokolo cena 140/32; elektrokolo prodej 90/– |

### Shop /shop (store-intent terms)

| Locale | Primary | Secondary (T/C, KD ≤28) | Held (KD >28 or KD n/a) |
|---|---|---|---|
| it | **negozio bici elettriche 1,600/27** | – ⚠ 0/5 | – |
| es | ⚠ none at KD ≤28 | – | tienda bicicletas electricas 110/42 |
| pt | **loja bicicletas eletricas 20/20** | – ⚠ 0/5 | – |
