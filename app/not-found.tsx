import './globals.css';
import type { Metadata } from 'next';
import { HtmlShell } from '@/src/components/HtmlShell';
import { NotFoundView } from '@/src/components/NotFoundView';

export const metadata: Metadata = { title: '404 | E-MOTO EUROPE', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <HtmlShell lang="de">
      <main id="main" className="min-h-screen flex items-center justify-center bg-[#0C0E15]">
        <NotFoundView />
      </main>
    </HtmlShell>
  );
}
