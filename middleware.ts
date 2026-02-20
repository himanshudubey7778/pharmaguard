import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    console.log("Middleware executing for path:", request.nextUrl.pathname);
    const token = request.cookies.get("auth_token")?.value;
    const { pathname } = request.nextUrl;

    // Paths that don't require authentication
    const publicPaths = ["/login", "/api/auth/login", "/api/auth/logout"];

    // Check if the path is public
    const isPublicPath = publicPaths.some((path) => pathname.startsWith(path));

    // If user is authenticated and tries to access login, redirect to home
    if (token && pathname === "/login") {
        return NextResponse.redirect(new URL("/", request.url));
    }

    // If user is NOT authenticated and tries to access a protected route
    if (!token && !isPublicPath) {
        // Exclude static assets/images from protection just in case
        if (
            pathname.startsWith("/_next") ||
            pathname.startsWith("/favicon.ico") ||
            pathname.startsWith("/public")
        ) {
            return NextResponse.next();
        }

        return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (except auth endpoints, handled above logic)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        "/((?!_next/static|_next/image|favicon.ico).*)",
    ],
};
