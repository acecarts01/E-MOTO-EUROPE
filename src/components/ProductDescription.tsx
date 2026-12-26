import { descriptionBlocks } from '@/src/lib/product-text';

/** Product description with sub-headings and a detail list; one column on phones, two from tablet size. */
export function ProductDescription({ text }: { text: string }) {
  return (
    <>
      {descriptionBlocks(text).map((b, i) => (
        <section key={i} className="space-y-2.5">
          {b.heading && <h3 className="pt-1 text-base sm:text-lg font-bold text-white leading-snug">{b.heading}</h3>}
          {b.items.length > 0 && (
            <ul className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
              {b.items.map((it) => (
                <li key={it.label + it.value} className="min-w-0 break-words border-l-2 border-[#2F6BFF] pl-3">
                  {it.label && <strong className="font-semibold text-white">{it.label}: </strong>}
                  {it.value}
                </li>
              ))}
            </ul>
          )}
          {b.text && <p className="break-words">{b.text}</p>}
        </section>
      ))}
    </>
  );
}
