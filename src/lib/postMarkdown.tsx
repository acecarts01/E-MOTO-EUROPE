import React from 'react';
import { Link, routing } from '@/src/i18n/routing';
import { SmartImage } from '@/src/components/SmartImage';

/**
 * Tiny, dependency-free markdown renderer for magazine posts.
 * Supported: ## / ### headings (optional {#id}), paragraphs, **bold**, [text](url), "- " and "1. " lists,
 * "> " callouts, pipe tables, ![alt](src "caption") images.
 * Internal links start with "/" and are rendered with the locale-aware <Link>.
 */

export interface Heading {
  level: 2 | 3;
  text: string;
  id: string;
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70);
}

const HEADING_RE = /^(#{2,3})\s+(.*?)(?:\s+\{#([a-z0-9-]+)\})?\s*$/;

export function stripInline(s: string): string {
  return s
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractHeadings(md: string): Heading[] {
  const out: Heading[] = [];
  for (const line of md.split('\n')) {
    const m = line.match(HEADING_RE);
    if (!m) continue;
    const text = stripInline(m[2]);
    out.push({ level: m[1].length as 2 | 3, text, id: m[3] || slugify(text) });
  }
  return out;
}

/** Questions/answers from the section headed with {#faq}; every "### question" inside is one entry. */
export function extractFaq(md: string): { q: string; a: string }[] {
  const lines = md.split('\n');
  const start = lines.findIndex((l) => /^##\s.*\{#faq\}\s*$/.test(l));
  if (start < 0) return [];
  const out: { q: string; a: string }[] = [];
  let q: string | null = null;
  let buf: string[] = [];
  const flush = () => {
    if (q && buf.join(' ').trim()) out.push({ q, a: stripInline(buf.join(' ')) });
    q = null;
    buf = [];
  };
  for (let i = start + 1; i < lines.length; i++) {
    const l = lines[i];
    if (/^##\s/.test(l)) break;
    const m = l.match(/^###\s+(.*?)\s*$/);
    if (m) {
      flush();
      q = stripInline(m[1]);
    } else if (q) {
      buf.push(l);
    }
  }
  flush();
  return out;
}

export function countWords(md: string): number {
  return stripInline(md.replace(/^#{2,3}\s+/gm, '').replace(/\|/g, ' ')).split(/\s+/).filter(Boolean).length;
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const key = `${keyPrefix}-${i++}`;
    if (m[1] !== undefined) {
      nodes.push(
        <strong key={key} className="text-white font-semibold">
          {m[1]}
        </strong>
      );
    } else {
      const href = m[3];
      const label = m[2];
      if (href.startsWith('/')) {
        // Pages with a translated address are looked up without the trailing slash
        const bare = href.length > 1 ? href.replace(/\/$/, '') : href;
        nodes.push(
          <Link key={key} href={(bare in routing.pathnames ? bare : href) as any} className="text-[#7FA8FF] underline underline-offset-2 hover:text-white">
            {label}
          </Link>
        );
      } else {
        nodes.push(
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#7FA8FF] underline underline-offset-2 hover:text-white"
          >
            {label}
          </a>
        );
      }
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export function PostContent({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let k = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }

    const h = line.match(HEADING_RE);
    if (h) {
      const text = stripInline(h[2]);
      const id = h[3] || slugify(text);
      if (h[1].length === 2) {
        blocks.push(
          <h2 key={k++} id={id} className="scroll-mt-24 text-xl sm:text-2xl font-black text-white font-mono tracking-tight pt-4">
            {renderInline(h[2], `h${k}`)}
          </h2>
        );
      } else {
        blocks.push(
          <h3 key={k++} id={id} className="scroll-mt-24 text-base sm:text-lg font-bold text-white font-mono pt-2">
            {renderInline(h[2], `h${k}`)}
          </h3>
        );
      }
      i++;
      continue;
    }

    const img = line.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/);
    if (img) {
      blocks.push(
        <figure key={k++} className="my-2 rounded-xl overflow-hidden border border-white/10 bg-[#0B0D14]">
          <SmartImage src={img[2]} alt={img[1]} sizes="(max-width: 896px) 100vw, 736px" aspectRatio="16/9" />
          {img[3] ? <figcaption className="px-4 py-2 text-[11px] font-mono text-slate-400">{img[3]}</figcaption> : null}
        </figure>
      );
      i++;
      continue;
    }

    if (line.trim().startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      const [head, ...body] = rows;
      blocks.push(
        <div key={k++} className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead className="bg-white/[0.04] text-white font-mono">
              <tr>
                {head.map((c, ci) => (
                  <th key={ci} scope="col" className="px-3 py-2.5 font-bold whitespace-nowrap">
                    {renderInline(c, `th${k}-${ci}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((r, ri) => (
                <tr key={ri} className="border-t border-white/5">
                  {r.map((c, ci) => (
                    <td key={ci} className="px-3 py-2.5 align-top">
                      {renderInline(c, `td${k}-${ri}-${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    if (/^(\d+\.|-)\s+/.test(line)) {
      const ordered = /^\d+\./.test(line);
      const items: string[] = [];
      while (i < lines.length && (/^(\d+\.|-)\s+/.test(lines[i]) || (/^\s+\S/.test(lines[i]) && items.length))) {
        if (/^(\d+\.|-)\s+/.test(lines[i])) items.push(lines[i].replace(/^(\d+\.|-)\s+/, ''));
        else items[items.length - 1] += ' ' + lines[i].trim();
        i++;
      }
      const lis = items.map((t, ii) => <li key={ii}>{renderInline(t, `li${k}-${ii}`)}</li>);
      blocks.push(
        ordered ? (
          <ol key={k++} className="list-decimal pl-6 space-y-2">
            {lis}
          </ol>
        ) : (
          <ul key={k++} className="list-disc pl-6 space-y-2">
            {lis}
          </ul>
        )
      );
      continue;
    }

    if (line.startsWith('>')) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) {
        buf.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      blocks.push(
        <blockquote key={k++} className="p-5 bg-white/[0.03] border-l-4 border-[#FFB020] rounded-r-xl text-slate-200">
          {renderInline(buf.join(' '), `q${k}`)}
        </blockquote>
      );
      continue;
    }

    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !HEADING_RE.test(lines[i]) &&
      !lines[i].trim().startsWith('|') &&
      !/^(\d+\.|-)\s+/.test(lines[i]) &&
      !lines[i].startsWith('>') &&
      !/^!\[/.test(lines[i])
    ) {
      para.push(lines[i].trim());
      i++;
    }
    blocks.push(<p key={k++}>{renderInline(para.join(' '), `p${k}`)}</p>);
  }

  return <div className="space-y-6 leading-relaxed relative z-10">{blocks}</div>;
}
