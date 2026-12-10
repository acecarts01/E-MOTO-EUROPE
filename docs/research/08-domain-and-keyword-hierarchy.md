# Phase 5: Domain name and keyword hierarchy

Sources:
- Domain availability: checked 2026-12-09 in both the Vercel registrar and GoDaddy, which gave the same answers. Neither returned prices for these names, so the price is confirmed at checkout. All the names below are standard listings, not premium.
- Keyword data: `keyword-bank.csv`, from Semrush, 2026-12-09.

Nothing has been bought.

---

## A. Domain name

### What a good domain needs here
1. **Neutral across countries.** The site runs in 10 languages using sub-folders (`/pl/`, `/fr/` …). A `.eu` or `.com` domain suits every market, while a `.de` reads as "German shop" to Polish, French or Spanish buyers.
2. **Brand, not keyword.** Keywords in a domain give almost no ranking boost today. Brand recognition, clicks and links matter more. Exact-match names like "edirtbikes" are also English-only.
3. **No third-party trademarks.** Names using "surron", "talaria", "stark" or "varg" are out.
4. **Easy to say and spell in DE, PL, FR, IT, ES and NL.** No hyphens in the main domain.
5. **Fits the business.** E-MOTO Europe Mobility Systems GmbH (in formation, Munich) is an EU company, so it can register `.eu`.

### Shortlist (available on 2026-12-09)

| Domain | .com status | Fit | Notes |
|---|---|---|---|
| **emotoeurope.eu** | emotoeurope.com is **taken** | Matches the existing brand, legal name, logo and schema | Strongest fit with everything already built. The `.eu` shows the EU-wide scope. |
| emoto-europe.de | – | Germany trust and redirect | Register as a redirect only |
| emoto-europe.com | available | Defensive | Register as a redirect only |
| **voltenduro.com** (+ .eu) | **.com and .eu both free** | New brandable name: "volt" + "enduro" | Best option for a full rebrand. "Enduro" is understood in every target language. |
| voltdirt.eu | .com taken | Short and on-niche | Someone else holds the .com |
| dirtvolt.eu | .com taken (dirtvolts.com free) | Short | Plural .com only |
| trailvolt.eu | .com taken | Leans trail/MTB | Less dirt-bike focused |
| voltcross.eu | .com taken | Motocross feel | .com held by someone else |
| emotox.eu | .com taken | Short | Easily confused with "emotion" or "Botox" |
| edirtbikes.eu | .com taken | Exact match | English-only, weak brand |

Already taken (not available): edirt.eu/.com, voltmoto.eu/.com, emotohub.eu/.com, emoto.eu, edirtbike.eu/.com, ecross.eu, voltmx.eu/.com.

### Recommendation
- **Main domain: `emotoeurope.eu`**. Also register **`emoto-europe.de`** and **`emoto-europe.com`** and point both at it with 301 redirects.
  - Why: the brand name, company name, logo, structured data and all the site copy already say "E-MOTO EUROPE", so no rebrand is needed.
  - Watch-out: someone else owns `emotoeurope.com`. Check what it is before launch. If it's an active business in the same field, choose the rebrand option below instead.
- **Rebrand option: `voltenduro.com` + `voltenduro.eu`**. It's the only strong name where both the .com and the .eu are free.
- **Before buying either:** search the name in EUIPO TMview (EU trademark search) and DPMA (German register). Many brands use "Volt", including a competitor in this space, voltheads.de.
- **After buying:** update `SITE.domain` in `src/config/site.js` (currently `emoto-europe.de`), then run `npm run gen` and `npm run build && npm run crosscheck`.

---

## B. Keyword hierarchy

How the levels work:
- **Primary:** the homepage topic in each language. This is what the site is about.
- **Main:** top-level category pages.
- **Secondary:** sub-categories and brand hubs.
- **Supporting:** product, model and guide pages that link back up.

The format below is volume / KD.

### 1. Primary keyword (homepage, one per language)
The site's core offer is the electric dirt bike, where demand is highest and competition weakest (see `07-competitors-top20.md`).

| Locale | Primary keyword | Volume / KD | Close variants on the same page |
|---|---|---|---|
| EN (UK) | **electric dirt bike** | 12,100 / 9 | e dirt bike 1,900/13, electric dirt bike adults 1,900/13 |
| DE / AT / CH | **e dirt bike** | 1,000 / 5 (AT 210/7, CH 260/12) | elektro motocross 880/15, elektro dirt bike 590/7 |
| FR | **moto cross électrique** | 6,600 / 15 | moto cross électrique adulte 1,600/16, dirt bike électrique 720/12 |
| IT | **moto cross elettrica** | 1,900 / 14 | moto cross elettrica adulti 390/11 |
| ES | **moto cross eléctrica** | 1,000 / 8 | enduro eléctrica 140/9 |
| NL | **elektrische crossmotor** | 2,900 / 15 | elektrische crossmotor volwassenen 260/6, elektrische dirt bike 260/6 |
| PL | **elektryczny cross** | 3,600 / 18 | motocykl elektryczny 8,100/11 |
| PT | **mota cross elétrica** | 110 / 15 | mota elétrica 14,800/17 (broader) |
| CS | **elektrická motorka** | 5,400 / 13 | elektrické enduro 170/6 |

