// Serves the generated agent files that have no file extension with their correct media type.
// next.config.ts rewrites /.well-known/<file> to this route; the content comes from public/.well-known (npm run gen).
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const TYPES: Record<string, string> = {
  'api-catalog': 'application/linkset+json',
  'oauth-protected-resource': 'application/json',
  'oauth-authorization-server': 'application/json',
  'openid-configuration': 'application/json',
  ucp: 'application/json',
};

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(TYPES).map((file) => ({ file }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const type = TYPES[file];
  if (!type) return new Response('Not found', { status: 404 });
  const body = await readFile(path.join(process.cwd(), 'public', '.well-known', file), 'utf8');
  return new Response(body, { headers: { 'Content-Type': type, 'Access-Control-Allow-Origin': '*' } });
}
