import { Navbar } from "@/components/navbar";

export function PublicPage({ eyebrow, title, body, children }: { eyebrow: string; title: string; body: string; children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-mesh pt-28">
      <Navbar />
      <section className="mx-auto w-[min(1120px,calc(100%-32px))] py-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-600">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">{body}</p>
        <div className="mt-10">{children}</div>
      </section>
    </main>
  );
}
