import { DashboardShell } from "@/components/dashboard-shell";
import { Card, GlassCard } from "@/components/ui/card";
import { RevenueChart, RentalsChart } from "@/components/charts";
import { demoInventory, demoRentals } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function AdminAnalyticsPage() {
  return (
    <DashboardShell admin title="Analytics">
      <div className="grid gap-4 md:grid-cols-4">
        <Card><span className="text-sm text-slate-500">Revenue</span><b className="mt-2 block text-3xl">{formatCurrency(33500)}</b></Card>
        <Card><span className="text-sm text-slate-500">Rentals</span><b className="mt-2 block text-3xl">186</b></Card>
        <Card><span className="text-sm text-slate-500">Available units</span><b className="mt-2 block text-3xl">{demoInventory.filter((i) => i.isAvailable).length}</b></Card>
        <Card><span className="text-sm text-slate-500">Late returns</span><b className="mt-2 block text-3xl">5</b></Card>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_420px]">
        <GlassCard><h2 className="mb-4 text-xl font-black">Revenue trend</h2><RevenueChart /></GlassCard>
        <GlassCard><h2 className="mb-4 text-xl font-black">Rental volume</h2><RentalsChart /></GlassCard>
      </div>
      <Card className="mt-4">
        <h2 className="text-xl font-black">Late return monitor</h2>
        <div className="mt-4 grid gap-3">
          {demoRentals.map((rental) => <div key={rental.id} className="flex justify-between rounded-md bg-slate-100 p-3 text-sm dark:bg-white/10"><b>{rental.calculator.name}</b><span>{rental.status}</span></div>)}
        </div>
      </Card>
    </DashboardShell>
  );
}
