import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BatteryCharging, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import type { CatalogCalculator } from "@/lib/catalog";

export function CalculatorCard({ calculator }: { calculator: CatalogCalculator }) {
  return (
    <Card className="group overflow-hidden p-0">
      <div className="relative h-48">
        <Image src={calculator.heroImage} alt={calculator.name} fill className="object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge className="bg-white/85">{calculator.category === "SCIENTIFIC" ? "Scientific" : "Engineering"}</Badge>
          <Badge className="bg-teal-500/90 text-slate-950">{calculator.popularity}% popular</Badge>
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div>
          <p className="text-sm font-semibold text-slate-500">{calculator.brand}</p>
          <h3 className="text-xl font-black">{calculator.name}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{calculator.description}</p>
        </div>
        <div className="grid grid-cols-3 gap-2 text-sm">
          <div className="rounded-md bg-slate-100 p-2 dark:bg-white/10">Hourly<br /><b>{formatCurrency(calculator.hourlyRate)}</b></div>
          <div className="rounded-md bg-slate-100 p-2 dark:bg-white/10">Daily<br /><b>{formatCurrency(calculator.dailyRate)}</b></div>
          <div className="rounded-md bg-slate-100 p-2 dark:bg-white/10">Weekly<br /><b>{formatCurrency(calculator.weeklyRate)}</b></div>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-sm font-semibold text-teal-600"><BatteryCharging className="h-4 w-4" /> {calculator.quantity - Math.floor(calculator.quantity / 5)} available</span>
          <Button asChild size="sm" variant="secondary">
            <Link href={`/calculators/${calculator.slug}`}>Reserve <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
