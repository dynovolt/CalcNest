import { Download } from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ReportsPage() {
  return (
    <DashboardShell admin title="Reports">
      <div className="grid gap-4 md:grid-cols-3">
        {["Inventory utilization", "Late return summary", "Revenue export"].map((report) => (
          <Card key={report}><h2 className="text-xl font-black">{report}</h2><p className="mt-2 text-slate-600 dark:text-slate-300">CSV/PDF-ready report structure for university operations.</p><Button className="mt-5" variant="secondary"><Download className="h-4 w-4" /> Generate</Button></Card>
        ))}
      </div>
    </DashboardShell>
  );
}
