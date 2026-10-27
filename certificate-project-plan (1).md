# Project Plan: DocuVerity Certificate Generator + QR Verification

> Give this whole document to an AI coding assistant, together with the existing website code (`DocuVerity-main`) and `certificate-template.html`. Build exactly what is described. Keep it simple.

## 1. Goal
Add a certificate system **inside the existing DocuVerity website** (same repo, same look). Two kinds of logged-in users:
- **Admin (owner):** creates member accounts and certificates, manages everything.
- **Member (intern / employee):** logs in with their own email + password and can view and download **only their own** certificate(s) as a PDF.

Every certificate has a unique ID and a QR code. Scanning the QR opens a public page on `https://www.docuverity.me/verify/<id>` that says whether the certificate is valid and shows its details.

## 2. Tech Stack (use what the site already uses; do not switch frameworks)
The existing site (`DocuVerity-main`) is **React 18 + Vite 6 + Tailwind 3 + lucide-react**, a single landing page in `src/main.jsx` with all styling in `src/styles.css`. Keep all of that and add:
- **Routing:** `react-router-dom` (the landing page stays at `/`, everything below is a new route)
- **Database + Auth:** Supabase (`@supabase/supabase-js`), Postgres + email/password auth
- **Server-side logic:** Supabase Edge Function (only for creating member accounts, see section 6)
- **QR code:** `qrcode.react`
- **PDF download:** `html2canvas` + `jspdf` (client-side, A4 landscape)
- **Hosting:** Vercel, with a `vercel.json` rewrite sending all paths to `index.html` (needed so `/verify/<id>` works when opened directly from a QR scan)

There is no Next.js and no custom Node backend. The service-role key must never be in the browser code.

## 2b. Branding / Theme (taken from the site's real code, reuse exactly)
Everything new (login, member pages, admin pages, verify page, certificate) must look like part of the existing site. **Reuse the existing CSS variables and classes** in `src/styles.css` (`.container`, `.site-header`, `.brand`, `.button`, `.button-primary`, `.capability-card`, `.eyebrow`, `.section-heading`, `.site-footer`, etc.) instead of inventing new ones. Reuse the existing header and footer and the `BrandMark` component (lucide `ShieldCheck` in a rounded square).

**Fonts** (already loaded in `styles.css`): `DM Sans` (body, weights 400-700) and `Manrope` (headings and brand, weights 400-800). Headings use Manrope 800 with negative letter-spacing (about -0.035em).

**Colors** (CSS variables already in `:root`):
| Variable | Value | Use |
|---|---|---|
| `--ink` | `#101B36` | main text |
| `--muted` | `#465571` | secondary text |
| `--line` | `#DCE5F5` | borders |
| `--soft` | `#F3F7FF` | light panels |
| `--forest` | `#082B78` | primary brand blue (logo tile, header button) |
| `--forest-deep` | `#061847` | hero and footer dark background |
| `--forest-mid` | `#1749B5` | icons, links, eyebrow text |
| `--sage` | `#E7EEFF` | pale blue fills |
| `--copper` | `#2563EB` | accent / primary button |
| `--copper-pale` | `#EAF1FF` | pale accent fill |
| Tailwind `navy` | `#0b1f38` | theme-color meta |
| Tailwind `bluebrand` | `#2676e8` | extra blue |

**Style rules to copy:** buttons are 8px radius, 13px, weight 700, primary button `#2563EB` with a soft blue shadow; cards are 11-12px radius with a `1px solid #DCE5F5` border and a small lift on hover; sections use generous padding (88px); container width `min(1160px, 100% - 48px)`; respect `prefers-reduced-motion`.

Status colors for the verify page: **valid** uses green (add `#16A34A` / pale `#E8F7EE`), **revoked** amber, **invalid** red. These are the only colors not already in the theme.

The provided `certificate-template.html` already follows this theme (dark `#061847` side band with the shield logo, white page, Manrope and DM Sans, blue accent).

