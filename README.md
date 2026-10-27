# DocuVerity - Automotive Verification Platform & Certificate System

An integrated, enterprise-grade web application combining the **DocuVerity** platform with an end-to-end cryptographic certificate issuance, management, and instant mobile QR verification system.

---

## 🚀 Key Features

- **Full Landing Page**: The complete DocuVerity landing page at `/` with navigation to Capabilities, Workflow, Performance, Use Cases, and Member Portal.
- **Role-Based Access Control**:
  - **Admin**: Create and manage member accounts, issue certificates, toggle revocations, search records.
  - **Member**: Access authenticated portal (`/my-certificates`), view credentials, and download print-ready A4 PDFs.
  - **Public Verification**: Mobile-friendly `/verify/:id` route showing dynamic **Valid** (green check), **Revoked** (amber warning), or **Invalid** (red cross) status.
- **Privacy & Security**:
  - Protected with `verify_certificate(cert_id)` Postgres RPC function marked `SECURITY DEFINER`. Public callers cannot list or query the `certificates` table directly.
  - Route protection via `<ProtectedRoute>` checking session and role.
  - No secret keys in frontend client code.
- **DocuVerity A4 Landscape Certificate**:
  - Pixel-perfect A4 Landscape (`297mm × 210mm`).
  - Dark `#061847` side band with the official shield `BrandMark`.
  - Clean white page with Manrope & DM Sans typography and blue accents (`#082B78`, `#2563EB`).
  - Scannable QR code (`qrcode.react`) with error level H encoding `${VITE_SITE_URL}/verify/${id}`.
  - Client-side high-resolution PDF generation with `html2canvas` (scale 2.5) + `jspdf` (`<Name>-<ID>.pdf`).
- **Supabase Edge Function (`create-member`)**:
  - Securely provisions auth member accounts and resets passwords using the service-role key on the server.

---

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite 6 + Tailwind CSS 3
- **Routing**: `react-router-dom`
- **Database & Auth**: Supabase (Postgres + Supabase Auth + Row Level Security)
- **Serverless**: Supabase Edge Function (`create-member`)
- **QR Codes**: `qrcode.react`
- **PDF Generation**: `html2canvas` + `jspdf`
- **Icons**: `lucide-react`
- **Hosting**: Vercel (with `vercel.json` SPA rewrite)

---

## 📋 Database & Edge Function Setup

### 1. Execute SQL Schema in Supabase
1. Open your [Supabase Dashboard](https://supabase.com/dashboard) and navigate to **SQL Editor**.
2. Run the script from [`supabase/schema.sql`](./supabase/schema.sql).
3. This creates:
   - `profiles` table with RLS
   - `certificates` table with RLS
   - `verify_certificate(cert_id)` function for public verification

### 2. Deploy Supabase Edge Function
Deploy the `create-member` function from [`supabase/functions/create-member`](./supabase/functions/create-member):
```bash
supabase functions deploy create-member
```

### 3. Environment Variables
Create `.env.local` in the project root:
```env
VITE_SUPABASE_URL=https://<your-project-id>.supabase.co
VITE_SUPABASE_ANON_KEY=<your-anon-public-key>
VITE_SITE_URL=https://www.docuverity.me
```

---

## 💻 Local Development

```bash
# Start dev server
npm run dev

# Production build
npm run build
npm run preview
```
