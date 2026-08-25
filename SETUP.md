# Ragini Diagnostics - Production Setup Guide

## Database Setup

### Prerequisites
- PostgreSQL 12+ (or Neon compatible PostgreSQL database)
- Node.js 18+

### Configuration

1. **Environment Variables**

Create a `.env.local` file in the project root:

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/prime_diagnostics"
```

For Neon, use:
```bash
DATABASE_URL="postgresql://user:password@ep-XXXX.region.neon.tech/prime_diagnostics?sslmode=require"
```

2. **Database Migration**

Run the migration to create tables and indexes:

```bash
npx prisma migrate deploy
```

Or, if using Prisma Migrate in development:

```bash
npx prisma migrate dev --name init
```

3. **Verify Connection**

```bash
npx prisma db push
npx prisma studio  # Opens interactive database browser
```

## Admin Access

### Login Credentials (Development)

- **Email**: `admin@raginidiagnostics.in`
- **Password**: `ragini-demo`

**⚠️ Production**: Replace placeholder credential validation in `src/app/admin/login/page.tsx` with a real auth provider (Auth0, Supabase, NextAuth.js, etc.).

### Admin Routes

- **Login**: `/admin/login`
- **Dashboard**: `/admin/dashboard` (protected by cookie)
  - View today's appointments, pending bookings, completed tests, home collections
  - Search and filter appointments
  - Change appointment status (Pending → Confirmed → Completed or Cancelled)
  - Delete appointments with confirmation

## Appointment System

### Form Integration

The booking form (`AppointmentForm.tsx`) automatically:
1. Validates patient info (name, phone, email)
2. Converts service/package names to slugs
3. Saves to PostgreSQL via `POST /api/appointments`
4. Shows inline validation errors
5. Displays success modal on save
6. Handles server errors gracefully

### API Routes

- **POST** `/api/appointments` — Create appointment
- **GET** `/api/appointments` — List all appointments
- **PATCH** `/api/appointments/[id]` — Update status/notes
- **DELETE** `/api/appointments/[id]` — Delete appointment

All routes include Zod validation and return proper HTTP status codes.

## Email Templates (Ready to Send)

Three reusable templates in `src/lib/emailTemplates.ts`:

1. **appointmentConfirmationEmail** — Sent after booking
2. **appointmentReminderEmail** — Pre-appointment reminder
3. **reportReadyEmail** — When results are available

**Next step**: Connect to a mail provider (SendGrid, Postmark, etc.) to actually send emails.

## WhatsApp Integration

Dynamic WhatsApp message builder in `src/lib/whatsapp.ts`:

```typescript
appointmentWhatsAppUrl({
  patientName: "Patient Name",
  phone: "9876543210",
  test: "CBC",
  date: "2026-08-25",
  time: "9:00 AM"
})
// Returns: https://wa.me/918001234567?text=...
```

Use this URL on booking buttons to pre-fill WhatsApp messages.

## Content Management

### Services (24 diagnostic tests)

- File: `src/data/services.ts`
- Add/edit in the `services` array with slugs, preparation, fasting requirements
- Automatically generates:
  - `/services` listing with search/filter
  - `/services/[slug]` detail pages
  - SEO metadata, breadcrumbs, FAQ JSON-LD

### Health Packages (8 prebuilt packages)

- File: `src/data/packages.ts`
- Edit pricing, included tests, report time
- Generates:
  - `/packages` showcase with pricing
  - `/packages/[slug]` detail pages

### Blog Articles (10 health guides)

- File: `src/data/blog.ts`
- Modify title, excerpt, category, content
- Auto-generates:
  - `/blog` listing
  - `/blog/[slug]` full article pages with table of contents

### Testimonials

- File: `src/data/testimonials.ts`
- Add quote, name, role, rating, location, date
- Displayed on homepage hero section

## Features Implemented

### Public Pages

- `/` — Homepage with service cards, packages, testimonials, "How It Works", FAQ
- `/services` — Searchable service listing with category & popularity filters
- `/services/[slug]` — Service detail with preparation, FAQ, booking form
- `/packages` — Package showcase with pricing and included tests
- `/packages/[slug]` — Package detail with benefits, preparation, booking
- `/blog` — Blog listing with reading time and categories
- `/blog/[slug]` — Blog article with TOC, metadata, disclaimer
- `/gallery` — Masonry gallery with lightbox viewer
- `/careers` — Open positions and application form

### Admin Pages (Protected)

- `/admin/login` — Demo credentials (replace with real auth)
- `/admin/dashboard` — Appointment management dashboard
  - Real-time stats (today's, pending, completed, home collection)
  - Searchable appointment table
  - Optimistic status updates (Confirm, Complete, Cancel)
  - Delete with confirmation

### API Routes (Dynamic)

- `/api/appointments` — POST, GET
- `/api/appointments/[id]` — PATCH (status/notes), DELETE

### Global Features

- **Search** — Ctrl+K (Cmd+K on Mac) to search services, packages, articles
- **Sitemap** — Auto-generated at `/sitemap.xml` with all dynamic routes
- **Sticky CTA** — Desktop booking card, mobile bottom bar with WhatsApp/call
- **Responsive** — Mobile-first design, fully accessible

## Performance Considerations

### Static Generation (Build Time)

- Services (24 pages) + Packages (8) + Blog (10) = **42 pre-rendered pages**
- Dramatically faster first contentful paint and SEO

### Dynamic Routes (Request Time)

- Admin dashboard (protected) — Server-rendered on demand
- API routes — Server-rendered functions

### Client Components

- Appointment form (React Hook Form + Zod validation)
- Admin appointment manager (optimistic updates)
- Global search (animated modal)
- Gallery lightbox

All other pages use Server Components for zero JavaScript overhead.

## Security Notes

⚠️ **Development Mode Only**:
- Placeholder admin credentials in code
- No CSRF protection on forms
- No rate limiting

**Production Checklist**:
- [ ] Replace admin login with real auth provider
- [ ] Add environment-based feature flags
- [ ] Enable rate limiting on `/api/appointments`
- [ ] Add CSRF tokens to forms
- [ ] Set `DATABASE_URL` to production database
- [ ] Enable HTTPS/SSL
- [ ] Configure allowed origins for API requests
- [ ] Review Prisma connection pooling for serverless

## Deployment

### Vercel (Recommended for Next.js)

1. Push repository to GitHub
2. Connect Vercel project
3. Add environment variable: `DATABASE_URL`
4. Deploy — migrations run automatically before build

### Self-Hosted

1. Build: `npm run build`
2. Run migrations: `npx prisma migrate deploy`
3. Start server: `npm run start`
4. Set `DATABASE_URL` environment variable

## Next Steps

1. **Add real authentication** to replace demo credentials
2. **Connect email provider** (SendGrid, Postmark, etc.) to send confirmations
3. **Set up WhatsApp Business API** for automated booking confirmations
4. **Add image uploader** for gallery and testimonials
5. **Integrate payment system** if charging for services
6. **Add appointment reminders** via scheduled jobs (cron)

---

**Questions or issues?** Check the existing components in `src/components/` and data files in `src/data/` for patterns. All typed with TypeScript for IDE assistance.
