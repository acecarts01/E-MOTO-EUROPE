// Names shown in order emails, in the language of whoever reads them
import de from '@/src/messages/de.json';
import deCH from '@/src/messages/de-CH.json';
import en from '@/src/messages/en.json';
import fr from '@/src/messages/fr.json';
import it from '@/src/messages/it.json';
import es from '@/src/messages/es.json';
import pt from '@/src/messages/pt.json';
import nl from '@/src/messages/nl.json';
import pl from '@/src/messages/pl.json';
import cs from '@/src/messages/cs.json';
import { COUNTRIES } from '@/src/lib/shipping';

const M: Record<string, any> = { de, 'de-CH': deCH, en, fr, it, es, pt, nl, pl, cs };

export function productName(locale: string, slug: string, fallback: string): string {
  const list = Object.values((M[locale] || M.en).products) as { slug: string; name: string }[];
  return list.find((p) => p.slug === slug)?.name || fallback;
}

export function paymentName(locale: string, id: string): string {
  return (M[locale] || M.en).payMethods?.[id]?.name || id;
}

/** The order form stores the German country name; show it in the reader's language. */
export function countryName(locale: string, stored: string): string {
  const code = COUNTRIES.find(([, name]) => name === stored)?.[0];
  return (code && new Intl.DisplayNames([locale], { type: 'region' }).of(code)) || stored;
}
