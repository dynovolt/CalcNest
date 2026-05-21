import Link from "next/link";
import { Calculator, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  ["Features", "/features"],
  ["Pricing", "/pricing"],
  ["FAQ", "/faq"],
  ["About", "/about"],
  ["Contact", "/contact"]
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 mx-auto w-[min(1120px,calc(100%-24px))]">
      <nav className="glass flex h-16 items-center justify-between rounded-lg px-3">
        <Link href="/" className="flex items-center gap-2 font-black tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-slate-950 text-white dark:bg-white dark:text-slate-950">
            <Calculator className="h-5 w-5" />
          </span>
          CalcLoop
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-900/5 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white">
              {label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold lg:flex">
            <ShieldCheck className="h-3.5 w-3.5 text-teal-500" />
            MS Ramaiah University
          </div>
          <ThemeToggle />
          <Button asChild size="sm">
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}
