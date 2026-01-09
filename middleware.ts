import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Get the password from environment variable
  const correctPassword = process.env.APP_PASSWORD || 'changeme'
  
  // Check if user is already authenticated (has cookie)
  const authCookie = request.cookies.get('app-auth')?.value
  
  // Allow access to login page and auth API without authentication
  const isLoginPage = request.nextUrl.pathname === '/login'
  const isAuthAPI = request.nextUrl.pathname === '/api/auth'
  
  if (isLoginPage || isAuthAPI) {
    // If already authenticated and trying to access login, redirect to home
    if (isLoginPage && authCookie === correctPassword) {
      return NextResponse.redirect(new URL('/', request.url))
    }
    return NextResponse.next()
  }
  
  // Check if authenticated
  if (authCookie === correctPassword) {
    return NextResponse.next()
  }
  
  // Not authenticated, redirect to login page
  return NextResponse.redirect(new URL('/login', request.url))
}

// Protect all routes except static files and Next.js internals
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
