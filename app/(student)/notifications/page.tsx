import { DashboardShell } from "@/components/dashboard-shell";
import { Card } from "@/components/ui/card";
import { demoNotifications } from "@/lib/mock-data";

export default function NotificationsPage() {
  return (
    <DashboardShell title="Notifications">
      <div className="grid gap-4">
        {demoNotifications.map((item) => <Card key={item.id}><p className="text-sm font-semibold text-teal-600">{item.type}</p><h2 className="mt-1 text-xl font-black">{item.title}</h2><p className="mt-2 text-slate-600 dark:text-slate-300">{item.body}</p></Card>)}
      </div>
    </DashboardShell>
  );
}
