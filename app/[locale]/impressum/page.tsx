import React from 'react';
import { Metadata } from 'next';
import { LEGAL_TRANSLATIONS } from '@/src/config/legal-translations';
import { LegalClient } from '@/src/components/LegalClient';
import { SITE, CONTACT } from '@/src/config/site';
import { setRequestLocale } from 'next-intl/server';
import { infoMetadata } from '@/src/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return infoMetadata(locale, 'impressum');
}

export default async function ImpressumPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const content = {
    de: `
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>${SITE.legalName}<br />
      ${CONTACT.address}</p>
      
      <h2>Kontakt</h2>
      <p>Telefon: ${CONTACT.phone}<br />
      E-Mail: ${CONTACT.emailEncoded}</p>
      
      <h2>Registereintrag</h2>
      <p>Eintragung im Handelsregister.<br />
      Registergericht: ${CONTACT.commercialRegistry.split(' ')[1]}<br />
      Registernummer: ${CONTACT.commercialRegistry.split(' ').slice(2).join(' ')}</p>
      
      <h2>Umsatzsteuer-ID</h2>
      <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
      ${CONTACT.vatId}</p>
      
      <h2>EU-Streitschlichtung</h2>
      <p>Die Plattform der Europäischen Kommission zur Online-Streitbeilegung (OS) wurde am 20. Juli 2025 eingestellt.</p>
    `,
    en: `
      <h2>Information according to § 5 DDG</h2>
      <p>${SITE.legalName}<br />
      ${CONTACT.address}</p>
      
      <h2>Contact</h2>
      <p>Phone: ${CONTACT.phone}<br />
      Email: ${CONTACT.emailEncoded}</p>
      
      <h2>Register Entry</h2>
      <p>Registered in the commercial register.<br />
      Registry Court: ${CONTACT.commercialRegistry.split(' ')[1]}<br />
      Register Number: ${CONTACT.commercialRegistry.split(' ').slice(2).join(' ')}</p>
      
      <h2>VAT ID</h2>
      <p>VAT Identification Number according to § 27 a VAT Act:<br />
      ${CONTACT.vatId}</p>
      
      <h2>EU Dispute Resolution</h2>
      <p>The European Commission’s platform for online dispute resolution (ODR) was discontinued on 20 July 2025.</p>
    `,
    ...LEGAL_TRANSLATIONS.impressum,
  };

  return <LegalClient type="impressum" content={content} />;
}
