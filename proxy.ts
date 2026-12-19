import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// when the token stops working (the "exp" written inside the JWT), in ms
const expiresAt = (token: string) => {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")
    return JSON.parse(atob(payload)).exp * 1000
  } catch {
    return 0
  }
}

// Next.js 16 middleware (renamed to "proxy"):
// not logged in or token expired -> only /login and /signup are allowed; logged in -> they send you home
export function proxy(request: NextRequest) {
  const token = request.cookies.get("token")?.value
  const loggedIn = !!token && expiresAt(token) > Date.now()
  const { pathname } = request.nextUrl
  const isAuthPage = pathname.startsWith("/login") || pathname.startsWith("/signup")

  let response = NextResponse.next()
  if (!loggedIn && !isAuthPage) response = NextResponse.redirect(new URL("/login", request.url))
  if (loggedIn && isAuthPage) response = NextResponse.redirect(new URL("/", request.url))

  // throw away an expired token
  if (token && !loggedIn) response.cookies.delete("token")
  return response
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