Not used as primaries:
- Brand terms ("sur ron", "talaria"): they're trademarks and belong on brand hubs.
- Very broad terms ("moto elettrica" 18,100, "electric motorbike" 14,800): they mix in road scooters and motorcycles, which would mean the wrong kind of visitor.

### 2. Main keywords (top-level categories)

| Category | DE | EN | FR | IT | ES | NL | PL |
|---|---|---|---|---|---|---|---|
| E-dirt bikes & e-motocross | elektro enduro 1,300/6 | electric motocross bike 1,300/25 | enduro électrique 590/12 | enduro elettrica 320/12 | enduro eléctrica 140/9 | elektrische crossmotor | elektryczne enduro 320/13 |
| Kids & pit bikes | – | electric pit bike 1,300/8 | – | pit bike elettrica 720/9 | pit bike eléctrica 390/14 | – | elektryczny pit bike 140/15 |
| E-bike conversion kits | e bike umbausatz 880/18, e bike nachrüstsatz 880/16 | ebike conversion kit with battery 2,400/29 | kit conversion vélo électrique 880/19 | kit conversione bici elettrica 1,000/12 | – | ombouwset elektrische fiets 880/23 | zestaw do konwersji 110/6 |
| Batteries & chargers | e bike akku 390 (AT), e bike ladegerät 880/20 | ebike battery 3,600/9, 72v battery 1,300/5 | batterie vélo électrique 4,400/21, chargeur 1,600/13 | batteria bici elettrica 2,400/13 | batería bicicleta eléctrica 720/8 | accu elektrische fiets 1,600/24 | bateria do roweru elektrycznego 2,900/12 |
| Riding gear | motocross helm 6,600/20 | motocross helmet 3,600/20 | casque moto cross 9,900/22 | casco cross 1,900/15 | casco motocross 3,600/20 | crosshelm 2,400/15 | kask crossowy 4,400/11 |
| E-bikes & e-MTB | model-led (see `06-…`) | | | | | | |

### 3. Secondary keywords (sub-categories and brand hubs)
- **Sur-Ron hub:**
  - PL sur ron 110,000/17
  - CH 12,100/30
  - AT 9,900/24
  - CZ 8,100/17
  - UK 5,400/13
  - FR 3,600/15
  - sur ron light bee: PL 8,100/12, FR 1,900/15
- **Talaria hub:**
  - UK 14,800/13
  - IT 12,100/28
  - FR 8,100/26
  - DE 5,400/12
  - ES 4,400/21
  - talaria sting: UK 3,600/13, DE 720/10
- **Stark Varg, E Ride Pro, KTM Freeride E, Segway dirt eBikes:** model-led (see `04-…`)
- **Bafang (kits):**
  - kit bafang ES 140/23
  - bafang display DE 880/12
- **Motor:**
  - e bike motor DE 1,600/13
  - moteur vélo électrique FR 2,900/19
  - motore bici elettrica IT 1,900/15
- **Goggles:**
  - motocross brille DE 1,600/13
  - lunette moto cross FR 1,600/14
  - gafas motocross ES 1,300/12
- **Throttles:**
  - ebike throttle UK 1,300/13
  - gashendel elektrische fiets NL 720/15
- **72V batteries:**
  - 72v battery UK 1,300/5
  - bateria 72v PL 320/7

### 4. Supporting keywords (product, model and guide pages)
- **Model pages:** the 140 model keywords in `04-product-catalog-90.csv` and `06-product-catalog-plus-50.csv`. Examples:
  - talaria komodo 27,300 (9 markets)
  - sur ron light bee x 28,050
  - specialized turbo levo 13,710
- **Guides** (informational, linking to categories):
  - "are e dirt bikes street legal"
  - Sur-Ron vs Talaria
  - electric dirt bike for adults
  - "elektro motocross für erwachsene" (AT 170/4)
  - pedelec vs. S-pedelec vs. L1e
  - ADR battery shipping
- **Every page links upward:** model → brand hub → main category → homepage primary.

### 5. Launch order (from search volume × competitor gaps)
1. `/pl/` Sur-Ron hub plus "elektryczny cross". This is the biggest open gap.
2. `/de/` (and de-CH) e-dirt bike homepage, Talaria and Sur-Ron hubs, elektro enduro.
3. `/en/` electric dirt bike, plus the Talaria hub (if UK shipping is approved).
4. `/fr/`, `/it/`, `/es/`, `/nl/` primaries and helmet/gear categories.
5. E-bike and e-MTB model pages once dealer supply is confirmed.

Note: `docs/keyword-map.md` still targets "e bike kaufen" from the original build. This document replaces it as the keyword source of truth.

> **Update 2026-12-09:** the page-by-page map in `09-keyword-map-all-pages.md` replaces sections B.1–B.4 above. It uses the stricter rule for a new site: primary keywords at KD ≤ 20 first, KD 21–28 only as a fallback, and KD 28 as the hard maximum.
