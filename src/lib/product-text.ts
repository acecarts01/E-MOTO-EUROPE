// src/lib/product-text.ts - product descriptions use two light marks: "## Heading" and "- Label: value".
export interface DescriptionBlock { heading?: string; text?: string; items: { label: string; value: string }[] }

export function descriptionBlocks(description: string): DescriptionBlock[] {
  return (description || '').split(/\n{2,}/).filter(Boolean).map((block) => {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    const heading = lines[0]?.startsWith('## ') ? lines.shift()!.slice(3) : undefined;
    const items = lines.filter((l) => l.startsWith('- ')).map((l) => {
      const m = /^- (.+?)\s?: (.+)$/.exec(l);
      return m ? { label: m[1], value: m[2] } : { label: '', value: l.slice(2) };
    });
    return { heading, items, text: lines.filter((l) => !l.startsWith('- ')).join(' ') || undefined };
  });
}

/** The whole description as running text without marks (structured data, feeds). */
export function plainDescription(description: string): string {
  return descriptionBlocks(description)
    .map((b) => {
      const list = b.items.map((it) => (it.label ? `${it.label}: ${it.value}` : it.value)).join('; ');
      return [b.heading && `${b.heading}:`, list && `${list}.`, b.text].filter(Boolean).join(' ');
    })
    .join(' ');
}

/** Only the opening text: what the product itself is, without the names of other models further down. */
export const productIntro = (description: string): string => (description || '').split('\n## ')[0].trim();
