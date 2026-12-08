import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { getPagesConfig, savePagesConfig } from '@/lib/config';
import { SitePageConfig } from '@/data/site';

export async function GET() {
  const data = await getPagesConfig();
  return NextResponse.json({ success: true, ...data });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as { pages?: SitePageConfig[] };
    if (!body.pages || !Array.isArray(body.pages)) {
      return NextResponse.json({ success: false, message: 'Danh sách pages không hợp lệ.' }, { status: 400 });
    }

    const result = await savePagesConfig(body.pages);
    if (!result.ok) {
      return NextResponse.json({ success: false, message: result.error }, { status: 400 });
    }

    revalidatePath('/', 'layout');
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false, message: 'Invalid JSON payload' }, { status: 400 });
  }
}
