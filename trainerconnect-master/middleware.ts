import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;
  const role = (req.auth?.user as any)?.role;
  const status = (req.auth?.user as any)?.status;
  
  const isPrivate = nextUrl.pathname.startsWith("/trainer") || 
                    nextUrl.pathname.startsWith("/recruiter") ||
                    nextUrl.pathname.startsWith("/settings") ||
                    nextUrl.pathname.startsWith("/notifications") ||
                    nextUrl.pathname.startsWith("/messages");

  const isAuthRoute = nextUrl.pathname.startsWith("/login") || 
                      nextUrl.pathname.startsWith("/signup") ||
                      nextUrl.pathname.startsWith("/select-role");

  if (isAuthRoute) {
    if (isLoggedIn) {
      if (!role) {
        if (nextUrl.pathname !== "/select-role") {
          return NextResponse.redirect(new URL("/select-role", nextUrl));
        }
        return null; // Let them stay on select-role to pick a role
      }
      if (status === 'onboarding') return NextResponse.redirect(new URL(`/${role}/onboarding`, nextUrl));
      return NextResponse.redirect(new URL(`/${role}/dashboard`, nextUrl));
    }
    return null;
  }

  if (isPrivate && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", nextUrl));
  }
  
  if (isLoggedIn && isPrivate) {
    if (!role) return NextResponse.redirect(new URL("/select-role", nextUrl));
    if (status === 'onboarding' && !nextUrl.pathname.includes('onboarding')) {
      return NextResponse.redirect(new URL(`/${role}/onboarding`, nextUrl));
    }
    
    // Role enforcement
    if (role === 'trainer' && nextUrl.pathname.startsWith('/recruiter')) {
      return NextResponse.redirect(new URL("/trainer/dashboard", nextUrl));
    }
    if (role === 'recruiter' && nextUrl.pathname.startsWith('/trainer')) {
      return NextResponse.redirect(new URL("/recruiter/dashboard", nextUrl));
    }
  }

  return null;
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
