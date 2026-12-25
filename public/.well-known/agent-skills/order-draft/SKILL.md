---
name: order-draft
description: "Prepare an order draft with totals and a WhatsApp link. A person checks and completes the order; nothing is charged."
---

# order-draft

Call the MCP tool "create_order_draft" at https://emoto-europe.com/api/mcp/ with items [{ "slug": "...", "quantity": 1 }] and optional notes.

The answer holds the line items, the total, the total with the 5% crypto discount and a WhatsApp link.
A person has to open the link and complete the order. The tool never places an order or takes a payment.
Payment methods: SEPA Banküberweisung / Vorkasse; Kryptowährung (Bitcoin BTC); Kryptowährung (USDT TRC20/ERC20); Klarna Rechnungskauf / Sofort; iDEAL (Niederlande); BLIK (Polen); WhatsApp VIP Concierge.
