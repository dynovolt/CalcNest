import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { addMinutes } from "date-fns";
import { prisma } from "@/lib/prisma";
import { emailSchema, rateLimit, sanitize, universityEmail } from "@/lib/security";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") || "local";
  const limited = rateLimit(`otp:${ip}`, 5, 60_000);
  if (!limited.ok) return NextResponse.json({ error: "Too many OTP requests. Try again in a minute." }, { status: 429 });

  const body = await request.json();
  const email = emailSchema.safeParse(body.email);
  if (!email.success) return NextResponse.json({ error: "Use a valid college email." }, { status: 400 });
  if (!universityEmail(email.data)) return NextResponse.json({ error: "CalcLoop is currently enabled for MS Ramaiah University emails." }, { status: 403 });

  const name = sanitize(body.name || "MS Ramaiah Student");
  const code = process.env.NODE_ENV === "production" ? String(Math.floor(100000 + Math.random() * 900000)) : "123456";
  const codeHash = await bcrypt.hash(code, 10);

  try {
    const user = await prisma.user.upsert({
      where: { email: email.data },
      update: { name },
      create: { email: email.data, name, university: "MS Ramaiah University" }
    });

    await prisma.otpVerification.create({
      data: {
        email: email.data,
        codeHash,
        expiresAt: addMinutes(new Date(), 10),
        userId: user.id,
        ipHash: await bcrypt.hash(ip, 4)
      }
    });

    await prisma.notification.create({
      data: {
        userId: user.id,
        type: "OTP",
        title: "Your CalcLoop OTP",
        body: `Use ${code} to sign in. In production this should be sent through an email provider.`
      }
    });
  } catch {
    return NextResponse.json({ ok: true, devOtp: code, fallback: true });
  }

  return NextResponse.json({ ok: true, devOtp: process.env.NODE_ENV === "production" ? undefined : code });
}
