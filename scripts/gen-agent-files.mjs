import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { SITE, CONTACT, SHOP, BRAND, CATEGORIES, PRODUCTS, POSTS, FAQ, SEO, COMPLIANCE } from '../src/config/site.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const DOMAIN = SITE.domain;
const BASE_URL = `https://${DOMAIN}`;

console.log(`[gen-agent-files] Generating agent & protocol files for ${DOMAIN}...`);

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// 1. public/robots.txt
// Policy: search engines and AI search/assistant bots may read the shop (that is how AI answers can
// cite it); bots that collect content to train AI models, build datasets or resell scraped data may not.
const PRIVATE_PATHS = ['/admin/', '/order/', '/thank-you-contact/', '/thank-you-order/', '/thank-you-wholesale/',
  '/*/thank-you-contact/', '/*/thank-you-order/', '/*/thank-you-wholesale/'];

const SEARCH_BOTS = [
  // search engines
  'Googlebot', 'Googlebot-Image', 'Storebot-Google', 'Bingbot', 'DuckDuckBot', 'Applebot', 'YandexBot', 'Qwantbot',
  'Bravebot', 'kagi-fetcher', 'SeznamBot', 'PetalBot',
  // AI search indexes and assistants that fetch a page to answer a user, with a link back
  'OAI-SearchBot', 'ChatGPT-User', 'OAI-AdsBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User',
  'Google-Agent', 'MistralAI-User', 'MistralAI-Index', 'Amzn-SearchBot', 'Amzn-User', 'Meta-WebIndexer',
  'Meta-ExternalFetcher', 'DuckAssistBot', 'YouBot',
  // link previews
  'facebookexternalhit', 'Twitterbot', 'LinkedInBot', 'Pinterestbot', 'WhatsApp', 'TelegramBot',
];

const TRAINING_BOTS = [
  // OpenAI, Anthropic, Google, Apple, Amazon, Meta, Mistral
  'GPTBot', 'ClaudeBot', 'anthropic-ai', 'Claude-Web', 'Google-Extended', 'GoogleOther', 'GoogleOther-Image',
  'GoogleOther-Video', 'Applebot-Extended', 'Amazonbot', 'Meta-ExternalAgent', 'FacebookBot', 'MistralAI-Training',
  // other model makers
  'cohere-ai', 'cohere-training-data-crawler', 'AI2Bot', 'Ai2Bot-Dolma', 'xAI-Grok', 'GrokBot', 'DeepSeekBot',
  'Bytespider', 'TikTokSpider', 'DoubaoBot', 'PanguBot', 'KimiBot', 'MoonshotBot', 'ChatGLM-Spider', 'QwenBot',
  'TongyiBot', 'ERNIEBot', 'YiyanBot', 'YiBot', 'Hunyuan', 'YandexAdditional', 'YandexAdditionalBot', 'SBIntuitionsBot',
  'ElevenlabsCrawler',
  // public datasets
  'CCBot', 'LAIONDownloader', 'laion-huggingface-processor', 'img2dataset', 'ICC-Crawler', 'Cotoyogi',
  // scrapers and data resellers that feed AI training
  'Diffbot', 'omgili', 'omgilibot', 'Webzio-Extended', 'ImagesiftBot', 'imageSpider', 'Timpibot', 'Kangaroo Bot',
  'FriendlyCrawler', 'VelenPublicWebCrawler', 'Sidetrade indexer bot', 'Brightbot 1.0', 'Factset_spyderbot',
  'SunriseTranscriptionReach', 'ISSCyberRiskCrawler', 'aiHitBot', 'Datenbank Crawler', 'Crawlspace', 'Scrapy',
];

const accessRules = ['Content-Signal: search=yes, ai-input=yes, ai-train=no', 'Allow: /', ...PRIVATE_PATHS.map((p) => `Disallow: ${p}`)].join('\n');

const robotsTxt = `# robots.txt for ${DOMAIN}
# Search and AI answers with a link back: yes. AI model training: no.

User-agent: *
${accessRules}

# Search engines, AI search and assistants acting for a user
${SEARCH_BOTS.map((b) => `User-agent: ${b}`).join('\n')}
${accessRules}

# General "no AI training" signal, read by crawlers without a named rule here
User-agent: __usage_ai-training
Disallow: /

# AI training, dataset and scraping bots: not allowed
${TRAINING_BOTS.map((b) => `User-agent: ${b}`).join('\n')}
Disallow: /

Sitemap: ${BASE_URL}/sitemap.xml
# Agent map: ${BASE_URL}/.well-known/ard.json

# Agent-readable resources
# llms.txt: ${BASE_URL}/llms.txt
# Search for agents: ${BASE_URL}/.well-known/search?q={query}
# API Catalog: ${BASE_URL}/.well-known/api-catalog
# Agent Skills: ${BASE_URL}/.well-known/agent-skills/index.json
# MCP Server Card: ${BASE_URL}/.well-known/mcp/server-card.json
`;

