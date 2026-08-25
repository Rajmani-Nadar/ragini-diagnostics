# 🩺 Ragini Diagnostics

A premium full-stack diagnostic laboratory website built with **Next.js 16**, **TypeScript**, **Prisma ORM**, **Neon PostgreSQL**, **Tailwind CSS**, and **Framer Motion**.

Ragini Diagnostics allows patients to book blood tests and health packages online, request home sample collection, read healthcare articles, and provides an admin dashboard to manage appointments.

---

## ✨ Features

### Patient Website

* Premium responsive healthcare landing page.
* Searchable diagnostic services (24+ blood tests).
* Health packages with detailed information.
* Dynamic service and package pages.
* Online appointment booking.
* Home sample collection request.
* Healthcare blog with SEO-friendly articles.
* Gallery and Careers pages.
* WhatsApp booking integration.
* FAQ and Contact pages.

### Admin Dashboard

* Protected admin login.
* View recent appointments.
* Search patients.
* Confirm appointments.
* Mark appointments as completed.
* Cancel or delete appointments.
* Dashboard statistics for appointments and home collections.

---

## 🛠 Tech Stack

| Technology        | Usage                   |
| ----------------- | ----------------------- |
| Next.js 16        | App Router & API Routes |
| TypeScript        | Type safety             |
| Tailwind CSS      | UI styling              |
| Framer Motion     | Animations              |
| Prisma ORM        | Database ORM            |
| PostgreSQL (Neon) | Cloud database          |
| React Hook Form   | Form handling           |
| Zod               | Validation              |

---

## 📂 Project Structure

```text
src/
├── app/
│   ├── admin/
│   ├── api/
│   ├── blog/
│   ├── careers/
│   ├── gallery/
│   ├── packages/
│   └── services/
├── components/
├── data/
├── lib/
├── hooks/
└── types/

prisma/
public/
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Rajmani-Nadar/ragini-diagnostics.git
cd ragini-diagnostics
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file.

```env
DATABASE_URL="your_neon_postgresql_connection_string"

NEXT_PUBLIC_WHATSAPP_NUMBER="91XXXXXXXXXX"
NEXT_PUBLIC_PHONE_NUMBER="91XXXXXXXXXX"
```

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Apply Database Migration

```bash
npx prisma migrate deploy
```

### 6. Start Development Server

```bash
npm run dev
```

Open **http://localhost:3000**

---

## 🗄 Database

Prisma manages the PostgreSQL database hosted on **Neon**.

Main model:

* Appointment
* Appointment Status (Pending, Confirmed, Completed, Cancelled)

---

## 📋 Available Scripts

```bash
npm run dev        # Development server
npm run build      # Production build
npm run start      # Start production server
npx prisma studio  # Open Prisma Studio
```

---

## ✅ Validation

```bash
npx tsc --noEmit
npx prisma generate
npm run build
```

---

## 📦 Deployment

This project is ready to deploy on **Vercel** with **Neon PostgreSQL**.

Configure the same environment variables in the Vercel dashboard before deployment.

---

## 👨‍💻 Developer

**Rajmani Nadar**

Built as a production-ready diagnostic laboratory platform for learning full-stack development and real-world healthcare workflows.
