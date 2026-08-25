import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith("/admin/dashboard"))
    return NextResponse.next();
  const adminSession = request.cookies.get("ragini_admin_session");
  if (!adminSession?.value)
    return NextResponse.redirect(new URL("/admin/login", request.url));
  return NextResponse.next();
}
export const config = { matcher: ["/admin/dashboard/:path*"] };
