import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const token = request.cookies.get("dialect-access-token");
  const path = request.nextUrl.pathname;

  // Define public paths that shouldn't trigger a redirect if not logged in
  // but might redirect IF logged in (like login page)
  const isAuthPath = path === "/login" || path === "/register";

  // Define protected paths
  const isProtectedPath = path.startsWith("/dashboard");

  if (isProtectedPath && !token) {
    // Redirect to login if trying to access protected route without token
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isAuthPath && token) {
    // Redirect to dashboard if trying to access auth pages while logged in
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Allow access to other paths (like landing page, or public assets)
  // or if the checks above didn't trigger
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
