import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { sessionCookie } from "@/lib/auth";

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "calcloop-local-development-secret");

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  if (request.method !== "GET" && request.nextUrl.pathname.startsWith("/api/")) {
    const origin = request.headers.get("origin");
    if (origin && !origin.includes(request.nextUrl.host)) {
      return NextResponse.json({ error: "CSRF validation failed." }, { status: 403 });
    }
  }

  const protectedStudent = ["/dashboard", "/calculators", "/availability", "/rentals", "/history", "/notifications", "/profile", "/qr-return"];
  const isProtected = protectedStudent.some((path) => request.nextUrl.pathname.startsWith(path)) || request.nextUrl.pathname.startsWith("/admin");
  if (!isProtected) return response;

  const token = request.cookies.get(sessionCookie)?.value;
  if (!token && process.env.NODE_ENV === "production") return NextResponse.redirect(new URL("/login", request.url));
  if (token && request.nextUrl.pathname.startsWith("/admin")) {
    try {
      const { payload } = await jwtVerify(token, secret);
      if (payload.role !== "ADMIN") return NextResponse.redirect(new URL("/dashboard", request.url));
    } catch {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
