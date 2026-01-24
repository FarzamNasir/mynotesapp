import { NextResponse } from "next/server";

const protectedRoutes = ["/my", "/write", "/who-am-i", "/teacher"];

export function middleware(request) {
  const { pathname } = request.nextUrl;
  
  const isProtected = protectedRoutes.some(route => pathname.startsWith(route));
  
  if (isProtected) {
    // Check for OUR session cookie (not better_auth)
    const sessionCookie = request.cookies.get("session_user_id");
    
    if (!sessionCookie) {
      const signInUrl = new URL("/auth/sign-in", request.url);
      signInUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(signInUrl);
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/my/:path*",
    "/write/:path*",
    "/who-am-i/:path*",
    "/teacher/:path*",
  ],
};