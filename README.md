# Next.js SaaS Starter

A newly developed portfolio sample for an authenticated project workspace, not the source of a commercial product.

## Stack

Next.js App Router, React, Clerk, Prisma and MySQL.

## Architecture

Server components retrieve records scoped to the authenticated user. Server actions independently verify authentication and scope deletion to the record owner. Prisma handles persistence; React escapes displayed text.

## Getting started

Use Node.js 22 and a local MySQL database. Create a Clerk application and copy the credentials into a local .env file based on .env.example.

```sh
npm install
npm run db:push
npm run dev
npm test
```

Open http://localhost:3000. Sign in, create a project and delete it. Verify that a second account cannot access the first account's records. Do not use real customer data in this sample.

## Scope and limitations

Includes validation unit tests; build and live authentication/database integration have not yet been verified. Billing, organizations, rate limiting, pagination beyond the first 100 results and production monitoring are intentionally outside this initial example. Install resolves compatible dependency versions; review the lockfile and security advisories before deployment.
