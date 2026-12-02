import { NextResponse, type NextRequest } from "next/server";
const PROTECTED = ["/permintaan", "/pesan", "/jadwal", "/profil"];
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (PROTECTED.some((p) => pathname.startsWith(p)) && !request.cookies.get("ss_session")?.value) {
    const login = new URL("/login", request.url); login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }
  return NextResponse.next();
}
export const config = { matcher: ["/((?!_next|favicon.ico|api).*)"] };
