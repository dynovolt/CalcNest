import { DashboardShell } from "@/components/dashboard-shell";
import { Card, GlassCard } from "@/components/ui/card";
import { RevenueChart } from "@/components/charts";
import { formatCurrency } from "@/lib/utils";

export default function RevenuePage() {
  return (
    <DashboardShell admin title="Revenue">
      <GlassCard><h2 className="mb-4 text-xl font-black">Revenue by day</h2><RevenueChart /></GlassCard>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <Card><span className="text-sm text-slate-500">Rental fees</span><b className="mt-2 block text-2xl">{formatCurrency(22400)}</b></Card>
        <Card><span className="text-sm text-slate-500">Deposits held</span><b className="mt-2 block text-2xl">{formatCurrency(111000)}</b></Card>
        <Card><span className="text-sm text-slate-500">Late fees</span><b className="mt-2 block text-2xl">{formatCurrency(1300)}</b></Card>
      </div>
    </DashboardShell>
  );
}
