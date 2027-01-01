import { NextRequest, NextResponse } from 'next/server';
import { PRODUCTS, CATEGORIES, SHOP, SITE, BRAND, CONTACT } from '@/src/config/site';
import { search } from '@/src/lib/search';
import { plainDescription } from '@/src/lib/product-text';

// MCP server (Streamable HTTP, stateless, JSON answers). Read-only tools plus an order draft that a person completes.
const VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const LANGS = 'de, en, fr, it, es, pt, nl, pl, cs, de-CH';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version',
};

const readOnly = { readOnlyHint: true, openWorldHint: false };
const TOOLS = [
  {
    name: 'search_products',
    description: `Search products by keyword, category or maximum price. Answers in the language of the query, or in "lang" (${LANGS}).`,
    inputSchema: { type: 'object', properties: { query: { type: 'string' }, category: { type: 'string', enum: CATEGORIES.map((c) => c.slug) }, max_price: { type: 'number' }, lang: { type: 'string' }, limit: { type: 'integer', minimum: 1, maximum: 100, default: 20 } } },
    annotations: readOnly,
  },
  {
    name: 'get_product',
    description: 'Get full product details by slug',
    inputSchema: { type: 'object', required: ['slug'], properties: { slug: { type: 'string' } } },
    annotations: readOnly,
  },
  { name: 'list_categories', description: 'List all product categories', inputSchema: { type: 'object', properties: {} }, annotations: readOnly },
  { name: 'get_policies', description: 'Get shipping, payment, returns policies and StVZO legal status', inputSchema: { type: 'object', properties: {} }, annotations: readOnly },
  {
    name: 'create_order_draft',
    description: 'Create prefilled order URL. Human completes — never captures payment.',
    inputSchema: {
      type: 'object',
      required: ['items'],
      properties: {
        items: { type: 'array', minItems: 1, items: { type: 'object', required: ['slug'], properties: { slug: { type: 'string' }, quantity: { type: 'integer', minimum: 1, maximum: 99, default: 1 } } } },
        notes: { type: 'string' },
      },
    },
    annotations: readOnly,
  },
];

const productUrl = (p: { category: string; slug: string }) => `https://${SITE.domain}/shop/${p.category}/${p.slug}/`;
const text = (data: unknown, isError = false) => ({ content: [{ type: 'text', text: typeof data === 'string' ? data : JSON.stringify(data) }], ...(isError ? { isError: true } : {}) });