// 2. public/llms.txt
const llmsTxt = `# ${SITE.name}

> ${SITE.tagline}

${BRAND.description}

## Geschäftssitz & Rechtliches (Germany / Pan-Europe)
- Standort: ${CONTACT.address}
- Handelsregister: ${CONTACT.commercialRegistry}
- USt-IdNr.: ${CONTACT.vatId} | WEEE-Reg.-Nr.: ${CONTACT.weeeReg} | BattG: ${CONTACT.battGReg}
- Kundendienst: ${CONTACT.phone} | WhatsApp: ${CONTACT.whatsapp} | E-Mail: ${CONTACT.emailEncoded}
- Währung: ${SITE.currency} (€) inkl. 19% MwSt.
- Mindestbestellwert: Keine (0,00 €)
- Liefergebiet: ${CONTACT.serving}
- Versandkostenfrei ab: €${SHOP.freeShippingThreshold} (Zubehör & Kleinteile; E-Motos und Traktionsakkus per Spedition)
- Krypto-Rabatt: ${SHOP.cryptoDiscount}% automatischer Sofortrabatt bei Zahlung mit BTC oder USDT
- Zahlungsmethoden: SEPA Banküberweisung (Vorkasse), Klarna Rechnungskauf/Sofort, iDEAL, BLIK, Krypto (BTC, USDT), WhatsApp Concierge. (Kein PayPal, keine direkte Kreditkarten-Eingabe).

## Rechtliche Einordnung (StVZO & Offroad Sportgeräte)
- Pedelec-konform nach EN 15194:2017+A1:2024 (250W, 25 km/h): 250W Pedelec Umbausätze; die Zulässigkeit im Straßenverkehr hängt vom fertig umgebauten Fahrrad ab.
- Reine Offroad-Sportgeräte: E-Motos und Umbausätze mit mehr als 250W (1000W–5000W) oder Daumengas sind ausschließlich für den Einsatz auf Privatgelände und Rennstrecken (Off-Road only) zugelassen. Nicht zulässig im Geltungsbereich der StVZO.
- Gefahrgut: 52V & 72V Traktionsbatterien werden zertifiziert nach ADR Klasse 9 (UN 3480 / UN 3481) per Spedition transportiert.

## Produkt-Katalog
${CATEGORIES.map(c => `- [${c.name}](${BASE_URL}/shop/${c.slug}/): ${c.description}`).join('\n')}

## Ausgewählte Modelle
${PRODUCTS.filter(p => p.featured).map(p => `- [${p.name}](${BASE_URL}/shop/${p.category}/${p.slug}/): €${p.price.toFixed(2)} — ${p.shortDescription}`).join('\n')}

## Alle Produkte
${CATEGORIES.map(c => `### ${c.name}\n${PRODUCTS.filter(p => p.category === c.slug && !p.featured).map(p => `- [${p.name}](${BASE_URL}/shop/${p.category}/${p.slug}/): €${p.price.toFixed(2)} — ${p.shortDescription}`).join('\n')}`).join('\n\n')}

## Bildungs- & Rechtsratgeber
${POSTS.map(post => `- [${post.title}](${BASE_URL}/magazin/${post.slug}/): ${post.excerpt}`).join('\n')}

## Service & B2B
- [B2B Händlerportal](${BASE_URL}/wholesale/): Konditionen für Werkstätten & Händler
- [Häufige Fragen (FAQ)](${BASE_URL}/faq/): 40-60 Wörter Direktantworten zu StVZO, Akkus & Versand
- [Förderungs- & Finanzierungsrechner](${BASE_URL}/foerderung/): Förderungen für E-Mobilität prüfen

## Sprachen
${SITE.supportedLanguages.map(l => `- ${l.label}: ${BASE_URL}${l.code === SITE.defaultLanguage ? '/' : `/${l.code}/`}`).join('\n')}

## Optional
- [Suche für Agenten](${BASE_URL}/.well-known/search?q=sur-ron): Markdown-Suche über Produkte, Kategorien und Ratgeber (Parameter q)
- Markdown-Ansicht: jede Seite antwortet auf "Accept: text/markdown" mit einer Markdown-Fassung
- [API Catalog](${BASE_URL}/.well-known/api-catalog): Linkset RFC 9727
- [Agent Skills Index](${BASE_URL}/.well-known/agent-skills/index.json): Agent capabilities
- [MCP Server Card](${BASE_URL}/.well-known/mcp/server-card.json): Streamable HTTP MCP Endpoint
- [Auth Specification](${BASE_URL}/auth.md): Agent public access guidelines
`;

// 3. public/auth.md (MUST start with exact heading '# Auth.md')
const authMd = `# Auth.md

## Site: ${SITE.name} — High-Performance E-Motos & Conversion Kits

## Agent Registration
No authentication required. All resources are publicly accessible.

## Public Resources
| Resource | URL |
|---|---|
| Product Catalog | ${BASE_URL}/shop/ |
| Blog & Legal Guides | ${BASE_URL}/magazin/ |
| FAQ | ${BASE_URL}/faq/ |
| Wholesale Portal | ${BASE_URL}/wholesale/ |
| Products API | ${BASE_URL}/api/products/ |
| Categories API | ${BASE_URL}/api/categories/ |
| Search API | ${BASE_URL}/api/search/ |
| Search for agents (Markdown) | ${BASE_URL}/.well-known/search?q={query} |
| MCP Streamable Server | ${BASE_URL}/api/mcp/ |

## Authentication

