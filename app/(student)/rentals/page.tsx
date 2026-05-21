import { DashboardShell } from "@/components/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { demoRentals } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function ActiveRentalsPage() {
  return (
    <DashboardShell title="Active Rentals">
      <div className="grid gap-4">
        {demoRentals.filter((r) => r.status !== "RETURNED").map((rental) => (
          <Card key={rental.id} className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div><h2 className="text-xl font-black">{rental.calculator.name}</h2><p className="mt-1 text-slate-600 dark:text-slate-300">Due {rental.dueAt.toLocaleString()} · {formatCurrency(rental.baseAmount)} rental fee</p></div>
            <div className="flex gap-2"><Button variant="secondary">Extend rental</Button><Button>Mock pay late fees</Button></div>
          </Card>
        ))}
      </div>
    </DashboardShell>
  );
}
