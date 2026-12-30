import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/src/lib/reply/auth';
import { listEnquiries, storageConfigured } from '@/src/lib/reply/store';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  return NextResponse.json({ storage: storageConfigured(), enquiries: await listEnquiries() });
}
