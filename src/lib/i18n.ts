// src/lib/i18n.ts - Enterprise Localization Dictionary Manager
import de from '@/src/messages/de.json';
import en from '@/src/messages/en.json';
import deCH from '@/src/messages/de-CH.json';
import fr from '@/src/messages/fr.json';
import it from '@/src/messages/it.json';
import es from '@/src/messages/es.json';
import pt from '@/src/messages/pt.json';
import nl from '@/src/messages/nl.json';
import pl from '@/src/messages/pl.json';
import cs from '@/src/messages/cs.json';
import { SITE } from '@/src/config/site';
import { routing } from '@/src/i18n/routing';

export type Locale = 'de' | 'en' | 'fr' | 'it' | 'es' | 'pt' | 'nl' | 'pl' | 'cs' | 'de-CH';

export type Translations = any;

export const translations: Record<Locale, Translations> = {
  de: de as Translations,
  'de-CH': deCH as Translations,
  en: en as Translations,
  fr: fr as Translations,
  it: it as Translations,
  es: es as Translations,
  pt: pt as Translations,
  nl: nl as Translations,
  pl: pl as Translations,
  cs: cs as Translations,
};

export function getTranslation(locale: Locale): Translations {
  return translations[locale] || translations.de;
}

/**
 * Real, locale-aware URL for a route key (e.g. '/about', '/shop/<cat>/<slug>').
 * Index-style pages use the translated path from routing.pathnames; everything else
 * (categories, products, posts) shares one path across locales. The default locale (de)
 * is unprefixed, every other locale is /<locale>/..., always with a trailing slash.
 */
export function localizedUrl(path: string = '/', locale: string = routing.defaultLocale): string {
  const key = path.startsWith('/') ? path : `/${path}`;
  const loc = (routing.locales as readonly string[]).includes(locale) ? locale : routing.defaultLocale;
  const entry = (routing.pathnames as Record<string, string | Record<string, string>>)[key];
  const translated = !entry ? key : typeof entry === 'string' ? entry : entry[loc] || entry[routing.defaultLocale] || key;
  const prefix = loc === routing.defaultLocale ? '' : `/${loc}`;
  const full = `${prefix}${translated === '/' ? '/' : translated}`;
  return `https://${SITE.domain}${full.endsWith('/') ? full : full + '/'}`;
}

/**
 * Self-referencing canonical + hreflang alternates (real URLs, one per locale, plus x-default).
 */
export function getHrefLangAlternates(path: string = '/', locale: string = routing.defaultLocale) {
  const languages: Record<string, string> = {};
  for (const l of routing.locales as readonly string[]) languages[l] = localizedUrl(path, l);
  languages['x-default'] = languages[routing.defaultLocale];
  return { canonical: localizedUrl(path, locale), languages };
}

/**
 * Localized <title> + meta description for a page, from the `metaPages` dictionary section.
 */
export function pageMeta(locale: string, id: string): { title: string; description: string } {
  const dict = getTranslation((locale as Locale) in translations ? (locale as Locale) : 'de');
  const m = dict?.metaPages?.[id] || translations.en.metaPages?.[id];
  const shop = SITE.name;
  return {
    title: `${m.title} | ${shop}`,
    description: String(m.description).replace(/\{shop\}/g, shop),
  };
}
