import { DashboardShell } from "@/components/dashboard-shell";
import { Card } from "@/components/ui/card";
import { demoRentals } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function HistoryPage() {
  return (
    <DashboardShell title="Rental History">
      <Card className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead><tr className="border-b"><th className="py-3">Calculator</th><th>Status</th><th>Period</th><th>Amount</th><th>Late fee</th></tr></thead>
          <tbody>
            {demoRentals.map((rental) => (
              <tr key={rental.id} className="border-b last:border-0"><td className="py-4 font-bold">{rental.calculator.name}</td><td>{rental.status}</td><td>{rental.unit} x {rental.duration}</td><td>{formatCurrency(rental.baseAmount)}</td><td>{formatCurrency(rental.lateFeeAmount)}</td></tr>
            ))}
          </tbody>
        </table>
      </Card>
    </DashboardShell>
  );
}
