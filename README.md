# Ragini Diagnostics

A production-ready Next.js diagnostic laboratory platform with searchable blood tests, health packages, appointment booking, home collection, healthcare articles, gallery, careers, and a protected operations dashboard.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Database

Set `DATABASE_URL` in `.env.local`, then apply the existing Prisma migration:

```bash
npx prisma generate
npx prisma migrate deploy
```

See [SETUP.md](SETUP.md) for deployment, authentication, email, and production configuration details.

## Validation

```bash
npx tsc --noEmit
npx prisma generate
npm run build
```
