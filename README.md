# BusinessHub

A responsive BusinessHub starter dashboard built with Next.js, TypeScript and Tailwind CSS. The visual direction is clean white with blue accents.

## Included in this starter

- Responsive dashboard layout
- Overview with sample metrics
- Customer list with search
- Add-customer interaction (in-memory demo data)
- Bookings overview with sample appointments
- Interactive task checklist
- Marketplace placeholder for a later release

## Important: demo version

This starter is a front-end prototype. It does **not** yet have user accounts, a database, real booking creation, payments, email notifications or multi-business data isolation. Sample changes reset when the page reloads. Those features should be added before using this for real customers.

## Run locally

Install Node.js (LTS), then open a terminal in this project folder:

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Publish with GitHub and Vercel

1. Create a new **private** repository on GitHub named `businesshub`.
2. Upload the contents of this folder to that repository (the files inside this folder, not the outer ZIP).
3. Sign in to Vercel and choose **Add New → Project**.
4. Import the `businesshub` GitHub repository.
5. Keep the detected Next.js settings and click **Deploy**.

Vercel Hobby is intended for personal, non-commercial use. Before operating BusinessHub as a commercial service, check Vercel's current plan terms and upgrade to an appropriate plan if required.

## Suggested next development milestone

Connect Supabase for authentication and a PostgreSQL database. Add organization-based access controls before storing real customer information.
