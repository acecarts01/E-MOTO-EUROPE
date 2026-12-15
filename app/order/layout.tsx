import '../globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function OrderLayout({ children }: { children: React.ReactNode }) {
  return <main className="min-h-screen flex items-start justify-center p-4 pt-12">{children}</main>;
}
