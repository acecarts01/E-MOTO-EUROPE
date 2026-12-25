'use client';

import React, { useEffect, useState } from 'react';

// Texts and addresses for the 404 page. It is one static page for all languages, so the language
// comes from the address (/fr/..., /pl/...); German is the default.
const T: Record<string, { h: string; p: string; home: string; shop: [string, string]; guides: [string, string]; faq: string; contact: [string, string] }> = {
  de: { h: 'Seite nicht gefunden', p: 'Diese Adresse gibt es nicht oder nicht mehr. Hier geht es weiter:', home: 'Startseite', shop: ['Shop', '/shop/'], guides: ['Ratgeber', '/magazin/'], faq: 'Häufige Fragen', contact: ['Kontakt', '/kontakt/'] },
  'de-CH': { h: 'Seite nicht gefunden', p: 'Diese Adresse gibt es nicht oder nicht mehr. Hier geht es weiter:', home: 'Startseite', shop: ['Shop', '/shop/'], guides: ['Ratgeber', '/magazin/'], faq: 'Häufige Fragen', contact: ['Kontakt', '/kontakt/'] },
  en: { h: 'Page not found', p: 'This address does not exist, or no longer does. You can continue here:', home: 'Home', shop: ['Shop', '/shop/'], guides: ['Guides', '/magazine/'], faq: 'FAQ', contact: ['Contact', '/contact/'] },
  fr: { h: 'Page introuvable', p: 'Cette adresse n’existe pas ou plus. Vous pouvez continuer ici :', home: 'Accueil', shop: ['Boutique', '/boutique/'], guides: ['Guides', '/magazine/'], faq: 'FAQ', contact: ['Contact', '/contact/'] },
  it: { h: 'Pagina non trovata', p: 'Questo indirizzo non esiste o non esiste più. Puoi continuare qui:', home: 'Home', shop: ['Negozio', '/negozio/'], guides: ['Guide', '/rivista/'], faq: 'FAQ', contact: ['Contatto', '/contatto/'] },
  es: { h: 'Página no encontrada', p: 'Esta dirección no existe o ya no existe. Puede continuar aquí:', home: 'Inicio', shop: ['Tienda', '/tienda/'], guides: ['Guías', '/revista/'], faq: 'FAQ', contact: ['Contacto', '/contacto/'] },
  pt: { h: 'Página não encontrada', p: 'Este endereço não existe ou já não existe. Pode continuar aqui:', home: 'Início', shop: ['Loja', '/loja/'], guides: ['Guias', '/revista/'], faq: 'FAQ', contact: ['Contacto', '/contacto/'] },
  nl: { h: 'Pagina niet gevonden', p: 'Dit adres bestaat niet of niet meer. U kunt hier verder:', home: 'Home', shop: ['Winkel', '/winkel/'], guides: ['Gidsen', '/magazine/'], faq: 'FAQ', contact: ['Contact', '/contact/'] },
  pl: { h: 'Nie znaleziono strony', p: 'Ten adres nie istnieje lub już nie istnieje. Możesz przejść dalej tutaj:', home: 'Strona główna', shop: ['Sklep', '/sklep/'], guides: ['Poradniki', '/magazyn/'], faq: 'FAQ', contact: ['Kontakt', '/kontakt/'] },
  cs: { h: 'Stránka nenalezena', p: 'Tato adresa neexistuje nebo už neexistuje. Pokračovat můžete zde:', home: 'Domů', shop: ['Obchod', '/obchod/'], guides: ['Průvodci', '/magazin/'], faq: 'FAQ', contact: ['Kontakt', '/kontakt/'] },
};

export function NotFoundView() {
  const [lang, setLang] = useState('de');
  useEffect(() => {
    const first = window.location.pathname.split('/')[1];
    if (first && first !== 'de' && T[first]) {
      setLang(first);
      document.documentElement.lang = first;
    }
  }, []);
  const t = T[lang];
  const base = lang === 'de' ? '' : `/${lang}`;
  const links: [string, string][] = [[t.home, '/'], t.shop, t.guides, [t.faq, '/faq/'], t.contact];
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-6">
      <p className="text-sm font-mono text-[#FFB020] tracking-widest">404 · E-MOTO EUROPE</p>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{t.h}</h1>
      <p className="text-slate-300">{t.p}</p>
      <ul className="flex flex-wrap justify-center gap-3">
        {links.map(([name, path]) => (
          <li key={path}>
            <a href={`${base}${path}`} className="inline-block px-5 py-3 rounded-lg border border-white/15 text-sm text-white hover:border-[#2F6BFF]">{name}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