## 3. Pages (new routes)
| Route | Access | Purpose |
|---|---|---|
| `/` | public | The existing landing page (unchanged). Add a "Login" link in the header. |
| `/login` | public | Single login page for admin and members, with "Forgot password?" |
| `/reset-password` | public | Set a new password via Supabase email link |
| `/my-certificates` | member | List of the member's own certificates, each with View and Download PDF |
| `/my-certificates/:id` | member (owner only) | Preview own certificate + "Download PDF" |
| `/admin` | admin only | List all certificates (search, revoke, view, download) |
| `/admin/members` | admin only | List members, create a member, reset a member's password |
| `/admin/new` | admin only | Form to create a certificate for a member |
| `/admin/certificate/:id` | admin only | Preview certificate + "Download PDF" |
| `/verify/:id` | **public** | Shows Valid / Invalid / Revoked |

After login, redirect by role: admin goes to `/admin`, member goes to `/my-certificates`.
Use a `ProtectedRoute` component that checks the session and the `role` in `profiles`. A member must never be able to open `/admin/*`, and must never see another member's certificate (the database rules in section 4 enforce this, not just the UI).

## 4. Database (Supabase)

### Table `profiles` (one row per user, linked to Supabase Auth)
| Column | Type | Notes |
|---|---|---|
| `id` | uuid, primary key | Same as `auth.users.id` |
| `full_name` | text | |
| `email` | text | |
| `role` | text | `'admin'` or `'member'` (default `'member'`) |
| `created_at` | timestamptz | default `now()` |

The single admin account is created manually in Supabase and its profile `role` set to `'admin'`.

### Table `certificates`
| Column | Type | Notes |
|---|---|---|
| `id` | text, primary key | Public ID, e.g. `CERT-2026-A7K9Q2` (random, not sequential) |
| `user_id` | uuid | Foreign key to `profiles.id` (the owner) |
| `name` | text | Name printed on the certificate (copied from profile, editable) |
| `role` | text | e.g. "Web Developer Intern" |
| `type` | text | e.g. "Completion", "Appreciation", "Internship" |
| `start_date` | date | optional |
| `end_date` | date | optional |
| `issued_at` | timestamptz | default `now()` |
| `revoked` | boolean | default `false` |

### Row Level Security (turn RLS on for both tables)
- **Admin** (profile role is admin): full access to both tables.
- **Member:** can read their own profile, and read only `certificates` where `user_id = auth.uid()`. No insert, update or delete.
- **Public verify:** do NOT open the table to the public. Create a Postgres function `verify_certificate(cert_id text)` marked `security definer`, callable by the `anon` role, which returns only: name, role, type, start_date, end_date, issued_at, revoked, and nothing else (no user_id, no email). The verify page calls this with `supabase.rpc('verify_certificate', { cert_id })`. The public therefore can look up one certificate by its ID but can never list the table.

## 5. ID Generation
Format: `CERT-<YEAR>-<6 random uppercase letters/digits>`. Generate with `crypto.getRandomValues` (not `Math.random`). If the insert fails because the ID already exists, retry with a new one.

## 6. Admin: Create Member (`/admin/members`)
Creating a login needs the Supabase service-role key, which must stay on the server, so use a **Supabase Edge Function** `create-member`:
1. Admin form: Full name, Email, Temporary password (or "generate for me").
2. The form calls the Edge Function with the admin's session token. The function first checks the caller is an admin (reads their `profiles.role`), and rejects otherwise.
3. The function calls `auth.admin.createUser` (email already confirmed) and inserts the `profiles` row with role `'member'`.
4. Admin copies the login details (site link, email, temp password) to share with the person.
5. Same function pattern for "reset member password".
6. Members can also change their password with "Forgot password?" on the login page.

## 7. Admin: Create Certificate (`/admin/new`)
1. Fields: Member (dropdown of existing members, with a "Create new member" shortcut), Name on certificate (prefilled), Role (required), Type (dropdown), Start date, End date.
2. On submit: generate ID, insert into `certificates` with the member's `user_id`, redirect to `/admin/certificate/:id`.
3. It is instantly visible on that member's `/my-certificates` page.

