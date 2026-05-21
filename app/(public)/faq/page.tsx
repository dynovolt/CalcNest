import { PublicPage } from "@/components/public-page";
import { Card } from "@/components/ui/card";

const faqs = [
  ["Who can rent?", "Students with a verified MS Ramaiah University college email can reserve calculators."],
  ["Are payments real?", "This build includes working mock payments with a provider-ready architecture for Razorpay, Stripe, and PayPal."],
  ["How do returns work?", "Each active rental gets a QR return payload. Admins can scan it at the campus desk to close the rental."],
  ["Can admins change pricing?", "Yes. The settings and Prisma model support configurable hourly, daily, weekly, deposit, and late-fee rules."]
];

export default function FaqPage() {
  return (
    <PublicPage eyebrow="FAQ" title="Clear answers before exam week" body="The product is designed for quick campus adoption with free-tier deployment.">
      <div className="grid gap-4 md:grid-cols-2">
        {faqs.map(([question, answer]) => (
          <Card key={question}>
            <h2 className="text-xl font-black">{question}</h2>
            <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{answer}</p>
          </Card>
        ))}
      </div>
    </PublicPage>
  );
}
