# DocuVerity Website: Build Plan

> Hand this document to an AI coding assistant together with the current site code (`DocuVerity-main`) and `certificate-template.html`. Build exactly what is described.

## 1. Purpose

A new, professional, mobile-friendly website for DocuVerity. The public site presents the CVS (claim verification system) and will be linked in funding and grant application forms, so it must look credible and load fast on any device. A small private area lets the admin issue certificates and lets certificate holders download their own.

Two parts only:
1. **Public site**: the existing marketing content, redesigned. No content changes.
2. **Certificates**: one admin section (certificates only), a member download page, and a public verify page opened by QR code.

## 2. Ground Rules

- **Content is frozen.** Every heading, paragraph, label, table cell, button text and list item stays exactly as in the current `src/main.jsx` (navigation, hero, capability strip, capabilities, workflow, performance table and note, extraction modes, use cases, contact panel, footer). Move it into one file, `src/content.ts`, copied verbatim. Do not reword, shorten, add or remove copy.
- **Focus is the CVS.** The hero, workflow and capabilities sections lead the page. Nothing else competes with them.
- **Code is clean.** No unnecessary comments. No commented-out code, no TODOs, no explanatory comments on obvious code. Names must explain themselves. Comment only where a non-obvious reason would otherwise be lost, and keep it to one line.
- **Professional tone.** No placeholder text, lorem ipsum, demo data, emojis or decorative gimmicks anywhere in the shipped site.
- **Plain wording on certificates and the verify page.** No technical or security jargon (nothing about encryption, cryptography, hashing, credentials or security) in anything the user sees. The message is simply: the certificate is valid, and here are the person's details.
- **Mobile first.** Design for 360px wide first, then scale up.

## 3. Tech Stack

| Area | Choice |
|---|---|
| Framework | React 18 + Vite + TypeScript |
| Styling | Tailwind CSS 3 with theme tokens in `tailwind.config.ts` |
| Routing | `react-router-dom` |
| Icons | `lucide-react` (as today) |
| Database and auth | Supabase (Postgres, Auth, Row Level Security, one Edge Function) |
| Supabase client | `@supabase/supabase-js` |
| QR code | `qrcode.react` |
| PDF download | `html2canvas` + `jspdf`, A4 landscape |
| Lint / format | ESLint + Prettier |
| Hosting | Vercel, with `vercel.json` rewriting every path to `index.html` so `/verify/<id>` opens directly from a QR scan |

Fonts are self-hosted (`@fontsource/dm-sans`, `@fontsource/manrope`) instead of loaded from Google, for speed and privacy.

## 4. Project Structure

```
src/
  main.tsx
  App.tsx                    routes
  content.ts                 all public copy, verbatim
  styles/index.css           Tailwind layers and a few global rules
  lib/
    supabase.ts
    certificateId.ts
    pdf.ts
  components/
    layout/                  Header, Footer, MobileNav, Container
    site/                    Hero, WorkflowPanel, CapabilityStrip, Capabilities,
                             Workflow, Performance, ExtractionModes, UseCases, Contact
    certificates/            Certificate, CertificateCard, CertificateForm, CertificateTable
    ui/                      Button, Card, SectionHeading, StatusBadge
  pages/
    Home.tsx
    Login.tsx
    ResetPassword.tsx
    MyCertificates.tsx
    Verify.tsx
    admin/Certificates.tsx
  auth/                      AuthProvider, ProtectedRoute
supabase/
  migrations/                tables, RLS, verify function
  functions/issue-certificate/
```

## 5. Routes

| Route | Access | Purpose |
|---|---|---|
| `/` | public | The marketing site |
| `/verify/:id` | public | Shows whether a certificate is valid, with the holder's details (opened by QR scan) |
| `/login` | public | Email + password, "Forgot password?" |
| `/reset-password` | public | Set a new password |
| `/my-certificates` | member | Own certificates only, view and download |
| `/admin` | admin | **Certificates only** (the single admin section) |

