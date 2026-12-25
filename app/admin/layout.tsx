import '../globals.css';
import type { Metadata } from 'next';
import { HtmlShell } from '@/src/components/HtmlShell';
import { AdminShell } from '@/src/components/admin/AdminShell';

export const metadata: Metadata = { title: 'Admin', robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <HtmlShell lang="de">
      <AdminShell>{children}</AdminShell>
    </HtmlShell>
  );
}
