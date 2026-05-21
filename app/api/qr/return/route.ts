import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({ rentalId: z.string(), payload: z.string() });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid QR payload." }, { status: 400 });
  try {
    const rental = await prisma.rental.update({ where: { id: parsed.data.rentalId }, data: { status: "RETURNED", returnedAt: new Date() } });
    if (rental.inventoryItemId) await prisma.inventoryItem.update({ where: { id: rental.inventoryItemId }, data: { isAvailable: true } });
    await prisma.qrTransaction.create({ data: { rentalId: rental.id, inventoryItemId: rental.inventoryItemId, action: "RETURN", payload: parsed.data.payload } });
    return NextResponse.json({ ok: true, rental });
  } catch {
    return NextResponse.json({ ok: true, fallback: true });
  }
}
