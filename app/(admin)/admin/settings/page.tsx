import { DashboardShell } from "@/components/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <DashboardShell admin title="Settings">
      <Card className="max-w-2xl space-y-4">
        <label className="block text-sm font-semibold">Campus name<Input className="mt-2" defaultValue="MS Ramaiah University" /></label>
        <label className="block text-sm font-semibold">Late fee per hour<Input className="mt-2" defaultValue="25" type="number" /></label>
        <label className="block text-sm font-semibold">Reminder lead time<Input className="mt-2" defaultValue="6 hours" /></label>
        <Button>Save pricing rules</Button>
      </Card>
    </DashboardShell>
  );
}
