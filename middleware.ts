import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const pathname = req.nextUrl.pathname;

    // Allow admin-setup page without authentication
    if (pathname === '/admin-setup') {
      return NextResponse.next();
    }

    // Protect admin routes - only allow admin role
    if (pathname.startsWith('/admin')) {
      if (token?.role !== 'admin') {
        return NextResponse.redirect(new URL('/login', req.url));
      }
    }

    // Protect client routes - only allow client role
    if (pathname.startsWith('/client')) {
      if (token?.role !== 'client') {
        return NextResponse.redirect(new URL('/login', req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Allow access to login and admin-setup pages without authentication
        if (req.nextUrl.pathname === '/login' || req.nextUrl.pathname === '/admin-setup') {
          return true;
        }

        // Require authentication for protected routes
        if (req.nextUrl.pathname.startsWith('/admin') || req.nextUrl.pathname.startsWith('/client')) {
          return !!token;
        }

        // Allow all other routes
        return true;
      },
    },
  }
);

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

