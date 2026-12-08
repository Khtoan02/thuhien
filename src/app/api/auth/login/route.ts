import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE_NAME, signSessionToken, verifyCredentials } from '@/lib/auth';
import { isRateLimited } from '@/lib/mailer';

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
  if (isRateLimited(`login:${ip}`)) {
    return NextResponse.json(
      { success: false, message: 'Thử đăng nhập quá nhiều lần. Vui lòng thử lại sau 1 phút.' },
      { status: 429 }
    );
  }

  try {
    const body = (await req.json()) as {
      username?: string;
      password?: string;
      honeypot?: string;
    };

    if (body.honeypot && body.honeypot.trim().length > 0) {
      return NextResponse.json({ success: false, message: 'Yêu cầu không hợp lệ.' }, { status: 400 });
    }

    const username = String(body.username || '').trim();
    const password = String(body.password || '');

    if (!verifyCredentials(username, password)) {
      return NextResponse.json(
        { success: false, message: 'Tài khoản hoặc mật khẩu không chính xác.' },
        { status: 401 }
      );
    }

    const isHttps = req.nextUrl.protocol === 'https:' || req.headers.get('x-forwarded-proto') === 'https';
    const token = signSessionToken(username);
    const res = NextResponse.json({ success: true, username });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: isHttps,
      path: '/',
      maxAge: 12 * 60 * 60,
    });
    return res;
  } catch {
    return NextResponse.json({ success: false, message: 'Dữ liệu đăng nhập không hợp lệ.' }, { status: 400 });
  }
}
