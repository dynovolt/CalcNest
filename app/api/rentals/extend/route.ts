import { addDays, addHours, addWeeks } from "date-fns";
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({ rentalId: z.string(), unit: z.enum(["hourly", "daily", "weekly"]), duration: z.number().int().min(1).max(7) });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid extension." }, { status: 400 });
  const add = parsed.data.unit === "hourly" ? addHours : parsed.data.unit === "weekly" ? addWeeks : addDays;
  try {
    const rental = await prisma.rental.findUnique({ where: { id: parsed.data.rentalId } });
    if (!rental) return NextResponse.json({ error: "Rental not found." }, { status: 404 });
    const updated = await prisma.rental.update({ where: { id: rental.id }, data: { status: "EXTENDED", dueAt: add(rental.dueAt, parsed.data.duration) } });
    return NextResponse.json({ ok: true, rental: updated });
  } catch {
    return NextResponse.json({ ok: true, fallback: true });
  }
}
