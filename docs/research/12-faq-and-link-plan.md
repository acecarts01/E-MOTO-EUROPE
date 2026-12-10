# FAQ bank and inbound link plan (10 Dec 2026)

## FAQ bank (`faq-bank.csv`, 15 entries)
- One question lives on exactly one page per market (no duplicates across pages).
- Answers are 40–60 words and use only verified brand and compliance facts from CLAUDE.md (payments, 5 % crypto, ADR Class 9, Dachser, StVZO off-road framing, EN 15194). No invented statistics, prices or claims.
- **Real Semrush question data is thin:** only 7 question keywords exist (DE/AT/CH "welches e bike", and 4 UK road-legal / e-bike-law questions). 5 of the 15 FAQs carry volume and KD; the other 10 are policy questions with no search volume, labelled `source=policy`.
- UK legal answers are marked `[verify against GOV.UK before publishing]`. Do not publish the bracketed text, and state no UK numbers without reading the source.
- **Flag:** CLAUDE.md lists shipping to Germany, EU-27 and Switzerland only. UK is mapped as a keyword market but is not a stated shipping destination. Confirm before building UK pages.
- Only DE (and AT/CH where noted) answers are written. Other locales need translations of the same questions (not written).

## Inbound link plan (`link-plan.csv`, 5,945 rows)
Method (keyword-engine page-mapping rules): each page gets one inbound link per assigned keyword (primary and secondaries), each from a different page of the same market, anchor text equal to the keyword, no self-links, at most one anchor per target per source. Caps: category hubs 8, brand hubs 10, guides 12, product pages 4, homepage 6.
- Source order: category hub, brand hub, guides (legal, best), sibling products, homepage.
- Primaries allocated first across all pages, then secondaries.
- **Result:** 21 primaries could not get a slot; 5,293 secondary and generated keywords exceed the capacity of the capped sources (about 50–56 % of keywords per market are placed). Unplaced rows are in `link-unplaced.csv`.
- To raise coverage: add the 20 planned blog posts as sources once written (cap 12 each), or raise product-page outgoing caps from 4 to 6. Both are your decision; the naturalness trade-off is real.
- Not yet verified: this is a plan. After the build, check every row renders on its source page.

## Owner-only actions (authority needs external inbound links)
Supplier/dealer listings, business-profile and citation listings, and outreach. Outbound links pass no authority to the site.
