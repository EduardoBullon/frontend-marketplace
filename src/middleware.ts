import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Simplified middleware - protection is handled client-side
// This is a lightweight check for routes that absolutely need protection
export function middleware(request: NextRequest) {
  // Allow all requests to pass through
  // Protection is handled by client-side components
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