\`\`\`json
{
  "agent_auth": {
    "register_uri": null,
    "identity_types_supported": ["none"],
    "credential_types_supported": ["none"],
    "notes": "No authentication required. All resources are public."
  }
}
\`\`\`

## Ordering
Human-in-the-loop required. Agents may browse catalog, calculate totals and prepare order drafts.
Orders are completed by a human via SEPA Vorkasse, WhatsApp Concierge, or secure order forms. No automated charge or card storage.
`;

// 4. public/.well-known/api-catalog
const apiCatalog = {
  linkset: [
    { anchor: `${BASE_URL}/`, "https://www.iana.org/assignments/link-relations/service-doc": [{ href: `${BASE_URL}/faq/` }], title: `${SITE.name} — ${SITE.tagline}` },
    { anchor: `${BASE_URL}/shop/`, type: "text/html", title: `${SITE.name} Product Catalog` },
    { anchor: `${BASE_URL}/wholesale/`, type: "text/html", title: `${SITE.name} B2B Wholesale Portal` },
    { anchor: `${BASE_URL}/api/products/`, type: "application/json", title: `${SITE.name} Products API` },
    { anchor: `${BASE_URL}/api/categories/`, type: "application/json", title: `${SITE.name} Categories API` },
    { anchor: `${BASE_URL}/api/search/`, type: "application/json", title: `${SITE.name} Search API` },
    { anchor: `${BASE_URL}/api/mcp/`, type: "application/json", "https://www.iana.org/assignments/link-relations/service-desc": [{ href: `${BASE_URL}/.well-known/mcp/server-card.json` }], title: `${SITE.name} MCP Server` }
  ]
};

// 5. public/.well-known/agent-skills/index.json + one SKILL.md per skill
const skillDocs = [
  {
    name: 'search-products',
    description: `Search the ${SITE.name} catalogue (e-motos, e-bikes, conversion kits, batteries, parts, protective gear) by keyword, category or maximum price.`,
    body: `Use this when someone wants to find a product sold by ${SITE.name}.

- Markdown: GET ${BASE_URL}/.well-known/search?q={query}
- JSON: GET ${BASE_URL}/api/search/?q={query}&category={category-slug}&max_price={number}
- MCP: tool "search_products" at ${BASE_URL}/api/mcp/

Category slugs: ${CATEGORIES.map((c) => c.slug).join(', ')}.
Prices are in ${SITE.currency} and include 19% German VAT. Shipping is added at checkout.`
  },
  {
    name: 'browse-catalog',
    description: `Browse the full ${SITE.name} catalogue by category, in ten languages.`,
    body: `Start at ${BASE_URL}/shop/ or read the machine-readable lists:

${CATEGORIES.map((c) => `- ${c.nameEn || c.name}: ${BASE_URL}/shop/${c.slug}/`).join('\n')}
- All categories as JSON: ${BASE_URL}/api/categories/
- All products as JSON: ${BASE_URL}/api/products/
- One product as JSON: ${BASE_URL}/api/products/{slug}/

Every page also answers "Accept: text/markdown" with a Markdown version.`
  },
  {
    name: 'order-draft',
    description: 'Prepare an order draft with totals and a WhatsApp link. A person checks and completes the order; nothing is charged.',
    body: `Call the MCP tool "create_order_draft" at ${BASE_URL}/api/mcp/ with items [{ "slug": "...", "quantity": 1 }] and optional notes.

The answer holds the line items, the total, the total with the ${SHOP.cryptoDiscount}% crypto discount and a WhatsApp link.
A person has to open the link and complete the order. The tool never places an order or takes a payment.
Payment methods: ${SHOP.paymentMethods.map((m) => m.name).join('; ')}.`
  },
  {
    name: 'wholesale-inquiry',
    description: `Find ${SITE.name} trade terms for workshops, dealers and race teams.`,
    body: `Trade terms and the application form are at ${BASE_URL}/wholesale/. A person has to fill in and send the form.`
  },
  {
    name: 'product-education',
    description: 'Read guides on pedelec and off-road rules, batteries, conversion kits and choosing an e-moto or e-bike.',
    body: `Guides are listed at ${BASE_URL}/magazin/.

Rules to keep in any answer:
- E-motos and kits above 250 W are for private land and race tracks only (off-road only). They are not permitted within the scope of the StVZO unless an L1e-B CoC is available.
- Pedelecs follow EN 15194:2017+A1:2024 (250 W, 25 km/h).
- Traction batteries above 100 Wh ship as dangerous goods under ADR class 9 (UN 3480 / UN 3481).`
  },
  {
    name: 'contact',
    description: `Reach the ${SITE.name} team with a technical, order or shipping question.`,
    body: `- Contact form: ${BASE_URL}/contact/
- WhatsApp: https://wa.me/${CONTACT.whatsappClean}
- Phone: ${CONTACT.phone}
- Hours: ${CONTACT.openingHours}
- Ships to: ${CONTACT.serving}`
  }
].map((d) => ({ ...d, md: `---\nname: ${d.name}\ndescription: ${JSON.stringify(d.description)}\n---\n\n# ${d.name}\n\n${d.body}\n` }));