The main navigation stays exactly as it is today. The only addition is a small "Login" link in the footer. After login, admin goes to `/admin` and members go to `/my-certificates`.

## 6. Public Site: Design Specification

Keep the existing brand (see section 7) and improve layout, spacing, hierarchy and polish. Sections appear in the current order with the current anchors (`#home`, `#capabilities`, `#workflow`, `#performance`, `#extraction`, `#use-cases`, `#contact`).

**Overall**
- Sticky header, 72px on desktop and 64px on mobile, with a thin bottom border and a subtle blur.
- Consistent section rhythm: 96px vertical padding on desktop, 56px on mobile.
- One content width (max 1160px) with 20px side gutters on mobile.
- Subtle entrance animation on scroll (fade and 12px rise, once per element). Respect `prefers-reduced-motion`.
- Hover and focus states on every interactive element; visible focus ring.

**Hero** (dark `#061847` background, soft blue radial glow)
- Desktop: two columns, copy left, workflow panel right.
- Mobile: one column, copy first, panel below; headline about 36px; the two buttons stack full width.
- Assurance items wrap in a tidy row (desktop) or stack (mobile).

**Capability strip**: 4 columns on desktop, 2x2 on mobile, with thin dividers.

**Capabilities**: 3-column card grid on desktop, 2 on tablet, 1 on mobile. Cards have an icon tile, title, text, and a gentle lift on hover.

**Workflow**: 5 steps in a row with connecting line on desktop; vertical timeline on mobile (icon and step number on the left, text on the right).

**Performance**: comparison table on desktop. Below 640px, convert each row into a stacked card (Measure as title, then "Manual verification" and "DocuVerity software-based verification" as labelled lines). No horizontal scrolling anywhere on the page. The tested-results note sits under it in its own panel.

**Extraction modes**: two cards side by side on desktop, stacked on mobile.

**Use cases**: 4 columns, 2 on tablet, 1 on mobile. The centred "Discuss your workflow" button stays below.

**Contact**: one panel with the heading and the button; stacks on mobile with a full-width button.

**Footer**: dark, three columns on desktop, stacked on mobile.

**Mobile requirements for the whole site**
- Tested at 360, 390, 430, 768, 1024 and 1440px widths.
- Tap targets at least 44x44px; body text at least 16px on mobile for readable paragraphs.
- Mobile menu is a full-width drawer under the header: closes on link tap, on Escape and on outside tap; locks body scroll while open; focus is trapped inside while open.
- No layout shift: reserve image and icon sizes.

## 7. Design Tokens (keep the current brand)

Fonts: **Manrope** for headings and brand (weights 600 to 800, letter-spacing about -0.035em), **DM Sans** for body (400 to 700).

| Token | Value | Use |
|---|---|---|
| `ink` | `#101B36` | main text |
| `muted` | `#465571` | secondary text |
| `line` | `#DCE5F5` | borders |
| `soft` | `#F3F7FF` | light panels |
| `brand` | `#082B78` | primary blue (logo tile) |
| `brand-deep` | `#061847` | hero and footer background |
| `brand-mid` | `#1749B5` | icons, links, eyebrows |
| `accent` | `#2563EB` | primary button |
| `accent-pale` | `#EAF1FF` | pale fills |
| `navy` | `#0b1f38` | browser theme color |
| `success` | `#16A34A` / `#E8F7EE` | valid certificate |
| `warning` | `#B45309` / `#FEF3C7` | revoked certificate |
| `danger` | `#B91C1C` / `#FEE2E2` | invalid certificate |

Shape: buttons 8px radius, 13px to 14px text, weight 700; cards 12px radius, 1px `line` border, soft blue shadow (`0 12px 36px rgba(16,42,76,.07)`). The logo is the lucide `ShieldCheck` in a rounded square.

## 8. Certificates

### 8.1 Certificate design
Use `certificate-template.html` as the exact visual reference: A4 landscape (297mm x 210mm), dark `#061847` side band with the shield logo and "DocuVerity", white page, Manrope and DM Sans, blue accent.

