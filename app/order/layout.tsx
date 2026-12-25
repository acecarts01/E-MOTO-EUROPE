import '../globals.css';
import type { Metadata } from 'next';
import { HtmlShell } from '@/src/components/HtmlShell';

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function OrderLayout({ children }: { children: React.ReactNode }) {
  return (
    <HtmlShell lang="de">
      <main className="min-h-screen flex items-start justify-center p-4 pt-12">{children}</main>
    </HtmlShell>
  );
}
