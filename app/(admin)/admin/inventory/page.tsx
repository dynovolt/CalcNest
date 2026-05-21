import { DashboardShell } from "@/components/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { calculators } from "@/lib/catalog";
import { demoInventory } from "@/lib/mock-data";

export default function InventoryPage() {
  return (
    <DashboardShell admin title="Inventory">
      <div className="grid gap-4">
        {calculators.map((calculator) => {
          const units = demoInventory.filter((item) => item.calculatorId === calculator.slug);
          return (
            <Card key={calculator.slug} className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div><h2 className="text-xl font-black">{calculator.name}</h2><p className="text-sm text-slate-600 dark:text-slate-300">{units.filter((u) => u.isAvailable).length}/{units.length} available · {calculator.category.toLowerCase()}</p></div>
              <div className="flex gap-2"><Button variant="secondary">Service log</Button><Button>Update stock</Button></div>
            </Card>
          );
        })}
      </div>
    </DashboardShell>
  );
}
