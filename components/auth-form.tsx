"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const schema = z.object({
  name: z.string().min(2).or(z.literal("")).optional(),
  email: z.string().email()
});

type AuthValues = z.infer<typeof schema>;

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const form = useForm<AuthValues>({ resolver: zodResolver(schema), defaultValues: { email: "", name: "" } });

  async function onSubmit(values: AuthValues) {
    setLoading(true);
    setMessage("");
    const response = await fetch("/api/auth/request-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      setMessage(data.error || "Could not send OTP");
      return;
    }
    router.push(`/verify-otp?email=${encodeURIComponent(values.email)}`);
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      {mode === "register" && (
        <label className="block text-sm font-semibold">
          Full name
          <Input className="mt-2" placeholder="Aarav Rao" {...form.register("name")} />
        </label>
      )}
      <label className="block text-sm font-semibold">
        College email
        <Input className="mt-2" placeholder="you@msruas.edu.in" type="email" {...form.register("email")} />
      </label>
      {form.formState.errors.email && <p className="text-sm text-red-500">{form.formState.errors.email.message}</p>}
      <Button className="w-full" type="submit" disabled={loading}>
        {loading ? "Sending OTP..." : "Continue with email OTP"} <Mail className="h-4 w-4" />
      </Button>
      <div className="flex items-start gap-2 rounded-md bg-teal-500/10 p-3 text-sm text-teal-800 dark:text-teal-100">
        <ShieldCheck className="mt-0.5 h-4 w-4" />
        MS Ramaiah University students can use the demo OTP 123456 in local development.
      </div>
      {message && <p className="text-sm text-red-500">{message}</p>}
    </form>
  );
}
