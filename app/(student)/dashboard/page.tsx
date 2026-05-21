import Link from "next/link";
import { Bell, CalendarClock, CreditCard, QrCode } from "lucide-react";
import { Chatbot } from "@/components/chatbot";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card, GlassCard } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { demoNotifications, demoRentals } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function StudentDashboardPage() {
  const active = demoRentals[0];
  return (
    <DashboardShell title="Overview">
      <div className="grid gap-4 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          <GlassCard>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-600">MS Ramaiah University</p>
            <h2 className="mt-2 text-3xl font-black">Ready for your next lab?</h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">Reserve calculators, extend active rentals, and return through QR without waiting in a paper queue.</p>
            <Button asChild className="mt-5"><Link href="/calculators">Browse calculators</Link></Button>
          </GlassCard>
          <div className="grid gap-4 md:grid-cols-3">
            <Card><CalendarClock className="h-6 w-6 text-teal-500" /><b className="mt-4 block text-2xl">1</b><span className="text-sm text-slate-600 dark:text-slate-300">Active rental</span></Card>
            <Card><CreditCard className="h-6 w-6 text-teal-500" /><b className="mt-4 block text-2xl">{formatCurrency(active.baseAmount + active.depositAmount)}</b><span className="text-sm text-slate-600 dark:text-slate-300">Mock payment held</span></Card>
            <Card><QrCode className="h-6 w-6 text-teal-500" /><b className="mt-4 block text-2xl">QR</b><span className="text-sm text-slate-600 dark:text-slate-300">Return enabled</span></Card>
          </div>
          <Card>
            <h3 className="text-xl font-black">Current rental</h3>
            <div className="mt-4 rounded-lg bg-slate-100 p-4 dark:bg-white/10">
              <p className="font-bold">{active.calculator.name}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Due {active.dueAt.toLocaleDateString()} · {active.unit} x {active.duration}</p>
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="secondary">Extend</Button>
                <Button asChild size="sm"><Link href="/qr-return">Return QR</Link></Button>
              </div>
            </div>
          </Card>
        </div>
        <div className="space-y-4">
          <Chatbot />
          <Card>
            <h3 className="flex items-center gap-2 text-lg font-black"><Bell className="h-5 w-5 text-teal-500" /> Notifications</h3>
            <div className="mt-4 space-y-3">
              {demoNotifications.map((item) => <div key={item.id} className="rounded-md bg-slate-100 p-3 text-sm dark:bg-white/10"><b>{item.title}</b><p className="mt-1 text-slate-600 dark:text-slate-300">{item.body}</p></div>)}
            </div>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
