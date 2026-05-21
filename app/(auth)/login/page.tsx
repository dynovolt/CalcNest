import Link from "next/link";
import { Calculator } from "lucide-react";
import { AuthForm } from "@/components/auth-form";
import { GlassCard } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-mesh p-4">
      <GlassCard className="w-full max-w-md">
        <Link href="/" className="mb-6 flex items-center gap-2 text-xl font-black"><Calculator className="h-6 w-6 text-teal-500" /> CalcLoop</Link>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-600">Student login</p>
        <h1 className="mt-2 text-3xl font-black">Welcome back</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Use your MS Ramaiah University college email to receive an OTP.</p>
        <div className="mt-6"><AuthForm mode="login" /></div>
        <p className="mt-5 text-sm">New here? <Link className="font-bold text-teal-600" href="/register">Create an account</Link></p>
      </GlassCard>
    </main>
  );
}