const agentSkills = {
  $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
  skills: skillDocs.map((d) => ({
    name: d.name,
    type: "skill-md",
    description: d.description,
    url: `/.well-known/agent-skills/${d.name}/SKILL.md`,
    digest: `sha256:${crypto.createHash('sha256').update(d.md, 'utf8').digest('hex')}`
  }))
};

// 6. public/.well-known/mcp/server-card.json (Vercel variant - live MCP endpoint)
const mcpServerCard = {
  $schema: "https://modelcontextprotocol.io/schemas/server-card/v1.json",
  serverInfo: {
    name: SITE.name,
    version: "1.0.0",
    description: BRAND.description,
    homepage: BASE_URL,
    contact: { email: CONTACT.emailEncoded, whatsapp: CONTACT.whatsapp, url: `${BASE_URL}/contact/` }
  },
  transport: { type: "streamable-http", endpoint: `${BASE_URL}/api/mcp/` },
  capabilities: {
    tools: [
      { name: "search_products", description: "Search products by keyword, category, max_price", inputSchema: { type: "object", properties: { query: { type: "string" }, category: { type: "string" }, max_price: { type: "number" } } } },
      { name: "get_product", description: "Get full product details by slug", inputSchema: { type: "object", required: ["slug"], properties: { slug: { type: "string" } } } },
      { name: "list_categories", description: "List all product categories", inputSchema: { type: "object", properties: {} } },
      { name: "get_policies", description: "Get shipping, payment, returns policies and StVZO legal status", inputSchema: { type: "object", properties: {} } },
      { name: "create_order_draft", description: "Create prefilled order URL. Human completes — never captures payment.", inputSchema: { type: "object", properties: { items: { type: "array" }, notes: { type: "string" } } } }
    ],
    resources: [
      { name: "product-catalog", description: "Full product catalog", uri: `${BASE_URL}/shop/` },
      { name: "wholesale", description: "Wholesale pricing", uri: `${BASE_URL}/wholesale/` },
      { name: "blog", description: "Educational and StVZO legal content", uri: `${BASE_URL}/magazin/` }
    ],
    commerce: {
      ordering: "human-assisted-sepa-or-whatsapp",
      payment: ["sepa-vorkasse", "crypto-BTC", "crypto-USDT", "klarna-rechnung", "ideal", "blik"],
      currency: SITE.currency,
      minimumOrder: SHOP.minOrder,
      freeShipping: SHOP.freeShippingThreshold
    }
  },
  legal: {
    ageRestriction: "16+",
    productType: "E-Motos, E-Bike Conversion Kits & Pedelec Systems",
    compliance: "EN 15194, StVZO, ADR Klasse 9 Gefahrgut UN3480/3481, BattG, ElektroG"
  }
};

// 7. public/.well-known/oauth-protected-resource
const oauthProtectedResource = {
  resource: BASE_URL,
  resource_name: `${SITE.name} Public Catalog`,
  authorization_servers: [],
  scopes_supported: [],
  bearer_methods_supported: [],
  resource_documentation: `${BASE_URL}/auth.md`,
  resource_policy_uri: `${BASE_URL}/agb/`,
  tls_client_certificate_bound_access_tokens: false,
  note: `All resources on ${DOMAIN} are publicly accessible. No OAuth tokens required.`
};

// 8. public/.well-known/oauth-authorization-server
const oauthAuthServer = {
  issuer: BASE_URL,
  authorization_endpoint: null,
  token_endpoint: null,
  jwks_uri: null,
  grant_types_supported: [],
  response_types_supported: [],
  scopes_supported: [],
  note: `${SITE.name} has no protected APIs. All resources publicly accessible.`,
  public_resources: [
    `${BASE_URL}/shop/`,
    `${BASE_URL}/magazin/`,
    `${BASE_URL}/faq/`,
    `${BASE_URL}/wholesale/`,
    `${BASE_URL}/llms.txt`,
    `${BASE_URL}/.well-known/api-catalog`,
    `${BASE_URL}/.well-known/agent-skills/index.json`,
    `${BASE_URL}/.well-known/mcp/server-card.json`
  ],
  agent_auth: {
    register_uri: null,
    identity_types_supported: ["none"],
    credential_types_supported: ["none"],
    notes: "No registration required. All content publicly accessible to agents."
  }
};

// 9. public/.well-known/openid-configuration
const openidConfig = {
  issuer: BASE_URL,
  note: `${SITE.name} does not operate an OpenID Connect provider. All resources publicly accessible.`,
  public_site: true,
  authorization_endpoint: null,
  token_endpoint: null,
  userinfo_endpoint: null,
  jwks_uri: null,
  scopes_supported: [],
  response_types_supported: [],
  grant_types_supported: [],
  subject_types_supported: [],
  id_token_signing_alg_values_supported: []
};

