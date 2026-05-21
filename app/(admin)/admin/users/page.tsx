import { DashboardShell } from "@/components/dashboard-shell";
import { Card } from "@/components/ui/card";
import { demoAdmin, demoStudent } from "@/lib/mock-data";

export default function UsersPage() {
  const users = [demoStudent, demoAdmin];
  return (
    <DashboardShell admin title="Users">
      <div className="grid gap-4 md:grid-cols-2">
        {users.map((user) => <Card key={user.id}><p className="text-sm font-semibold text-teal-600">{user.role}</p><h2 className="mt-1 text-xl font-black">{user.name}</h2><p className="mt-2 text-slate-600 dark:text-slate-300">{user.email} · {user.university}</p></Card>)}
      </div>
    </DashboardShell>
  );
}
