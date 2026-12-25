// src/lib/htmlToMarkdown.ts - turns the <main> part of our own prerendered pages into Markdown.
const SKIP = new Set(['script', 'style', 'svg', 'noscript', 'select', 'template', 'video']);
const VOID = new Set(['img', 'br', 'hr', 'input', 'link', 'meta', 'source', 'path', 'circle', 'line', 'rect', 'polyline', 'polygon']);
const BLOCK = new Set(['p', 'div', 'section', 'article', 'ul', 'ol', 'table', 'header', 'footer', 'nav', 'figure', 'blockquote', 'form', 'aside', 'dl', 'dd', 'dt']);
const ENT: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', copy: '©', euro: '€' };

export function decodeEntities(s: string): string {
  return s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e: string) =>
    e[0] === '#' ? String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : ENT[e.toLowerCase()] ?? m);
}

const attr = (attrs: string, name: string) => new RegExp(`\\b${name}="([^"]*)"`).exec(attrs)?.[1];

export function htmlToMarkdown(html: string, base: string): string {
  const main = /<main[^>]*>([\s\S]*)<\/main>/.exec(html)?.[1] ?? '';
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>|([^<]+)/g;
  const buffers: string[][] = [[]];
  const links: string[] = [];
  let skip: { tag: string; depth: number } | null = null;
  let row = 0;
  let inHeading = false;
  const push = (s: string) => buffers[buffers.length - 1].push(s);
  const flat = () => links.length > 0 || inHeading;
  for (let m = re.exec(main); m; m = re.exec(main)) {
    const [, close, rawTag, attrs = '', text] = m;
    if (text !== undefined) { if (!skip) push(decodeEntities(text).replace(/\s+/g, ' ')); continue; }
    if (!rawTag) continue;
    const tag = rawTag.toLowerCase();
    if (skip) {
      if (tag === skip.tag && !VOID.has(tag)) skip.depth += close ? -1 : 1;
      if (!skip.depth) skip = null;
      continue;
    }
    if (!close && !attrs.endsWith('/') && (SKIP.has(tag) || (tag === 'button' && !attrs.includes('aria-expanded') && !inHeading))) { skip = { tag, depth: 1 }; continue; }
    if (/^h[1-6]$/.test(tag)) {
      if (links.length) push(' ');
      else { inHeading = !close; push(close ? '\n\n' : `\n\n${'#'.repeat(Number(tag[1]))} `); }
    } else if (tag === 'a') {
      if (!close) { links.push(attr(attrs, 'href') || ''); buffers.push([]); }
      else if (links.length) {
        const label = (buffers.pop() || []).join('').replace(/\s+/g, ' ').trim();
        const href = decodeEntities(links.pop() || '');
        push(label ? (href && !href.startsWith('#') ? `[${label}](${href.startsWith('/') ? base + href : href}) ` : label) : '');
      }
    } else if (tag === 'li') push(flat() ? ' ' : close ? '\n' : '\n- ');
    else if (tag === 'strong' || tag === 'b') push('**');
    else if (tag === 'tr') {
      if (!close) push('\n| ');
      else { row += 1; if (row === 1) push(`\n|${' --- |'.repeat(Math.max(1, (buffers[buffers.length - 1].join('').split('\n').pop() || '').split(' | ').length - 1))}`); }
    } else if (tag === 'td' || tag === 'th') { if (close) push(' | '); }
    else if (tag === 'br') push(flat() ? ' ' : '\n');
    else if (tag === 'table') { row = 0; push('\n\n'); }
    else if (BLOCK.has(tag)) push(flat() || row > 0 ? ' ' : '\n\n');
    else push(' ');
    if (tag === 'table' && close) row = 0;
  }
  return buffers.flat().join('')
    .replace(/\*\*\s*\*\*/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n- *\n+(?=\S)/g, '\n- ')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/ ([.,;:!?])(?=\s|$)/g, '$1')
    .trim();
}
