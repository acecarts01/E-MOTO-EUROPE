import type { ReactNode } from 'react';

// The <html> tag is rendered by the layouts below ([locale], admin, order) and by not-found.tsx,
// so that every language gets its own lang attribute (see src/components/HtmlShell.tsx).
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
