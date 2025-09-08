import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyToken } from './lib/auth'

export function middleware(req: NextRequest) {
  const publicPaths = ['/', '/api/login', '/api/logout', '/_next', '/favicon.ico']
  const pathname = req.nextUrl.pathname

  // allow public paths
  if (publicPaths.some(p => pathname.startsWith(p))) return NextResponse.next()

  const token = req.cookies.get('token')?.value
  const user = token ? verifyToken(token) : null
  if (!user) return NextResponse.redirect(new URL('/', req.url))

  return NextResponse.next()
}
