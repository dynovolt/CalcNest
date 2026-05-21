import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { setSession } from "@/lib/auth";
import { demoAdmin, demoStudent } from "@/lib/mock-data";
import { emailSchema, rateLimit } from "@/lib/security";

export async function POST(request: Request) {
  const body = await request.json();
  const email = emailSchema.safeParse(body.email);
  const code = String(body.code || "");
  if (!email.success || code.length !== 6) return NextResponse.json({ error: "Invalid OTP request." }, { status: 400 });
  if (!rateLimit(`verify:${email.data}`, 8, 60_000).ok) return NextResponse.json({ error: "Too many verification attempts." }, { status: 429 });

  try {
    const otp = await prisma.otpVerification.findFirst({
      where: { email: email.data, consumed: false, expiresAt: { gt: new Date() } },
      orderBy: { createdAt: "desc" },
      include: { user: true }
    });
    if (!otp || !(await bcrypt.compare(code, otp.codeHash)) || !otp.user) {
      return NextResponse.json({ error: "Incorrect or expired OTP." }, { status: 401 });
    }
    await prisma.otpVerification.update({ where: { id: otp.id }, data: { consumed: true } });
    await prisma.user.update({ where: { id: otp.user.id }, data: { emailVerifiedAt: new Date() } });
    await setSession({ id: otp.user.id, email: otp.user.email, name: otp.user.name, role: otp.user.role });
    return NextResponse.json({ ok: true, role: otp.user.role });
  } catch {
    const fallback = email.data.startsWith("admin") ? demoAdmin : demoStudent;
    if (code !== "123456") return NextResponse.json({ error: "Use demo OTP 123456 without a database." }, { status: 401 });
    await setSession({ id: fallback.id, email: fallback.email, name: fallback.name, role: fallback.role });
    return NextResponse.json({ ok: true, role: fallback.role, fallback: true });
  }
}
