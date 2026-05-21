import { PublicPage } from "@/components/public-page";
import { Card } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <PublicPage eyebrow="About" title="Built for university operations, loved by students" body="CalcLoop turns calculator lending into a premium, trackable campus service tied up with MS Ramaiah University.">
      <Card className="max-w-3xl">
        <p className="leading-8 text-slate-600 dark:text-slate-300">The platform combines college email OTP, inventory analytics, QR-based returns, mock payments, reminders, and student support into one deployable SaaS app. It is structured so a university can start with free hosting and grow into real payment and storage providers later.</p>
      </Card>
    </PublicPage>
  );
}
