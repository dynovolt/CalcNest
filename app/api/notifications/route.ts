import { NextResponse } from "next/server";
import { readSession } from "@/lib/auth";
import { demoNotifications } from "@/lib/mock-data";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await readSession();
  try {
    if (!session) throw new Error("No session");
    const notifications = await prisma.notification.findMany({ where: { userId: session.id }, orderBy: { createdAt: "desc" } });
    return NextResponse.json({ notifications });
  } catch {
    return NextResponse.json({ notifications: demoNotifications, fallback: true });
  }
}
