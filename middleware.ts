import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const isAuthPage = req.nextUrl.pathname.startsWith("/auth");
    const token = req.nextauth.token;

    if (isAuthPage && token) {
      return NextResponse.redirect(new URL("/agent", req.url));
    }

    if (!isAuthPage && !token) {
      return NextResponse.redirect(new URL("/auth", req.url));
    }
  },
  {
    callbacks: {
      authorized: () => true, // We handle redirects ourselves
    },
  }
);

export const config = {
  matcher: [ "/auth/:path*",],
};