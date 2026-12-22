import { NextResponse } from "next/server";

// VULNERABLE: only checks pages, and only that a cookie exists
export function proxy(request) {
  if (!request.cookies.get("session")) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };
