import { DashboardShell } from "@/components/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { demoStudent } from "@/lib/mock-data";

export default function ProfilePage() {
  return (
    <DashboardShell title="Profile">
      <Card className="max-w-2xl space-y-4">
        <label className="block text-sm font-semibold">Name<Input className="mt-2" defaultValue={demoStudent.name} /></label>
        <label className="block text-sm font-semibold">Email<Input className="mt-2" defaultValue={demoStudent.email} /></label>
        <label className="block text-sm font-semibold">University<Input className="mt-2" defaultValue={demoStudent.university} /></label>
        <Button>Save profile</Button>
      </Card>
    </DashboardShell>
  );
}
