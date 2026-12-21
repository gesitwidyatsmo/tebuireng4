import { NextResponse, type NextRequest } from "next/server";

const ADMIN_COOKIE_NAME = "t4_admin_session";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  const hasSessionCookie = Boolean(
    request.cookies.get(ADMIN_COOKIE_NAME)?.value,
  );

  if (!hasSessionCookie) {
    if (pathname.startsWith("/api/admin/")) {
      return NextResponse.json(
        { error: "Sesi admin tidak ditemukan. Silakan login kembali." },
        { status: 401 },
      );
    }

    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
