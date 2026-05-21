import Link from "next/link";
import { PublicPage } from "@/components/public-page";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { calculators } from "@/lib/catalog";
import { formatCurrency } from "@/lib/utils";

export default function PricingPage() {
  return (
    <PublicPage eyebrow="Pricing" title="Student-friendly rental rates" body="Transparent hourly, daily, and weekly pricing with refundable deposits and future-ready payment records.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {calculators.map((item) => (
          <Card key={item.slug}>
            <p className="text-sm font-semibold text-teal-600">{item.brand}</p>
            <h2 className="mt-2 text-xl font-black">{item.name}</h2>
            <div className="mt-5 space-y-3 text-sm">
              <p className="flex justify-between"><span>Hourly</span><b>{formatCurrency(item.hourlyRate)}</b></p>
              <p className="flex justify-between"><span>Daily</span><b>{formatCurrency(item.dailyRate)}</b></p>
              <p className="flex justify-between"><span>Weekly</span><b>{formatCurrency(item.weeklyRate)}</b></p>
              <p className="flex justify-between border-t pt-3"><span>Deposit</span><b>{formatCurrency(item.deposit)}</b></p>
            </div>
            <Button asChild className="mt-5 w-full" variant="secondary"><Link href={`/calculators/${item.slug}`}>Reserve</Link></Button>
          </Card>
        ))}
      </div>
    </PublicPage>
  );
}
