import { DashboardShell } from "@/components/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { demoRentals } from "@/lib/mock-data";

export default function AdminRentalsPage() {
  return (
    <DashboardShell admin title="Rentals">
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead><tr className="border-b"><th className="py-3">Rental</th><th>Status</th><th>Due</th><th>Unit</th><th>Actions</th></tr></thead>
          <tbody>{demoRentals.map((rental) => <tr key={rental.id} className="border-b last:border-0"><td className="py-4 font-bold">{rental.calculator.name}</td><td>{rental.status}</td><td>{rental.dueAt.toLocaleString()}</td><td>{rental.unit}</td><td><Button size="sm" variant="secondary">Scan return</Button></td></tr>)}</tbody>
        </table>
      </Card>
    </DashboardShell>
  );
}
