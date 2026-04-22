import type { NextRequest } from "next/server";

import { NextResponse } from "next/server";

import {
  defaultLocale,
  getPreferredLocale,
  isLocale,
  localeCookieName
} from "@/i18n/config";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/") {
    const savedLocale = request.cookies.get(localeCookieName)?.value;
    const locale =
      savedLocale && isLocale(savedLocale)
        ? savedLocale
        : getPreferredLocale(request.headers.get("accept-language"));
    const redirectUrl = request.nextUrl.clone();

    redirectUrl.pathname = `/${locale}`;

    return NextResponse.redirect(redirectUrl);
  }

  const pathnameLocale = pathname.split("/")[1];

  if (isLocale(pathnameLocale)) {
    const response = NextResponse.next();

    response.cookies.set(localeCookieName, pathnameLocale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax"
    });

    return response;
  }

  const fallbackUrl = request.nextUrl.clone();

  fallbackUrl.pathname = `/${defaultLocale}`;

  return NextResponse.redirect(fallbackUrl);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"]
};
