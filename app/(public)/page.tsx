import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock, GraduationCap, QrCode, ShieldCheck, Sparkles } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard, Card } from "@/components/ui/card";
import { CalculatorCard } from "@/components/calculator-card";
import { MotionDiv, MotionSection } from "@/components/motion";
import { calculators } from "@/lib/catalog";

const stats = [
  ["2 min", "OTP reservation flow"],
  ["56+", "campus-ready devices"],
  ["24/7", "return reminders"],
  ["0 paid infra", "Vercel + Supabase ready"]
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-mesh">
      <Navbar />
      <section className="mx-auto grid w-[min(1180px,calc(100%-32px))] items-center gap-12 pb-20 pt-32 lg:min-h-screen lg:grid-cols-[1.05fr_.95fr]">
        <MotionDiv initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Badge className="bg-white/70 text-teal-700 dark:bg-white/10 dark:text-teal-200">
            <GraduationCap className="mr-2 h-4 w-4" /> Tied Up With MS Ramaiah University
          </Badge>
          <h1 className="mt-6 text-5xl font-black tracking-tight md:text-7xl">Smart Calculator Rentals for Modern Campuses</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Trusted by students at MS Ramaiah University. Reserve scientific and engineering calculators, pay securely with mock checkout, get due reminders, and return with QR verification.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg"><Link href="/register">Start renting <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="secondary"><Link href="/calculators">Browse calculators</Link></Button>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {stats.map(([value, label]) => (
              <div key={label} className="rounded-lg border bg-white/60 p-4 text-sm backdrop-blur dark:bg-white/10">
                <b className="block text-xl">{value}</b>
                <span className="text-slate-600 dark:text-slate-300">{label}</span>
              </div>
            ))}
          </div>
        </MotionDiv>
        <MotionDiv initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
          <GlassCard className="p-4">
            <div className="rounded-lg bg-slate-950 p-5 text-white">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-teal-300">Live campus inventory</span>
                <Sparkles className="h-5 w-5 text-teal-300" />
              </div>
              <div className="mt-6 grid gap-3">
                {calculators.slice(0, 3).map((item) => (
                  <div key={item.slug} className="flex items-center justify-between rounded-lg bg-white/10 p-4">
                    <div>
                      <p className="font-bold">{item.name}</p>
                      <p className="text-sm text-slate-300">{item.category.toLowerCase()} · {item.quantity} units</p>
                    </div>
                    <Badge className="border-teal-300/30 text-teal-200">{item.popularity}%</Badge>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
          <div className="absolute -bottom-6 left-6 right-6 grid grid-cols-3 gap-2 rounded-lg border bg-white/90 p-3 shadow-glass backdrop-blur dark:bg-slate-900/90">
            {[ShieldCheck, Clock, QrCode].map((Icon, index) => (
              <div key={index} className="grid place-items-center rounded-md bg-slate-100 p-3 dark:bg-white/10"><Icon className="h-6 w-6 text-teal-500" /></div>
            ))}
          </div>
        </MotionDiv>
      </section>
      <MotionSection initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto w-[min(1180px,calc(100%-32px))] py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-600">Featured inventory</p>
            <h2 className="mt-2 text-3xl font-black md:text-5xl">Exam week, handled.</h2>
          </div>
          <Badge className="hidden bg-teal-500/10 text-teal-700 md:inline-flex"><BadgeCheck className="mr-2 h-4 w-4" /> University partnership badge</Badge>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {calculators.map((calculator) => <CalculatorCard key={calculator.slug} calculator={calculator} />)}
        </div>
      </MotionSection>
      <section className="mx-auto w-[min(1180px,calc(100%-32px))] pb-20">
        <Card className="grid gap-6 md:grid-cols-3">
          {["OTP-secured college email login", "QR pickup and return workflows", "Admin analytics for late returns and revenue"].map((item) => (
            <div key={item} className="flex items-center gap-3 text-lg font-bold"><ShieldCheck className="h-5 w-5 text-teal-500" /> {item}</div>
          ))}
        </Card>
      </section>
    </main>
  );
}
