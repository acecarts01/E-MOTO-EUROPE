import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/src/lib/reply/auth';
import { getOrder, deleteOrder } from '@/src/lib/reply/store';

export const dynamic = 'force-dynamic';
type Ctx = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  const o = await getOrder((await params).id);
  return o ? NextResponse.json({ order: o }) : NextResponse.json({ error: 'Not found' }, { status: 404 });
}

export async function DELETE(req: NextRequest, { params }: Ctx) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  await deleteOrder((await params).id);
  return NextResponse.json({ ok: true });
}