## 8. Member Experience (`/my-certificates`)
- Greeting with their name, then cards (use the existing `.capability-card` style) for each of their certificates: role, type, issued date, status.
- Each card has "View" and "Download PDF" buttons.
- If revoked: show "Revoked" and disable download.
- If none: "No certificates issued yet."
- Logout button in the header.

## 9. Certificate Component
- Convert `certificate-template.html` into a React component `<Certificate data={...} />` (props: name, role, type, startDate, endDate, issuedAt, id, signerName, signerTitle). Keep the design, sizes (A4 landscape, 297mm x 210mm), fonts and colors exactly as in the template. Admin and member pages use the same component.
- QR code (`qrcode.react`) encodes `${import.meta.env.VITE_SITE_URL}/verify/${id}`, dark blue `#082B78` on white, error correction level H. Show the ID as text beside it.
- Keep org name, signer name and signer title in one config file (`src/certificateConfig.js`).
- Use the existing `BrandMark` look (shield icon) for the logo.

## 10. PDF Download (admin and member)
- "Download PDF" captures the certificate element with `html2canvas` (scale 2 to 3) and saves it with `jsPDF` as A4 landscape.
- Filename: `<Name>-<ID>.pdf`.
- Wait for fonts (`document.fonts.ready`) before capturing.
- The certificate must render at its real size even on a phone (render it off-screen at full size for capture, or scale it only for display).

## 11. Verify Page (`/verify/:id`)
Public, mobile-friendly (people scan with phones), no login. Reuse the site's header, footer, `.container` and card styles. Calls `verify_certificate` (section 4).
- **Found, not revoked:** big green check, "Valid Certificate", then name, role, type, dates, issued date, certificate ID, and the line "Issued by DocuVerity".
- **Found, revoked:** amber warning, "This certificate has been revoked."
- **Not found:** red cross, "Invalid certificate. No record found."
- Add `<meta name="robots" content="noindex">` on this route.

## 12. Admin List (`/admin`)
- Table (reuse the `.comparison-table` look): ID, member name, role, type, issued date, status.
- Search by name or ID.
- Actions per row: View/Download, Revoke / Un-revoke, Copy verify link.

## 13. Environment Variables (Vite)
```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_SITE_URL=https://www.docuverity.me
```
The service-role key lives only inside the Supabase Edge Function's secrets. Never put it in a `VITE_` variable.

## 14. Build Order (do step by step, test each)
1. Add `react-router-dom`, keep the landing page working at `/`. Add `vercel.json` SPA rewrite.
2. Create the Supabase project, tables, RLS rules and the `verify_certificate` function.
3. Login page, session handling, role-based redirect, `ProtectedRoute`.
4. Edge Function `create-member` + admin Members page.
5. Admin create-certificate form and ID generation.
6. `<Certificate />` component from the template, with QR code.
7. PDF download.
8. Member page `/my-certificates`.
9. Public verify page.
10. Admin list with search and revoke.
11. Forgot / reset password flow.
12. Deploy to Vercel, add env vars, set the Supabase auth redirect URLs to the live domain, confirm `www.docuverity.me` is the live URL.
13. Test everything (checklist below).

## 15. Out of Scope (do NOT build now)
Multiple admins, payments, emailing certificates, bulk CSV upload, multiple certificate templates, public sign-up (only the admin creates accounts). Do not redesign the existing landing page.

## 16. Acceptance Checklist
- [ ] New pages visually match the existing site (same fonts, colors, header, footer, buttons)
- [ ] Only the admin can create members and certificates
- [ ] A member can log in and see/download only their own certificates
- [ ] A member cannot open `/admin/*` or another member's certificate (test by changing the URL)
- [ ] The public cannot list or read the `certificates` table directly, only look up one ID through `verify_certificate`
- [ ] Every certificate has a unique, hard-to-guess ID
- [ ] PDF is A4 landscape and looks like the template
- [ ] The QR code opens `/verify/<id>` on the live domain, and opening that URL directly works (no 404)
- [ ] Verify page works on mobile without login
- [ ] Revoked and invalid IDs show the correct message, and a revoked certificate cannot be downloaded by the member
- [ ] Forgot-password email works
- [ ] No service-role key anywhere in the frontend code or repo
