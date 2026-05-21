"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function OtpForm() {
  const router = useRouter();
  const params = useSearchParams();
  const email = params.get("email") || "";
  const [code, setCode] = useState("123456");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const response = await fetch("/api/auth/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code })
    });
    const data = await response.json();
    if (!response.ok) {
      setError(data.error || "Invalid OTP");
      return;
    }
    router.push(data.role === "ADMIN" ? "/admin" : "/dashboard");
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <p className="text-sm text-slate-600 dark:text-slate-300">Enter the OTP sent to {email || "your college email"}.</p>
      <Input inputMode="numeric" maxLength={6} value={code} onChange={(event) => setCode(event.target.value)} />
      <Button className="w-full" type="submit">Verify and enter CalcLoop</Button>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </form>
  );
}
