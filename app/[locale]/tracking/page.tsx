import React from 'react';
import { Metadata } from 'next';
import { SITE } from '@/src/config/site';
import { TrackingClient } from '@/src/components/TrackingClient';
import { setRequestLocale } from 'next-intl/server';
import { infoMetadata } from '@/src/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return infoMetadata(locale, 'tracking');
}

export default async function TrackingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <TrackingClient />;
}
