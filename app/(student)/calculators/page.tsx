import { DashboardShell } from "@/components/dashboard-shell";
import { CalculatorCard } from "@/components/calculator-card";
import { calculators } from "@/lib/catalog";

export default function CalculatorsPage() {
  return (
    <DashboardShell title="Browse Calculators">
      <div className="mb-4 grid gap-3 rounded-lg border bg-white/70 p-4 text-sm dark:bg-white/10 md:grid-cols-4">
        {["All devices", "Scientific Calculators", "Engineering Calculators", "Available today"].map((item) => (
          <button key={item} className="rounded-md bg-slate-100 px-4 py-3 font-semibold transition hover:bg-teal-500 hover:text-slate-950 dark:bg-white/10">{item}</button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {calculators.map((calculator) => <CalculatorCard key={calculator.slug} calculator={calculator} />)}
      </div>
    </DashboardShell>
  );
}
