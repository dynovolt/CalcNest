import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { ReservationWidget } from "@/components/reservation-widget";
import { Card } from "@/components/ui/card";
import { calculators } from "@/lib/catalog";
import { formatCurrency } from "@/lib/utils";

export default async function CalculatorDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const calculator = calculators.find((item) => item.slug === slug);
  if (!calculator) notFound();
  return (
    <DashboardShell title={calculator.name}>
      <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
        <div className="space-y-5">
          <div className="relative h-[360px] overflow-hidden rounded-lg">
            <Image src={calculator.heroImage} alt={calculator.name} fill className="object-cover" />
          </div>
          <Card>
            <p className="text-sm font-semibold text-teal-600">{calculator.brand} · {calculator.category.toLowerCase()}</p>
            <h2 className="mt-2 text-3xl font-black">{calculator.name}</h2>
            <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">{calculator.description}</p>
            <div className="mt-6 grid gap-3 md:grid-cols-4">
              {Object.entries(calculator.specifications).map(([key, value]) => (
                <div key={key} className="rounded-md bg-slate-100 p-3 dark:bg-white/10"><span className="text-xs uppercase text-slate-500">{key}</span><b className="mt-1 block">{value}</b></div>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="text-xl font-black">Availability Calendar</h3>
            <div className="mt-4 grid grid-cols-7 gap-2">
              {Array.from({ length: 14 }).map((_, index) => (
                <div key={index} className={`rounded-md p-3 text-center text-sm font-bold ${index % 5 === 0 ? "bg-rose-500/15 text-rose-600" : "bg-teal-500/15 text-teal-700 dark:text-teal-200"}`}>
                  {index + 1}<br />{index % 5 === 0 ? "Few" : "Open"}
                </div>
              ))}
            </div>
          </Card>
        </div>
        <div className="space-y-5">
          <ReservationWidget calculator={calculator} />
          <Card>
            <h3 className="text-lg font-black">Included</h3>
            {["Sanitized device", "Working battery check", `${formatCurrency(calculator.deposit)} refundable deposit`, "QR pickup and return"].map((item) => (
              <p key={item} className="mt-3 flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-teal-500" /> {item}</p>
            ))}
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
