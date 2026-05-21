import { Bell, Bot, CreditCard, QrCode, Shield, Timer } from "lucide-react";
import { PublicPage } from "@/components/public-page";
import { Card } from "@/components/ui/card";

const features = [
  ["OTP auth", "College email OTP sessions with rate limiting and role-aware dashboards.", Shield],
  ["Flexible rentals", "Hourly, daily, and weekly reservations with extensions and late-fee structure.", Timer],
  ["Mock payments", "Provider-ready payment model for Razorpay, Stripe, and PayPal integrations.", CreditCard],
  ["QR returns", "Secure pickup and return QR payloads tied to rentals and inventory items.", QrCode],
  ["Notifications", "Reservation confirmations, due alerts, and return reminders.", Bell],
  ["AI assistant", "Student-friendly calculator recommendations by course and duration.", Bot]
];

export default function FeaturesPage() {
  return (
    <PublicPage eyebrow="Platform" title="Everything a campus rental desk needs" body="CalcLoop blends student convenience with admin-grade inventory control for MS Ramaiah University deployments.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map(([title, body, Icon]) => (
          <Card key={title as string}>
            <Icon className="h-7 w-7 text-teal-500" />
            <h2 className="mt-4 text-xl font-black">{title as string}</h2>
            <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{body as string}</p>
          </Card>
        ))}
      </div>
    </PublicPage>
  );
}
