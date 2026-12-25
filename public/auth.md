# Auth.md

## Site: E-MOTO EUROPE — High-Performance E-Motos & Conversion Kits

## Agent Registration
No authentication required. All resources are publicly accessible.

## Public Resources
| Resource | URL |
|---|---|
| Product Catalog | https://emoto-europe.com/shop/ |
| Blog & Legal Guides | https://emoto-europe.com/magazin/ |
| FAQ | https://emoto-europe.com/faq/ |
| Wholesale Portal | https://emoto-europe.com/wholesale/ |
| Products API | https://emoto-europe.com/api/products/ |
| Categories API | https://emoto-europe.com/api/categories/ |
| Search API | https://emoto-europe.com/api/search/ |
| Search for agents (Markdown) | https://emoto-europe.com/.well-known/search?q={query} |
| MCP Streamable Server | https://emoto-europe.com/api/mcp/ |

## Authentication

```json
{
  "agent_auth": {
    "register_uri": null,
    "identity_types_supported": ["none"],
    "credential_types_supported": ["none"],
    "notes": "No authentication required. All resources are public."
  }
}
```

## Ordering
Human-in-the-loop required. Agents may browse catalog, calculate totals and prepare order drafts.
Orders are completed by a human via SEPA Vorkasse, WhatsApp Concierge, or secure order forms. No automated charge or card storage.