// 10. public/.well-known/acp.json
const acpJson = {
  protocol: { name: "acp", version: "0.1.0" },
  name: SITE.name,
  description: BRAND.description,
  api_base_url: BASE_URL,
  homepage: BASE_URL,
  transports: ["https"],
  capabilities: {
    services: ["product-catalog", "wholesale", "magazin", "faq", "mcp-server"],
    ordering: "human-assisted",
    payment_methods: ["sepa-vorkasse", "crypto-BTC", "crypto-USDT", "klarna-rechnung", "ideal", "blik"],
    currency: SITE.currency,
    minimum_order: SHOP.minOrder,
    free_shipping_threshold: SHOP.freeShippingThreshold
  },
  contact: { whatsapp: `https://wa.me/${CONTACT.whatsappClean}`, email: CONTACT.emailEncoded },
  legal: {
    age_restriction: "16+",
    region: "Deutschland / EU / Schweiz / Vereinigtes Königreich",
    ships_to: "EU-27, CH, GB",
    product_type: "E-Motos & E-Bike Conversion Kits",
    compliance: "EN 15194, StVZO, ADR Klasse 9"
  }
};

// 11. public/.well-known/ucp (MUST contain "ucp": "1.0")
const ucpJson = {
  ucp: "1.0",
  protocol_version: "1.0",
  spec: "https://ucp.dev/specification/overview/",
  schema: "https://ucp.dev/schema/v1.json",
  site: BASE_URL,
  name: SITE.name,
  description: BRAND.description,
  services: [
    { id: "product-catalog", type: "catalog", url: `${BASE_URL}/shop/`, description: "Full product catalog" },
    { id: "mcp-server", type: "mcp", url: `${BASE_URL}/api/mcp/`, description: "MCP Streamable HTTP server" },
    { id: "order", type: "commerce", url: `https://wa.me/${CONTACT.whatsappClean}`, description: "Place orders via SEPA Vorkasse or WhatsApp Concierge" },
    { id: "wholesale", type: "b2b", url: `${BASE_URL}/wholesale/`, description: "Wholesale pricing and bulk ordering for shops" }
  ],
  capabilities: ["browse", "search", "inquiry", "wholesale", "content", "mcp"],
  endpoints: {
    mcp: `${BASE_URL}/api/mcp/`,
    catalog: `${BASE_URL}/shop/`,
    contact: `${BASE_URL}/contact/`,
    agent_skills: `${BASE_URL}/.well-known/agent-skills/index.json`,
    mcp_server_card: `${BASE_URL}/.well-known/mcp/server-card.json`,
    api_catalog: `${BASE_URL}/.well-known/api-catalog`,
    llms_txt: `${BASE_URL}/llms.txt`
  },
  currency: SITE.currency,
  minimum_order: SHOP.minOrder,
  payment_methods: ["sepa-vorkasse", "crypto-BTC", "crypto-USDT", "klarna-rechnung", "ideal", "blik"],
  legal: {
    age_restriction: "16+",
    product_type: "E-Motos, Conversion Kits, Traction Batteries",
    compliance: "EN 15194, StVZO, ADR Klasse 9"
  }
};

// 12. public/js/webmcp.js
const webmcpJs = `(function () {
  if (typeof window === 'undefined') return;
  var text = { type: 'string' };
  var go = function (path) { window.location.href = path; return { url: new URL(path, window.location.href).href }; };
  var tools = [
    { name: 'search_products', description: 'Search ${SITE.name} products and guides by keyword, category slug or maximum price (EUR)', inputSchema: { type: 'object', properties: { query: text, category: text, max_price: { type: 'number' } } }, annotations: { readOnlyHint: true }, execute: async function (a) { a = a || {}; var p = new URLSearchParams(); if (a.query) p.set('q', a.query); if (a.category) p.set('category', a.category); if (a.max_price) p.set('max_price', a.max_price); var r = await fetch('/api/search/?' + p); return r.json(); } },
    { name: 'browse_products', description: 'Open the catalogue, or one category of it', inputSchema: { type: 'object', properties: { category: text } }, execute: async function (a) { return go(a && a.category ? '/shop/' + encodeURIComponent(a.category) + '/' : '/shop/'); } },
    { name: 'order_via_whatsapp', description: 'Open a WhatsApp chat with an order question. A person writes and sends the message.', inputSchema: { type: 'object', properties: { message: text } }, execute: async function (a) { var url = 'https://wa.me/${CONTACT.whatsappClean}' + (a && a.message ? '?text=' + encodeURIComponent(a.message) : ''); window.open(url, '_blank', 'noopener'); return { url: url }; } },
    { name: 'get_wholesale_info', description: 'Open the page with trade terms for workshops and dealers', inputSchema: { type: 'object', properties: {} }, execute: async function () { return go('/wholesale/'); } },
    { name: 'contact', description: 'Open the contact page of ${SITE.name}', inputSchema: { type: 'object', properties: {} }, execute: async function () { return go('/contact/'); } }
  ];
  var each = function (fn) { tools.forEach(function (t) { try { var r = fn(t); if (r && r.catch) r.catch(function () {}); } catch (e) {} }); };
  if (window.toolManager && window.toolManager.registerTool) {
    each(function (t) { return window.toolManager.registerTool({ name: t.name, annotations: t.annotations, naturalLanguageProperties: { description: t.description, inputSchema: t.inputSchema, outputSchema: { type: 'object' } }, execute: t.execute }); });
    return;
  }
  var ctx = document.modelContext || navigator.modelContext;
  if (!ctx) return;
  if (ctx.registerTool) each(function (t) { return ctx.registerTool(t); });
  else if (ctx.provideContext) ctx.provideContext({ tools: tools });
})();
`;