The certificate contains only: the title ("Certificate of <type>"), "This certificate is proudly presented to", the recipient's name, one sentence with role and dates, the signer name and title, the QR code with the certificate ID and the words "Scan to verify". Nothing else. No badges, seals, security wording, technical terms or extra labels.

Build it as `<Certificate />` with props: name, role, type, startDate, endDate, id, signerName, signerTitle. Signer name and title live in `src/lib/certificateConfig.ts`. The QR code (`qrcode.react`, level H, `#082B78` on white) encodes `${VITE_SITE_URL}/verify/${id}`.

Animation (screen only): the page fades and scales in, then the title, accent line, name, description and footer rise in one after another (about 1 second in total), and the side band's thin circles drift slowly. All animation is switched off for printing and for PDF capture (add a `static` class during capture), and for visitors who prefer reduced motion.

### 8.2 Admin: one page, certificates only (`/admin`)
- Table of all certificates: ID, recipient, role, type, issued date, status.
- Search by name, email or ID.
- **Issue certificate** button opens a form: recipient full name, recipient email, role, type (dropdown: Completion, Internship, Appreciation, Employment), start date, end date.
  - If no account exists for that email, the `issue-certificate` Edge Function creates one with a generated temporary password and shows it once for the admin to share. If one exists, the certificate is attached to it.
- Row actions: View, Download PDF, Copy verify link, Revoke / Restore.
- On mobile, table rows become cards. The Issue form opens as a full-screen sheet.
- No other admin pages, menus or settings.

### 8.3 Member page (`/my-certificates`)
- Shows only the logged-in person's certificates as cards: role, type, issued date, status, with "View" and "Download PDF".
- Revoked certificates show "Revoked" and cannot be downloaded.
- Empty state: "No certificates issued yet."
- Preview scales to fit the screen on mobile; the PDF is always generated at full A4 size.

### 8.4 Public verify page (`/verify/:id`)
Reference: `verify-page-preview.html`. No login. Dark DocuVerity header, then one card. It answers a single question: is this certificate valid, and whose is it.
- **Valid:** green circle with a check mark, the heading "Valid Certificate", then these rows only: Name, Role, Type, Period, Issued, Certificate ID.
- **Revoked:** amber, "Certificate Revoked", "This certificate is no longer valid.", and the same rows.
- **Not found:** red, "Certificate Not Found", "No record matches this certificate.", no rows.
- A single "Go to docuverity.me" link below the card. No explanations, security wording, technical terms or extra text anywhere on the page.
- `noindex`, and it must read well at 360px (rows stack label above value on small screens).

Animation: the card rises in; the status circle pops in and the check mark draws itself, with a soft pulse ring on the valid state; the heading and each row then fade up one after another. Total under about 1.2 seconds. Reduced-motion visitors see everything instantly.

### 8.5 PDF
`html2canvas` at scale 2 to 3 then `jsPDF` A4 landscape, file name `<Name>-<ID>.pdf`. Wait for `document.fonts.ready` first. Render the certificate off-screen at full size for capture so phones produce the same PDF as desktops.

## 9. Supabase

### 9.1 Tables
**`profiles`**: `id uuid` (primary key, equals `auth.users.id`), `full_name text`, `email text`, `role text` (`'admin'` or `'member'`, default `'member'`), `created_at timestamptz`.

**`certificates`**: `id text` (primary key, `CERT-<YEAR>-<6 random A-Z0-9>` generated with `crypto.getRandomValues`), `user_id uuid` (references `profiles.id`), `name text`, `role text`, `type text`, `start_date date`, `end_date date`, `issued_at timestamptz default now()`, `revoked boolean default false`.

The single admin is created manually in Supabase and given `role = 'admin'`.

### 9.2 Row Level Security (on for both tables)
- Admin: full access.
- Member: read own profile; read only certificates where `user_id = auth.uid()`; no writes.
- Anonymous: no direct access to either table.

