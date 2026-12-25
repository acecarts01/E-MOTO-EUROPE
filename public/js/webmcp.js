(function () {
  if (typeof window === 'undefined') return;
  var text = { type: 'string' };
  var go = function (path) { window.location.href = path; return { url: new URL(path, window.location.href).href }; };
  var tools = [
    { name: 'search_products', description: 'Search E-MOTO EUROPE products and guides by keyword, category slug or maximum price (EUR)', inputSchema: { type: 'object', properties: { query: text, category: text, max_price: { type: 'number' } } }, annotations: { readOnlyHint: true }, execute: async function (a) { a = a || {}; var p = new URLSearchParams(); if (a.query) p.set('q', a.query); if (a.category) p.set('category', a.category); if (a.max_price) p.set('max_price', a.max_price); var r = await fetch('/api/search/?' + p); return r.json(); } },
    { name: 'browse_products', description: 'Open the catalogue, or one category of it', inputSchema: { type: 'object', properties: { category: text } }, execute: async function (a) { return go(a && a.category ? '/shop/' + encodeURIComponent(a.category) + '/' : '/shop/'); } },
    { name: 'order_via_whatsapp', description: 'Open a WhatsApp chat with an order question. A person writes and sends the message.', inputSchema: { type: 'object', properties: { message: text } }, execute: async function (a) { var url = 'https://wa.me/4917689234510' + (a && a.message ? '?text=' + encodeURIComponent(a.message) : ''); window.open(url, '_blank', 'noopener'); return { url: url }; } },
    { name: 'get_wholesale_info', description: 'Open the page with trade terms for workshops and dealers', inputSchema: { type: 'object', properties: {} }, execute: async function () { return go('/wholesale/'); } },
    { name: 'contact', description: 'Open the contact page of E-MOTO EUROPE', inputSchema: { type: 'object', properties: {} }, execute: async function () { return go('/contact/'); } }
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