// 12b. public/.well-known/ai-catalog.json (Agentic Resource Discovery)
const aiCatalog = {
  specVersion: "1.0",
  host: { displayName: SITE.name, identifier: `did:web:${DOMAIN}` },
  entries: [
    { identifier: `urn:air:${DOMAIN}:catalog:mcp`, displayName: `${SITE.name} catalogue (MCP)`, type: "application/mcp-server-card+json", url: `${BASE_URL}/.well-known/mcp/server-card.json`, representativeQueries: ["Which batteries fit the Sur-Ron Light Bee X?", "Find an off-road electric motorbike under 5000 euros", "What are the shipping and payment terms?"] },
    { identifier: `urn:air:${DOMAIN}:skills`, displayName: `${SITE.name} agent skills`, type: "application/json", url: `${BASE_URL}/.well-known/agent-skills/index.json`, representativeQueries: ["How can an agent search this shop?", "How does an order draft work?"] },
    { identifier: `urn:air:${DOMAIN}:apis`, displayName: `${SITE.name} read-only product APIs`, type: "application/linkset+json", url: `${BASE_URL}/.well-known/api-catalog`, representativeQueries: ["List all products with prices as JSON", "List the product categories"] }
  ]
};

// 12c. public/.well-known/poppy.json (Personal Agent Protocol 1.0, no sign-in)
const poppyJson = {
  protocol_version: "1.0",
  organization: { name: SITE.name, domain: DOMAIN, logo_uri: `${BASE_URL}/favicon.png` },
  web: {},
  apis: [
    { type: "mcp", url: `${BASE_URL}/api/mcp/`, description: "Search the catalogue, read product data and shop policies, and prepare an order draft that a person completes. No sign-in, no payment." }
  ]
};

// 12d. public/.well-known/security.txt (RFC 9116); the date moves forward with every build
const expires = new Date(); expires.setUTCMonth(expires.getUTCMonth() + 11, 1); expires.setUTCHours(0, 0, 0, 0);
const securityTxt = `Contact: ${BASE_URL}/contact/
Expires: ${expires.toISOString().replace('.000Z', 'Z')}
Preferred-Languages: de, en
Canonical: ${BASE_URL}/.well-known/security.txt
`;

// 12e. src/config/site-client.ts: the part of site.js the browser needs. Guide texts, product
// descriptions and specs stay on the server; pages send the few entries they show (src/lib/client-messages.ts).
// How an item travels: decides the delivery rate (src/lib/shipping.ts)
const shipClass = (p) => p.category === 'e-bikes-pedelecs' ? 'ebike' : p.category === 'komplette-e-motos' ? 'moto' : /UN\s?3480|UN\s?3481/.test(p.legalNotice) ? 'hazmat' : 'parcel';
const clientProducts = PRODUCTS.map((p) => ({ ship: shipClass(p), slug: p.slug, name: p.name, price: p.price, category: p.category, categoryName: p.categoryName, badge: p.badge, featured: p.featured, isStVZO: p.isStVZO, images: p.images.slice(0, 1) }));
const clientPosts = POSTS.map((p) => ({ slug: p.slug, title: p.title, date: p.date, updated: p.updated, image: p.image, author: p.author, related: p.related }));
const lines = (list) => `[\n${list.map((x) => `  ${JSON.stringify(x)},`).join('\n')}\n]`;
const siteClientTs = `// GENERATED from src/config/site.js by scripts/gen-agent-files.mjs (npm run gen). Do not edit.
// Browser-safe subset: import this file (not ./site) in client components.
import type { Category, Post, Product } from './site';

export type ClientProduct = Pick<Product, 'slug' | 'name' | 'price' | 'category' | 'categoryName' | 'badge' | 'featured' | 'isStVZO' | 'images'> & { ship: 'parcel' | 'hazmat' | 'ebike' | 'moto' };
export type ClientPost = Pick<Post, 'slug' | 'title' | 'date' | 'updated' | 'image' | 'author' | 'related'>;

export const SITE: (typeof import('./site'))['SITE'] = ${JSON.stringify(SITE)};
export const CONTACT: (typeof import('./site'))['CONTACT'] = ${JSON.stringify(CONTACT)};
export const SHOP: (typeof import('./site'))['SHOP'] = ${JSON.stringify(SHOP)};
export const BRAND: (typeof import('./site'))['BRAND'] = ${JSON.stringify(BRAND)};
export const CATEGORIES: Category[] = ${lines(CATEGORIES)};
export const PRODUCTS: ClientProduct[] = ${lines(clientProducts)};
export const POSTS: ClientPost[] = ${lines(clientPosts)};
`;

