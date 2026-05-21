import { Mail, MapPin, Phone } from "lucide-react";
import { PublicPage } from "@/components/public-page";
import { Card } from "@/components/ui/card";

export default function ContactPage() {
  return (
    <PublicPage eyebrow="Contact" title="Bring CalcLoop to your campus desk" body="For MS Ramaiah University pilots, student groups, and lab departments.">
      <div className="grid gap-4 md:grid-cols-3">
        <Card><Mail className="h-6 w-6 text-teal-500" /><h2 className="mt-4 font-black">Email</h2><p className="mt-2 text-slate-600 dark:text-slate-300">hello@calcloop.app</p></Card>
        <Card><Phone className="h-6 w-6 text-teal-500" /><h2 className="mt-4 font-black">Desk</h2><p className="mt-2 text-slate-600 dark:text-slate-300">Mock support line</p></Card>
        <Card><MapPin className="h-6 w-6 text-teal-500" /><h2 className="mt-4 font-black">Campus</h2><p className="mt-2 text-slate-600 dark:text-slate-300">MS Ramaiah University</p></Card>
      </div>
    </PublicPage>
  );
}
