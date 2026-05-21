"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarCheck, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/utils";
import { useRentalStore } from "@/store/rental-store";
import type { CatalogCalculator } from "@/lib/catalog";

export function ReservationWidget({ calculator }: { calculator: CatalogCalculator }) {
  const router = useRouter();
  const { unit, duration, setDraft } = useRentalStore();
  const [loading, setLoading] = useState(false);
  const rate = unit === "hourly" ? calculator.hourlyRate : unit === "daily" ? calculator.dailyRate : calculator.weeklyRate;
  const total = useMemo(() => rate * duration + calculator.deposit, [rate, duration, calculator.deposit]);

  async function reserve() {
    setLoading(true);
    await fetch("/api/rentals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ calculatorSlug: calculator.slug, unit, duration })
    });
    setLoading(false);
    router.push("/rentals");
  }

  return (
    <div className="glass rounded-lg p-5">
      <h3 className="text-xl font-black">Reserve this calculator</h3>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {(["hourly", "daily", "weekly"] as const).map((item) => (
          <button key={item} onClick={() => setDraft({ unit: item })} className={`rounded-md border px-3 py-2 text-sm font-semibold capitalize ${unit === item ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950" : "bg-white/50 dark:bg-white/10"}`}>
            {item}
          </button>
        ))}
      </div>
      <label className="mt-4 block text-sm font-semibold">
        Duration
        <Input className="mt-2" type="number" min={1} max={14} value={duration} onChange={(event) => setDraft({ duration: Number(event.target.value) })} />
      </label>
      <div className="mt-4 rounded-md bg-slate-100 p-4 text-sm dark:bg-white/10">
        <div className="flex justify-between"><span>Rental fee</span><b>{formatCurrency(rate * duration)}</b></div>
        <div className="mt-2 flex justify-between"><span>Refundable deposit</span><b>{formatCurrency(calculator.deposit)}</b></div>
        <div className="mt-3 flex justify-between border-t pt-3 text-base"><span>Total mock payment</span><b>{formatCurrency(total)}</b></div>
      </div>
      <Button onClick={reserve} disabled={loading} className="mt-4 w-full">
        {loading ? "Reserving..." : "Reserve and mock pay"} <CreditCard className="h-4 w-4" />
      </Button>
      <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-teal-600"><CalendarCheck className="h-4 w-4" /> Pickup QR is generated after reservation.</p>
    </div>
  );
}