// 12f. src/config/lastmod.json: date of the last real content change per page (sitemap, og:updated_time).
// A date moves only when the texts or data of that page change.
const LOCALES = ['de', 'de-CH', 'en', 'fr', 'it', 'es', 'pt', 'nl', 'pl', 'cs'];
const dicts = LOCALES.map((l) => JSON.parse(fs.readFileSync(path.join(rootDir, 'src', 'messages', `${l}.json`), 'utf8')));
const PAGE_CONTENT = {
  '/': ['hero', 'trust', 'bento', 'categoriesSection', 'bestsellersSection', 'aboutSection', 'legalSection', 'faqItems', 'seoBlock'],
  '/shop': ['shopPage'], '/about': ['aboutPage'], '/contact': ['contactPage'], '/faq': ['faqPage', 'faqItems'], '/magazin': ['magazine'], '/wholesale': ['b2b'],
  '/agb': ['legalContent'], '/datenschutz': ['legalContent'], '/impressum': ['legalContent'], '/widerruf': ['legalContent'], '/batteriehinweise': ['legalContent'],
  '/compare': ['comparePage', 'compareMatrix'], '/subsidies': ['subsidiesPage'], '/search': ['searchPage'], '/tracking': ['trackingPage'],
};
const content = {};
for (const [key, sections] of Object.entries(PAGE_CONTENT)) {
  content[key] = [dicts.map((d) => [d.metaPages[key.slice(1)], sections.map((s) => d[s])])];
  if (sections[0] === 'legalContent') content[key].push(fs.readFileSync(path.join(rootDir, 'app', '[locale]', key.slice(1), 'page.tsx'), 'utf8').replace(/\r\n/g, '\n').split('setRequestLocale(locale);')[1]);
}
content['/'].push(SEO.home, FAQ);
content['/shop'].push(PRODUCTS.map((p) => [p.slug, p.price]));
content['/magazin'].push(POSTS.map((p) => [p.slug, p.updated]));
for (const c of CATEGORIES) content[`category:${c.slug}`] = [c, SEO.categories[c.slug], dicts.map((d) => d.categories.find((x) => x.slug === c.slug)), PRODUCTS.filter((p) => p.category === c.slug).map((p) => [p.slug, p.price])];
for (const p of PRODUCTS) content[`product:${p.slug}`] = [p, dicts.map((d) => d.products.find((x) => x.slug === p.slug))];
const lastmodPath = path.join(rootDir, 'src', 'config', 'lastmod.json');
const before = fs.existsSync(lastmodPath) ? JSON.parse(fs.readFileSync(lastmodPath, 'utf8')) : {};
const today = new Date().toISOString().slice(0, 10);
const lastmod = Object.fromEntries(Object.entries(content).map(([key, value]) => {
  const h = crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex').slice(0, 12);
  return [key, before[key]?.h === h ? before[key] : { h, d: today }];
}));

// 13. vercel.json
const vercelJson = {
  $schema: "https://openapi.vercel.sh/vercel.json",
  trailingSlash: true,
  redirects: [
    {
      source: "/:path*",
      has: [{ type: "host", value: `www.${DOMAIN}` }],
      destination: `https://${DOMAIN}/:path*`,
      permanent: true
    },
    {
      source: "/:prefix*/shop/e-bike-umbausaetze/250w-street-legal-pedelec-umbaussatz-stvzo/",
      destination: "/:prefix*/shop/e-bike-umbausaetze/250w-pedelec-umbausatz-en-15194/",
      permanent: true
    },
    {
      source: "/:prefix*/magazin/stvzo-recht-e-moto-pedelec-deutschland-2026/",
      destination: "/:prefix*/magazin/talaria-strassenzulassung/",
      permanent: true
    },
    {
      source: "/:prefix*/magazin/adr-klasse-9-gefahrgutversand-lithium-batterien/",
      destination: "/:prefix*/magazin/lithium-akku-kaufen/",
      permanent: true
    },
    {
      source: "/:prefix*/magazin/vergleich-pedelec-s-pedelec-e-moto-offroad/",
      destination: "/:prefix*/magazin/pedelec-s-kaufen-s-pedelec-45-kmh/",
      permanent: true
    }
  ],
  headers: [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "geolocation=(), microphone=(), camera=()" },
        { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https:; font-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self';" },
        { key: "X-Robots-Tag", value: "Bingbot: ai-training:disallow" },
        { key: "Link", value: `</.well-known/api-catalog>; rel="api-catalog", </.well-known/agent-skills/index.json>; rel="describedby", </.well-known/ard.json>; rel="ard", </.well-known/ai-catalog.json>; rel="ai-catalog", </llms.txt>; rel="describedby", </.well-known/mcp/server-card.json>; rel="service-desc", </auth.md>; rel="auth", </.well-known/openid-configuration>; rel="openid-configuration"` }
      ]
    },
    { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    { source: "/.well-known/api-catalog", headers: [{ key: "Content-Type", value: "application/linkset+json" }, { key: "Access-Control-Allow-Origin", value: "*" }] },
    { source: "/.well-known/agent-skills/index.json", headers: [{ key: "Content-Type", value: "application/json" }, { key: "Access-Control-Allow-Origin", value: "*" }] },
    { source: "/.well-known/mcp/server-card.json", headers: [{ key: "Content-Type", value: "application/json" }, { key: "Access-Control-Allow-Origin", value: "*" }] },
    { source: "/.well-known/oauth-protected-resource", headers: [{ key: "Content-Type", value: "application/json" }, { key: "Access-Control-Allow-Origin", value: "*" }] },
    { source: "/.well-known/oauth-authorization-server", headers: [{ key: "Content-Type", value: "application/json" }, { key: "Access-Control-Allow-Origin", value: "*" }] },
    { source: "/.well-known/openid-configuration", headers: [{ key: "Content-Type", value: "application/json" }, { key: "Access-Control-Allow-Origin", value: "*" }] },
    { source: "/.well-known/acp.json", headers: [{ key: "Content-Type", value: "application/json" }, { key: "Access-Control-Allow-Origin", value: "*" }] },
    { source: "/.well-known/ucp", headers: [{ key: "Content-Type", value: "application/json" }, { key: "Access-Control-Allow-Origin", value: "*" }] },
    { source: "/.well-known/ai-catalog.json", headers: [{ key: "Content-Type", value: "application/ai-catalog+json" }, { key: "Access-Control-Allow-Origin", value: "*" }] },
    { source: "/.well-known/ard.json", headers: [{ key: "Content-Type", value: "application/json" }, { key: "Access-Control-Allow-Origin", value: "*" }] },
    { source: "/.well-known/poppy.json", headers: [{ key: "Content-Type", value: "application/json" }, { key: "Access-Control-Allow-Origin", value: "*" }] },
    { source: "/.well-known/security.txt", headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }] },
    { source: "/auth.md", headers: [{ key: "Content-Type", value: "text/markdown; charset=utf-8" }, { key: "Access-Control-Allow-Origin", value: "*" }] },
    { source: "/llms.txt", headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }, { key: "Access-Control-Allow-Origin", value: "*" }] },
    { source: "/:path*.md", headers: [{ key: "Content-Type", value: "text/markdown; charset=utf-8" }] },
    { source: "/api/:path*", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }, { key: "Access-Control-Allow-Methods", value: "GET, POST, OPTIONS" }, { key: "Access-Control-Allow-Headers", value: "Content-Type, Accept, Authorization, Mcp-Session-Id, MCP-Protocol-Version, Last-Event-ID" }] }
  ]
};

