import { NextRequest, NextResponse } from 'next/server';

export function verifyApiToken(request: NextRequest): NextResponse | null {
  const token = process.env.API_TOKEN;
  if (!token) return null; // No token configured = auth disabled (dev mode)

  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Missing authorization header' }, { status: 401 });
  }

  const provided = authHeader.slice(7);
  if (provided !== token) {
    return NextResponse.json({ error: 'Invalid token' }, { status: 403 });
  }

  return null; // Auth passed
}
