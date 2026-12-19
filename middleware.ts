import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "./lib/auth";

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

  const url = req.nextUrl.clone();

  if (!token) {
    if (url.pathname.startsWith("/admin")) {
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }
  }

  const user = token ? await verifyToken(token) : null;

  if (!user && url.pathname.startsWith("/admin")) {
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};