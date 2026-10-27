# Project Plan: Certificate Generator + QR Verification Website

> Give this whole document to an AI coding assistant. Build exactly what is described. Keep it simple.

## 1. Goal
A website with two types of logged-in users:
- **Admin (the owner):** creates member accounts and certificates, manages everything.
- **Member (intern / employee):** logs in with their own email + password and can view and download **only their own** certificate(s) as a PDF.

Every certificate has a unique ID and a QR code. Scanning the QR opens a public page on the same website that says whether the certificate is valid and shows its details.

## 2. Tech Stack (do not change)
- **Framework:** Next.js (App Router) with JavaScript or TypeScript
- **Styling:** Tailwind CSS
- **Database + Auth:** Supabase (Postgres + Supabase Auth, email/password)
- **QR code:** `qrcode.react` (or `qrcode` npm package)
- **PDF download:** `html2canvas` + `jspdf` (client-side). Output: A4 landscape.
- **Hosting:** Vercel

## 3. Pages
| Route | Access | Purpose |
|---|---|---|
| `/login` | public | Single login page for admin and members (email + password), with "Forgot password?" |
| `/reset-password` | public | Set a new password via Supabase email link |
| `/my-certificates` | member | List of the member's own certificates, each with View and Download PDF |
| `/my-certificates/[id]` | member (owner only) | Preview own certificate + "Download PDF" button |
| `/admin` | admin only | List all certificates (search, revoke, view, download) |
| `/admin/members` | admin only | List members, create a new member, reset a member's password |
| `/admin/new` | admin only | Form to create a certificate for a member |
| `/admin/certificate/[id]` | admin only | Preview certificate + "Download PDF" button |
| `/verify/[id]` | **public** | Shows Valid / Invalid / Revoked |

After login, redirect by role: admin goes to `/admin`, member goes to `/my-certificates`.
Protect routes with middleware. A member must never be able to open `/admin/*`, and must never see another member's certificate (even by guessing the URL).

## 4. Database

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
| `id` | text, primary key | Public certificate ID, e.g. `CERT-2026-A7K9Q2` (random, not sequential) |
| `user_id` | uuid | Foreign key to `profiles.id` (the owner) |
| `name` | text | Name printed on the certificate (copied from the profile, editable) |
| `role` | text | e.g. "Web Developer Intern" |
| `type` | text | e.g. "Completion", "Appreciation", "Internship" |
| `start_date` | date | optional |
| `end_date` | date | optional |
| `issued_at` | timestamptz | default `now()` |
| `revoked` | boolean | default `false` |

### Row Level Security
- **Admin:** full access to both tables.
- **Member:** can read their own profile, and can read only `certificates` where `user_id = auth.uid()`. No insert/update/delete.
- **Public verify:** do the lookup by id through a server-side route using the service role key, returning only the safe fields (name, role, type, dates, issued date, revoked). The public must not be able to list the table.

## 5. ID Generation
Format: `CERT-<YEAR>-<6 random uppercase letters/digits>`. Generate on the server when creating. Check that it is unique (retry on collision).

## 6. Admin: Create Member (`/admin/members`)
1. Form: Full name, Email, Temporary password (or "generate for me").
2. A server route calls Supabase Admin API (service role key) `auth.admin.createUser` with the email and password, with email already confirmed, then inserts the `profiles` row with role `'member'`.
3. Admin copies the login details (site link, email, temp password) to share with the person.
4. Admin can reset a member's password from the same page.
5. Members can change their password themselves using "Forgot password?" on the login page.

## 7. Admin: Create Certificate (`/admin/new`)
1. Form fields: Member (dropdown of existing members, with a "Create new member" shortcut), Name on certificate (prefilled from member), Role (required), Type (dropdown), Start date, End date.
2. On submit: generate ID, insert into DB with the member's `user_id`, redirect to `/admin/certificate/[id]`.
3. The certificate is now instantly visible in that member's `/my-certificates` page.

## 8. Member Experience (`/my-certificates`)
- Simple page: greeting with their name, then cards for each of their certificates (role, type, issued date, status).
- Each card has "View" and "Download PDF".
- If the certificate is revoked, show "Revoked" and disable the download.
- If they have none yet, show "No certificates issued yet."
- Logout button.

## 9. Certificate Template
- Use the provided `certificate-template.html` as the visual design (navy + gold, A4 landscape 297mm x 210mm, fonts: Playfair Display, Great Vibes, Cormorant Garamond, Montserrat).
- Convert it into a React component `<Certificate data={...} />` that receives name, role, type, dates, id, and signer name from props. Admin and member pages use the same component.
- The QR code encodes: `${NEXT_PUBLIC_SITE_URL}/verify/${id}`
- Show the certificate ID as text under the QR code.
- Keep org name, signer name and signer title configurable in one config file (`config.js`).

## 10. PDF Download (used by admin and member)
- A button "Download PDF" captures the certificate element with `html2canvas` (scale 2-3 for sharpness) and saves it with `jsPDF` as A4 landscape.
- Filename: `<Name>-<ID>.pdf`.
- Make sure web fonts are loaded before capture.

## 11. Verify Page (`/verify/[id]`)
Public page, mobile-friendly (people scan with phones). No login needed. Server-side lookup by id.
- **Found, not revoked:** big green check, "Valid Certificate", then name, role, type, dates, issued date, certificate ID.
- **Found, revoked:** red/orange warning, "This certificate has been revoked."
- **Not found:** red cross, "Invalid certificate. No record found."
- Do not show any other data. Add `noindex` meta tag.

## 12. Admin List (`/admin`)
- Table: ID, member name, role, type, issued date, status.
- Search by name or ID.
- Actions per row: View/Download, Revoke / Un-revoke, Copy verify link.

## 13. Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=      # server only, never exposed to the browser
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## 14. Build Order (do step by step, test each)
1. Create Next.js + Tailwind project, connect Supabase.
2. Create `profiles` and `certificates` tables and security rules.
3. Login page, role-based redirect, route protection (middleware).
4. Admin: create member (server route using service role key).
5. Admin: create-certificate form and ID generation.
6. Certificate component (from the template) with QR code.
7. PDF download.
8. Member page `/my-certificates` showing only their own certificates.
9. Public verify page.
10. Admin list with search and revoke.
11. Forgot/reset password flow.
12. Deploy to Vercel, add env vars, connect custom domain, set `NEXT_PUBLIC_SITE_URL`, set Supabase auth redirect URLs to the live domain.
13. Test everything (see checklist).

## 15. Out of Scope (do NOT build now)
Multiple admins, payments, email sending of certificates, bulk CSV upload, multiple templates, public sign-up (only the admin creates accounts).

## 16. Acceptance Checklist
- [ ] Only the admin can create members and certificates
- [ ] A member can log in with their own credentials and see/download only their own certificates
- [ ] A member cannot open `/admin/*` or another member's certificate (test by changing the URL)
- [ ] Every certificate has a unique, hard-to-guess ID
- [ ] PDF is A4 landscape and looks like the template
- [ ] The QR code opens `/verify/<id>` on the live domain
- [ ] Verify page works on mobile without login
- [ ] Revoked and invalid IDs show the correct message, and a revoked certificate cannot be downloaded by the member
- [ ] Forgot-password email works
