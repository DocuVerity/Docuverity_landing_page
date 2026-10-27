# Docuverity - Certificate Generator & QR Verification Platform

A production-ready Next.js (App Router) web application for issuing, managing, and cryptographically verifying tamper-proof digital certificates with instant QR verification and client-side A4 landscape PDF downloads.

---

## 🚀 Features

- **Role-Based Access Control**:
  - **Admin**: Provision member accounts, issue certificates, revoke/reinstate credentials, search & manage records.
  - **Member**: Access only their own credentials, view certificates, download print-ready A4 PDFs.
  - **Public**: Scan QR codes or visit `/verify/[id]` to verify validity in real time without login.
- **Tamper-Proof Verification**:
  - Unique non-sequential IDs (`CERT-<YEAR>-XXXXXX`).
  - Scannable QR codes linking directly to `${NEXT_PUBLIC_SITE_URL}/verify/${id}`.
  - Dynamic verification status: **Valid** (green check), **Revoked** (warning notice), **Invalid / Not Found** (red cross).
  - Protected with `noindex` robots meta tag.
- **Regal Navy & Gold Certificate Template**:
  - Pixel-perfect A4 Landscape aspect ratio (297mm × 210mm).
  - Premium typography (`Playfair Display`, `Great Vibes`, `Cormorant Garamond`, `Montserrat`).
  - Ornate double gold borders, filigree corner accents, and official starburst gold medallion seal.
  - Client-side A4 PDF generation via `html2canvas` and `jsPDF` (ensures web fonts are loaded prior to rendering).
- **Configurable Details**:
  - Organization name, signer name, and signer title configured in `config.js` and `src/config/site.ts`.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **Database & Auth**: Supabase (Postgres + Supabase Auth + Row Level Security)
- **QR Code**: `qrcode.react`
- **PDF Generation**: `html2canvas` + `jspdf`
- **Icons**: `lucide-react`

---

## 📋 Getting Started

### 1. Database Setup in Supabase

1. Open your [Supabase Dashboard](https://supabase.com/dashboard) and create a new project.
2. Navigate to the **SQL Editor** in the left sidebar.
3. Open [`supabase/schema.sql`](./supabase/schema.sql) in this repository, copy its contents, paste them into the SQL Editor, and click **Run**.
   - This creates the `profiles` and `certificates` tables, indexes, and all Row Level Security (RLS) policies.

### 2. Configure Environment Variables

Create a file named `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Important**: The `SUPABASE_SERVICE_ROLE_KEY` is kept server-side only and is never exposed to client browsers. Find it in your Supabase project under **Project Settings > API > service_role (secret)**.

### 3. Create the Initial Admin Account

1. In Supabase, navigate to **Authentication > Users** and click **Add user** (or sign up via the `/login` page if signups are enabled).
2. Once the user is created, go to the Supabase **SQL Editor** and promote their profile to `admin`:
   ```sql
   UPDATE public.profiles
   SET role = 'admin'
   WHERE email = 'your-admin-email@example.com';
   ```
3. Sign in at `http://localhost:3000/login` with this email and password. You will be automatically redirected to `/admin`.

---

## 💻 Running the App

### Development Mode
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm run start
```

---

## 🗂️ Project Structure

```
├── config.js                       # Central configuration for organization & signer details
├── supabase/
│   └── schema.sql                  # Complete SQL schema & RLS policies
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   ├── page.tsx            # Admin dashboard: search, revoke, copy verify link
│   │   │   ├── members/page.tsx    # Member creation & password reset
│   │   │   ├── new/page.tsx        # Issue new certificate
│   │   │   └── certificate/[id]/   # Admin certificate preview & PDF download
│   │   ├── api/
│   │   │   └── admin/              # Privileged admin API endpoints
│   │   ├── my-certificates/        # Member certificates listing & preview
│   │   ├── verify/[id]/            # Public mobile-friendly verification page
│   │   ├── login/page.tsx          # Unified authentication page with forgot password
│   │   └── reset-password/         # Set new password page
│   ├── components/
│   │   ├── Certificate.tsx         # A4 Landscape Navy & Gold certificate component
│   │   ├── CertificateDownloadButton.tsx # Client-side PDF exporter
│   │   └── Navbar.tsx              # Role-aware responsive navigation bar
│   ├── lib/
│   │   ├── id-generator.ts         # CERT-<YEAR>-XXXXXX unique generator with collision check
│   │   ├── pdf.ts                  # html2canvas + jsPDF capture utility
│   │   └── supabase/               # Browser, server, and service-role clients
│   └── middleware.ts               # Route protection & role-based redirects
```

---

## 🔒 Security & Route Protection

- **Middleware (`src/middleware.ts`)**:
  - `/admin/*` requires a signed-in user with `role = 'admin'`. Non-admins are redirected to `/my-certificates`.
  - `/my-certificates/*` requires authentication. Unauthenticated users are redirected to `/login`.
  - `/my-certificates/[id]` performs an exact database query matching `user_id = auth.uid()`; members cannot view other members' certificates even if they guess the ID.
- **Row Level Security (RLS)**:
  - Members can only `SELECT` records where `user_id = auth.uid()`.
  - Inserts and updates to certificates and members are restricted to admin callers or service role execution.
- **Public Verification (`/verify/[id]`)**:
  - Safe field projection only (`id`, `name`, `role`, `type`, `start_date`, `end_date`, `issued_at`, `revoked`).
  - No user emails, passwords, or unrelated data are ever exposed.
