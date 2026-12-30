import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/src/lib/reply/auth';
import { getEnquiry, deleteEnquiry } from '@/src/lib/reply/store';

export const dynamic = 'force-dynamic';
type Ctx = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  const e = await getEnquiry((await params).id);
  return e ? NextResponse.json({ enquiry: e }) : NextResponse.json({ error: 'Not found' }, { status: 404 });
}

export async function DELETE(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  await deleteEnquiry((await params).id);
  return NextResponse.json({ ok: true });
}
