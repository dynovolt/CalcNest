import Link from "next/link";
import { BarChart3, Bell, Boxes, CalendarDays, CreditCard, History, LayoutDashboard, QrCode, Settings, Users, WalletCards } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";

const studentLinks = [
  ["Overview", "/dashboard", LayoutDashboard],
  ["Browse", "/calculators", Boxes],
  ["Availability", "/availability", CalendarDays],
  ["Active Rentals", "/rentals", CreditCard],
  ["History", "/history", History],
  ["Notifications", "/notifications", Bell],
  ["QR Return", "/qr-return", QrCode],
  ["Profile", "/profile", Users]
];

const adminLinks = [
  ["Analytics", "/admin", BarChart3],
  ["Inventory", "/admin/inventory", Boxes],
  ["Rentals", "/admin/rentals", CreditCard],
  ["Users", "/admin/users", Users],
  ["Revenue", "/admin/revenue", WalletCards],
  ["Reports", "/admin/reports", History],
  ["Settings", "/admin/settings", Settings]
];

export function DashboardShell({ children, admin = false, title }: { children: React.ReactNode; admin?: boolean; title: string }) {
  const links = admin ? adminLinks : studentLinks;
  return (
    <main className="min-h-screen bg-mesh">
      <div className="mx-auto flex w-[min(1440px,100%)] flex-col gap-4 p-3 md:flex-row md:p-5">
        <aside className="glass sticky top-4 z-20 h-fit rounded-lg p-3 md:w-64">
          <div className="flex items-center justify-between md:block">
            <Link href="/" className="block px-2 py-3 text-xl font-black">CalcLoop</Link>
            <div className="md:hidden"><ThemeToggle /></div>
          </div>
          <Badge className="mb-3 ml-2 bg-teal-500/10 text-teal-700 dark:text-teal-200">Tied Up With MS Ramaiah University</Badge>
          <nav className="grid gap-1">
            {links.map(([label, href, Icon]) => (
              <Link key={href as string} href={href as string} className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-white/70 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white">
                <Icon className="h-4 w-4" />
                {label as string}
              </Link>
            ))}
          </nav>
        </aside>
        <section className="min-w-0 flex-1">
          <header className="glass mb-4 flex items-center justify-between rounded-lg p-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-600">{admin ? "Admin Console" : "Student Portal"}</p>
              <h1 className="text-2xl font-black tracking-tight md:text-3xl">{title}</h1>
            </div>
            <div className="hidden md:block"><ThemeToggle /></div>
          </header>
          {children}
        </section>
      </div>
    </main>
  );
}
