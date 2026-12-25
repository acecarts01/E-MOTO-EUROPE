---
name: search-products
description: "Search the E-MOTO EUROPE catalogue (e-motos, e-bikes, conversion kits, batteries, parts, protective gear) by keyword, category or maximum price."
---

# search-products

Use this when someone wants to find a product sold by E-MOTO EUROPE.

- Markdown: GET https://emoto-europe.com/.well-known/search?q={query}
- JSON: GET https://emoto-europe.com/api/search/?q={query}&category={category-slug}&max_price={number}
- MCP: tool "search_products" at https://emoto-europe.com/api/mcp/

Category slugs: komplette-e-motos, e-bike-umbausaetze, akkus-ladetechnik, komponenten-drivetrain, sicherheitsausruestung, e-bikes-pedelecs.
Prices are in EUR and include 19% German VAT. Shipping is added at checkout.