function callTool(name: string, args: any) {
  if (name === 'search_products') {
    const r = search({ q: String(args.query || ''), category: args.category || null, maxPrice: Number(args.max_price) || null, lang: args.lang, limit: 200 });
    return text(r.hits.filter((h) => h.type === 'product').slice(0, Math.min(Number(args.limit) || 20, 100)).map((h) => ({
      slug: h.slug, name: h.name, price: h.price, currency: SITE.currency, category: h.category, isStVZO: h.isStVZO, legalNotice: h.legalNotice, url: h.url,
    })));
  }
  if (name === 'get_product') {
    const product = PRODUCTS.find((p) => p.slug === args.slug);
    return product ? text({ ...product, description: plainDescription(product.description), currency: SITE.currency, url: productUrl(product) }) : text(`No product with the slug "${String(args.slug).slice(0, 100)}". Use search_products to find slugs.`, true);
  }
  if (name === 'list_categories') {
    return text(CATEGORIES.map((c) => ({ slug: c.slug, name: c.name, description: c.description, legalStatus: c.legalStatus, productCount: PRODUCTS.filter((p) => p.category === c.slug).length, url: `https://${SITE.domain}/shop/${c.slug}/` })));
  }
  if (name === 'get_policies') {
    return text({
      currency: SITE.currency,
      minimumOrder: SHOP.minOrder,
      freeShippingThreshold: SHOP.freeShippingThreshold,
      domesticShipping: SHOP.shippingFee,
      euShipping: SHOP.shippingFeeEU,
      shipsTo: 'EU-27, Switzerland, United Kingdom',
      withdrawal: `14 days, see https://${SITE.domain}/widerruf/`,
      cryptoDiscount: `${SHOP.cryptoDiscount}% for BTC and USDT`,
      paymentMethods: SHOP.paymentMethods.map((m) => m.name),
      dangerousGoodsADR: SHOP.dangerousGoodsNotice,
      compliance: { legalNotice: 'Reine Offroad-Sportgeräte sind nicht im Geltungsbereich der StVZO zugelassen. 250W Pedelec-Kits entsprechen EN 15194:2017+A1:2024.' },
    });
  }
  if (name === 'create_order_draft') {
    const items: { slug?: string; quantity?: number }[] = Array.isArray(args.items) ? args.items.slice(0, 50) : [];
    const lines: string[] = [];
    const unknown: string[] = [];
    let total = 0;
    for (const item of items) {
      const p = PRODUCTS.find((x) => x.slug === item?.slug);
      if (!p) { unknown.push(String(item?.slug).slice(0, 100)); continue; }
      const qty = Math.min(Math.max(1, Math.floor(Number(item.quantity)) || 1), 99);
      total += p.price * qty;
      lines.push(`${qty}x ${p.name} (€${(p.price * qty).toFixed(2)})`);
    }
    if (!lines.length) return text(`No known product in "items"${unknown.length ? `: ${unknown.join(', ')}` : ''}. Use search_products to find slugs.`, true);
    const discount = total * (SHOP.cryptoDiscount / 100);
    const summary = `Bestellentwurf ${SITE.name}:\n${lines.join('\n')}\nGesamt: €${total.toFixed(2)} (Krypto-Preis mit 5% Rabatt: €${(total - discount).toFixed(2)})\nHinweis: ${String(args.notes || '').slice(0, 500)}`;
    return text({
      summary,
      subtotal: Number(total.toFixed(2)),
      cryptoDiscount5Percent: Number(discount.toFixed(2)),
      cryptoTotal: Number((total - discount).toFixed(2)),
      currency: SITE.currency,
      ...(unknown.length ? { unknownItems: unknown } : {}),
      whatsappOrderUrl: `https://wa.me/${CONTACT.whatsappClean}?text=${encodeURIComponent(summary)}`,
      humanCompletionRequired: true,
      paymentNote: 'Payment is completed via SEPA transfer, SEPA Instant, credit card (secure payment link) or crypto. No card auto-charge.',
    });
  }
  return null;
}

/** One JSON-RPC message in, one answer out (null for notifications, which get no answer). */
function handle(msg: any) {
  if (!msg || typeof msg !== 'object' || typeof msg.method !== 'string') return { jsonrpc: '2.0', id: msg?.id ?? null, error: { code: -32600, message: 'Invalid request' } };
  const { id, method, params = {} } = msg;
  if (id === undefined || id === null) return null;
  const ok = (result: unknown) => ({ jsonrpc: '2.0', id, result });
  if (method === 'initialize') {
    return ok({
      protocolVersion: VERSIONS.includes(params?.protocolVersion) ? params.protocolVersion : VERSIONS[0],
      capabilities: { tools: { listChanged: false } },
      serverInfo: { name: SITE.name, version: '1.1.0', description: BRAND.description },
      instructions: 'Search the catalogue, read product details and policies, and prepare an order draft that a person completes. Always pass on the legal notice of a product.',
    });
  }
  if (method === 'ping') return ok({});
  if (method === 'tools/list') return ok({ tools: TOOLS });
  if (method === 'tools/call') {
    const result = callTool(String(params?.name), params?.arguments || {});
    return result ? ok(result) : { jsonrpc: '2.0', id, error: { code: -32602, message: `Unknown tool: ${String(params?.name).slice(0, 100)}` } };
  }
  return { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method.slice(0, 100)}` } };
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

export async function GET(req: NextRequest) {
  // MCP clients ask for an event stream with GET; this server has none to offer.
  if ((req.headers.get('accept') || '').includes('text/event-stream')) return new NextResponse(null, { status: 405, headers: { ...corsHeaders, Allow: 'POST, OPTIONS' } });
  return NextResponse.json({
    status: 'online',
    protocol: 'mcp-streamable-http',
    protocolVersions: VERSIONS,
    server: SITE.name,
    endpoint: `https://${SITE.domain}/api/mcp/`,
    tools: TOOLS.map((t) => t.name),
  }, { headers: corsHeaders });
}

export async function POST(req: NextRequest) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, { status: 400, headers: corsHeaders });
  }
  const answers = (Array.isArray(body) ? body.slice(0, 20) : [body]).map(handle).filter(Boolean);
  if (!answers.length) return new NextResponse(null, { status: 202, headers: corsHeaders });
  return NextResponse.json(Array.isArray(body) ? answers : answers[0], { headers: corsHeaders });
}
