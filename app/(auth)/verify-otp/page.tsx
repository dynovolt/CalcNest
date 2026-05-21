import { Suspense } from "react";
import { OtpForm } from "@/components/otp-form";
import { GlassCard } from "@/components/ui/card";

export default function VerifyOtpPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-mesh p-4">
      <GlassCard className="w-full max-w-md">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-600">Secure verification</p>
        <h1 className="mt-2 text-3xl font-black">Enter OTP</h1>
        <div className="mt-6">
          <Suspense fallback={<div className="h-32 animate-pulse rounded-md bg-slate-100 dark:bg-white/10" />}>
            <OtpForm />
          </Suspense>
        </div>
      </GlassCard>
    </main>
  );
}
