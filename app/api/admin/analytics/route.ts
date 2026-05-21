import { NextResponse } from "next/server";
import { revenueSeries } from "@/lib/mock-data";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [users, calculators, rentals, late] = await Promise.all([
      prisma.user.count(),
      prisma.calculator.count(),
      prisma.rental.count(),
      prisma.rental.count({ where: { status: "LATE" } })
    ]);
    return NextResponse.json({ users, calculators, rentals, late, revenueSeries });
  } catch {
    return NextResponse.json({ users: 2, calculators: 4, rentals: 186, late: 5, revenueSeries, fallback: true });
  }
}
