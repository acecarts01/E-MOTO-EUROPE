# Product keyword supply vs need (137 catalogue products × 11 markets)

Audit date: Dec 2026. Source: `used-keywords.csv`, `product-keyword-map-semrush.csv`, `keyword-bank.csv` (all Semrush bulk pulls, refreshed).

## Need
Per product and market: 1 primary + 5 secondary (Transactional first, then Commercial; KD 1–28; volume > 0), plus supporting keywords and 7 tags, each unique across the site.

## What exists today
| Measure | Result |
|---|---|
| Product-market sets (product × market) | 1,540, every one already has 1 primary + 5 secondary slots filled |
| Primaries from Semrush data | 913 (T 253, C 6, **Navigational model name 654**), 627 are `[generated]` |
| Secondaries from Semrush data | 282 of 7,691 (**3.7 %**); 7,409 are `[generated]` model modifiers (kaufen, preis, price, buy …) with no volume or KD |
| Real Transactional/Commercial keywords per set | 0 in 1,281 sets · 1 in 206 · 2 in 52 · 3 in 1 |
| Products with **no** real T/C keyword in any market | **47 of 137** |
| Duplicates within a market | 0 |

## Reading
- The slots are full, but the full count is mostly generated. Under the skill's rules a keyword with no Semrush row (volume, KD, intent) is **unverified**. They stay as supporting keywords in copy, but they do not count toward the 1 + 5.
- 42 % of primaries are Navigational (the model name). That is only allowed when no pure T/C keyword exists at KD ≤ 28.
- Real model-level demand is small: most models have only the model name searched at volume ≥ 20. This is a market fact, not a pull failure.

## Supplementation plan (real data first, nothing padded)
1. **Re-pull** every product with fewer than 3 real T/C keywords (unfiltered, brand + one distinctive model word, bulk-refresh, then classify drop reasons: KD > 28, intent N/I only, KD n/a, volume floor).
2. **Primary swap:** where a pure T/C keyword exists at KD ≤ 28 (often brand/type level such as "[brand] kaufen"), it becomes the primary or a secondary on exactly one page; the model name moves to secondary.
3. **Tiers recorded per keyword:** `model` (real), `brand-type` (real, one page only), `generated` (model + transactional modifier, supporting only).
4. Products that still end below 1 + 5 real keywords go to `14-thin-products.csv` with the drop-reason counts, and to the no-demand report for your decision (nothing is removed or merged without your approval).

Thin list (all 137 ranked by real T/C count): `14-thin-products.csv`.