### 9.3 Public verification
A `security definer` function `verify_certificate(cert_id text)`, callable by `anon`, returns only name, role, type, start_date, end_date, issued_at and revoked. It never returns `user_id` or email, and the public can never list certificates.

### 9.4 Edge Function `issue-certificate`
Runs with the service-role key (kept only in function secrets). It first confirms the caller is an admin, then creates or finds the user, inserts the `profiles` row if new, generates a unique certificate ID (retrying on collision), inserts the certificate, and returns the ID and any temporary password.

### 9.5 Auth
Email and password only; public sign-up disabled; password reset by email with redirect URLs set to the live domain.

## 10. Environment Variables
```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_SITE_URL=https://www.docuverity.me
```
The service-role key exists only as a Supabase function secret, never in frontend code or the repository.

## 11. Quality Requirements

**Performance**: Lighthouse mobile score of 90 or higher for Performance, Accessibility, Best Practices and SEO on `/`. Self-hosted fonts with `font-display: swap`, lazy-load the certificate and PDF libraries (only on certificate pages), no large images.

**Accessibility**: semantic landmarks, one `h1` per page, labelled form fields with visible errors, colour contrast AA, keyboard navigable, tables with proper headers.

**SEO and sharing**: unique title and meta description (use the existing title and description text), canonical URL, Open Graph and Twitter tags with a simple branded share image, favicon set, `robots.txt`, `sitemap.xml` listing `/` only. `noindex` on every route except `/`.

**Security**: HTTPS only, security headers via `vercel.json` (CSP, X-Content-Type-Options, Referrer-Policy, frame-ancestors none), RLS verified with a member account, no secrets in the repository.

**Code**: TypeScript strict mode, ESLint and Prettier passing, no unused code, no unnecessary comments.

## 12. Build Order

1. Scaffold Vite + React + TypeScript + Tailwind, tokens, self-hosted fonts, routing, `vercel.json`.
2. Move all copy verbatim into `content.ts`; diff it against the old `main.jsx` to confirm nothing changed.
3. Header, mobile drawer, footer.
4. Build the public sections in order (hero, strip, capabilities, workflow, performance, extraction, use cases, contact), checking each at 360px and 1440px.
5. Polish: spacing, motion, hover and focus states, SEO tags, share image, favicon.
6. Supabase: tables, RLS, `verify_certificate`, admin user.
7. Login, session, `ProtectedRoute`, password reset.
8. `<Certificate />` with QR, PDF export.
9. Edge Function and the admin Certificates page.
10. Member page and public verify page.
11. Run the quality checks in section 11 and the checklist below.
12. Deploy to Vercel, set environment variables, set Supabase auth redirect URLs to `https://www.docuverity.me`.

## 13. Acceptance Checklist

- [ ] Public copy matches the old site word for word (diff of `content.ts` against `main.jsx` is clean)
- [ ] No horizontal scroll at 360px on any page
- [ ] Mobile menu, comparison cards, workflow timeline and admin cards all work on a phone
- [ ] Lighthouse mobile 90+ on all four categories for `/`
- [ ] Admin area contains certificates only
- [ ] A member sees and downloads only their own certificates (tested with two accounts and by editing URLs)
- [ ] The public cannot read the tables, only look up one ID through `verify_certificate`
- [ ] Scanning the QR code on a phone opens `/verify/<id>` and shows the correct status; opening that URL directly does not 404
- [ ] Revoked certificate shows as revoked and cannot be downloaded
- [ ] PDF is A4 landscape and matches the template, from both desktop and phone, with no animation artefacts
- [ ] Certificate and verify page show no technical or security wording, only the details listed in 8.1 and 8.4
- [ ] Animations play smoothly on a mid-range phone and are disabled for reduced-motion users
- [ ] No service-role key in the frontend or repository
- [ ] No unnecessary comments, commented-out code or TODOs anywhere

## 14. Out of Scope

Rewriting or adding marketing copy, a blog, multiple admin pages or roles, public sign-up, bulk certificate upload, certificate emailing, payment features, analytics dashboards.