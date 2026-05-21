import { addDays, addHours, addWeeks } from "date-fns";
import { NextResponse } from "next/server";
import { z } from "zod";
import QRCode from "qrcode";
import { readSession } from "@/lib/auth";
import { calculators } from "@/lib/catalog";
import { prisma } from "@/lib/prisma";

const rentalSchema = z.object({
  calculatorSlug: z.string(),
  unit: z.enum(["hourly", "daily", "weekly"]),
  duration: z.number().int().min(1).max(14)
});

function dueDate(unit: "hourly" | "daily" | "weekly", duration: number) {
  if (unit === "hourly") return addHours(new Date(), duration);
  if (unit === "weekly") return addWeeks(new Date(), duration);
  return addDays(new Date(), duration);
}

export async function POST(request: Request) {
  const session = await readSession();
  const parsed = rentalSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid rental details." }, { status: 400 });
  const catalogItem = calculators.find((item) => item.slug === parsed.data.calculatorSlug);
  if (!catalogItem) return NextResponse.json({ error: "Calculator not found." }, { status: 404 });

  const rate = parsed.data.unit === "hourly" ? catalogItem.hourlyRate : parsed.data.unit === "daily" ? catalogItem.dailyRate : catalogItem.weeklyRate;
  const baseAmount = rate * parsed.data.duration;
  const dueAt = dueDate(parsed.data.unit, parsed.data.duration);
  const payload = `calcloop:rental:${catalogItem.slug}:${Date.now()}`;
  const qr = await QRCode.toDataURL(payload);

  try {
    const user = session
      ? await prisma.user.findUnique({ where: { id: session.id } })
      : await prisma.user.findFirst({ where: { email: "student@msruas.edu.in" } });
    const calculator = await prisma.calculator.findUnique({ where: { slug: catalogItem.slug } });
    if (!user || !calculator) throw new Error("Missing seeded data");
    const inventory = await prisma.inventoryItem.findFirst({ where: { calculatorId: calculator.id, isAvailable: true } });
    const rental = await prisma.rental.create({
      data: {
        userId: user.id,
        calculatorId: calculator.id,
        inventoryItemId: inventory?.id,
        unit: parsed.data.unit,
        duration: parsed.data.duration,
        startAt: new Date(),
        dueAt,
        baseAmount,
        depositAmount: catalogItem.deposit,
        pickupQr: qr,
        returnQr: qr,
        status: "ACTIVE",
        payments: {
          create: {
            userId: user.id,
            amount: baseAmount + catalogItem.deposit,
            kind: "rental+deposit",
            status: "PAID",
            reference: `MOCK-${Date.now()}`
          }
        }
      }
    });
    if (inventory) await prisma.inventoryItem.update({ where: { id: inventory.id }, data: { isAvailable: false } });
    return NextResponse.json({ ok: true, rental });
  } catch {
    return NextResponse.json({ ok: true, fallback: true, rental: { id: `mock-${Date.now()}`, baseAmount, depositAmount: catalogItem.deposit, dueAt, returnQr: qr } });
  }
}

export async function GET() {
  return NextResponse.json({ rentals: [] });
}
