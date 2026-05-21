import { DashboardShell } from "@/components/dashboard-shell";
import { Card } from "@/components/ui/card";
import { calculators } from "@/lib/catalog";

export default function AvailabilityPage() {
  return (
    <DashboardShell title="Availability Calendar">
      <div className="grid gap-4">
        {calculators.map((item) => (
          <Card key={item.slug}>
            <div className="flex flex-col justify-between gap-2 md:flex-row md:items-center">
              <div><h2 className="text-xl font-black">{item.name}</h2><p className="text-sm text-slate-600 dark:text-slate-300">{item.quantity - Math.floor(item.quantity / 5)} of {item.quantity} available today</p></div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 7 }).map((_, index) => <span key={index} className={`h-9 w-9 rounded-md ${index % 5 === 0 ? "bg-rose-400" : "bg-teal-400"}`} />)}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </DashboardShell>
  );
}
