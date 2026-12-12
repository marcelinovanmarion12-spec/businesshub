# BusinessHub — blank advanced starter

A white-and-blue BusinessHub workspace built with Next.js, TypeScript and Tailwind CSS.

## Starts completely empty

There are no seeded or fictional customers, businesses, bookings, tasks, marketplace listings, messages, notifications or analytics. Every record count starts at zero.

## Included interface and prototype functions

- Overview dashboard with zero-state metrics and quick-start actions
- Customer directory: add, search and delete customers
- Bookings: create and delete appointments
- Tasks: create, set due date and priority, complete and delete tasks
- Marketplace: create draft product/service listings and delete them
- Automations: create workflow rules, enable/disable and delete them
- Messages: clean empty state, ready for future channel connections
- Analytics: zero-state performance area
- Settings: workspace and integration setup placeholders
- Responsive sidebar, mobile layout, global search field and notifications empty state

## Important limitations

This is a front-end prototype, not a production SaaS yet. New records exist only in the current page session and disappear on refresh. There is no authentication, persistent database, tenant isolation, public marketplace publishing, payment processing, real email or messaging delivery, external calendar sync, or background automation execution. The automation builder stores rules in the current page session only; actions do not run.

Before adding real customer data or opening this to the public, connect a secure backend (for example Supabase), implement authentication and organization-level access controls, validate inputs server-side, and configure backups and privacy/security controls.

## Run locally

Install Node.js LTS, then run:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy using GitHub and Vercel

1. Create a private GitHub repository named `businesshub`.
2. Upload the contents of this folder to the repository.
3. Import the repository in Vercel as a new project.
4. Keep the detected Next.js settings and deploy.

Vercel Hobby is intended for personal, non-commercial use. Check Vercel's current terms and choose an appropriate plan before operating BusinessHub commercially.
