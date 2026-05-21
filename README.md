# CalcLoop

CalcLoop is a production-ready university calculator rental SaaS for students and admins, prominently tied up with **MS Ramaiah University**.

## Stack

- Next.js 15 App Router, React 19, TypeScript
- TailwindCSS, ShadCN-style UI primitives, Framer Motion, dark/light mode
- Next.js API routes with Zod validation
- Prisma ORM with PostgreSQL on Supabase free tier
- JWT cookie sessions and OTP email authentication flow
- Recharts dashboards, Zustand rental state, QR code workflows
- Mock payments designed for Razorpay, Stripe, and PayPal adapters

## Local setup

```bash
npm install
cp .env.example .env
npm run dev
```

Without `DATABASE_URL`, the app still runs with demo data and OTP `123456`. With Supabase configured:

```bash
npm run prisma:deploy
npm run prisma:seed
npm run dev
```

Demo accounts after seeding:

- Student: `student@msruas.edu.in`
- Admin: `admin@msruas.edu.in`
- Local OTP: `123456`

## Supabase free-tier deployment

1. Create a Supabase project.
2. Copy the pooled Postgres URL into `DATABASE_URL`.
3. Copy the direct connection string into `DIRECT_URL` if you use Prisma migrations from CI.
4. Run `npm run prisma:deploy` and `npm run prisma:seed`.

## Vercel deployment

1. Import this repository into Vercel.
2. Add environment variables from `.env.example`.
3. Set `JWT_SECRET` to a long random value.
4. Deploy. Vercel will run `npm install` and `npm run build`.

## Production notes

- OTP delivery is modeled and persisted. Wire `SMTP_*` or a transactional email provider inside `app/api/auth/request-otp/route.ts`.
- Mock payments persist provider-ready payment records; replace the mock route with Razorpay, Stripe, or PayPal adapters.
- Images currently use optimized remote URLs with local fallback compatibility. Cloudinary environment variables are included for a free storage upgrade.
- Middleware adds security headers, same-origin API mutation checks, and role-aware admin routing.

## Core routes

- Public: `/`, `/features`, `/pricing`, `/faq`, `/about`, `/contact`
- Auth: `/login`, `/register`, `/verify-otp`
- Student: `/dashboard`, `/calculators`, `/availability`, `/rentals`, `/history`, `/notifications`, `/profile`, `/qr-return`
- Admin: `/admin`, `/admin/inventory`, `/admin/rentals`, `/admin/users`, `/admin/revenue`, `/admin/reports`, `/admin/settings`