// Write files
const publicDir = path.join(rootDir, 'public');
const wellKnownDir = path.join(publicDir, '.well-known');
const jsDir = path.join(publicDir, 'js');
// Files whose address has no extension: app/.well-known/[file]/route.ts serves them with the right media type
const agentDir = path.join(rootDir, 'src', 'generated', 'well-known');

ensureDir(publicDir);
ensureDir(wellKnownDir);
ensureDir(path.join(wellKnownDir, 'agent-skills'));
ensureDir(path.join(wellKnownDir, 'mcp'));
ensureDir(jsDir);
ensureDir(agentDir);

fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf8');
fs.writeFileSync(path.join(publicDir, 'auth.md'), authMd, 'utf8');
fs.writeFileSync(path.join(agentDir, 'api-catalog.json'), JSON.stringify(apiCatalog, null, 2), 'utf8');
fs.writeFileSync(path.join(wellKnownDir, 'agent-skills', 'index.json'), JSON.stringify(agentSkills, null, 2), 'utf8');
fs.writeFileSync(path.join(wellKnownDir, 'mcp', 'server-card.json'), JSON.stringify(mcpServerCard, null, 2), 'utf8');
fs.writeFileSync(path.join(agentDir, 'oauth-protected-resource.json'), JSON.stringify(oauthProtectedResource, null, 2), 'utf8');
fs.writeFileSync(path.join(agentDir, 'oauth-authorization-server.json'), JSON.stringify(oauthAuthServer, null, 2), 'utf8');
fs.writeFileSync(path.join(agentDir, 'openid-configuration.json'), JSON.stringify(openidConfig, null, 2), 'utf8');
fs.writeFileSync(path.join(wellKnownDir, 'acp.json'), JSON.stringify(acpJson, null, 2), 'utf8');
fs.writeFileSync(path.join(agentDir, 'ucp.json'), JSON.stringify(ucpJson, null, 2), 'utf8');
fs.writeFileSync(path.join(wellKnownDir, 'ai-catalog.json'), JSON.stringify(aiCatalog, null, 2), 'utf8');
fs.writeFileSync(path.join(wellKnownDir, 'ard.json'), JSON.stringify(aiCatalog, null, 2), 'utf8'); // current ARD location; ai-catalog.json stays for older clients
fs.writeFileSync(path.join(wellKnownDir, 'poppy.json'), JSON.stringify(poppyJson, null, 2), 'utf8');
fs.writeFileSync(path.join(wellKnownDir, 'security.txt'), securityTxt, 'utf8');
for (const d of skillDocs) {
  ensureDir(path.join(wellKnownDir, 'agent-skills', d.name));
  fs.writeFileSync(path.join(wellKnownDir, 'agent-skills', d.name, 'SKILL.md'), d.md, 'utf8');
}
fs.writeFileSync(path.join(jsDir, 'webmcp.js'), webmcpJs, 'utf8');
fs.writeFileSync(path.join(publicDir, `${SITE.indexNowKey}.txt`), SITE.indexNowKey, 'utf8');
fs.writeFileSync(path.join(rootDir, 'src', 'config', 'site-client.ts'), siteClientTs, 'utf8');
fs.writeFileSync(lastmodPath, `{\n${Object.entries(lastmod).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`, 'utf8');
fs.writeFileSync(path.join(rootDir, 'vercel.json'), JSON.stringify(vercelJson, null, 2), 'utf8');

console.log('[gen-agent-files] All agent files and vercel.json generated successfully!');
