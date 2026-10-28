-- ============================================================
-- DocuVerity Supabase Database Schema & Security Setup
-- Run this script in your Supabase project:
-- Dashboard -> SQL Editor -> New Query -> Run
-- ============================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('admin', 'member')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 3. Certificates Table
CREATE TABLE IF NOT EXISTS public.certificates (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'Completion',
  start_date DATE,
  end_date DATE,
  issued_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  revoked BOOLEAN NOT NULL DEFAULT false,
  issuer_name TEXT,
  issuer_title TEXT,
  issuer_email TEXT
);

-- In case public.certificates already exists, add columns safely
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS issuer_name TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS issuer_title TEXT;
ALTER TABLE public.certificates ADD COLUMN IF NOT EXISTS issuer_email TEXT;

-- Indexes for fast query performance
CREATE INDEX IF NOT EXISTS idx_certificates_user_id ON public.certificates(user_id);
CREATE INDEX IF NOT EXISTS idx_certificates_issued_at ON public.certificates(issued_at DESC);
CREATE INDEX IF NOT EXISTS idx_certificates_revoked ON public.certificates(revoked);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;

-- Helper function to check if caller is an admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 5. Profiles RLS Policies
DROP POLICY IF EXISTS "Users can read own profile" ON public.profiles;
CREATE POLICY "Users can read own profile"
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Admins have full access to profiles" ON public.profiles;
CREATE POLICY "Admins have full access to profiles"
  ON public.profiles
  FOR ALL
  TO authenticated
  USING (public.is_admin());

-- 6. Certificates RLS Policies
DROP POLICY IF EXISTS "Members read own certificates" ON public.certificates;
CREATE POLICY "Members read own certificates"
  ON public.certificates
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Admins full access on certificates" ON public.certificates;
CREATE POLICY "Admins full access on certificates"
  ON public.certificates
  FOR ALL
  TO authenticated
  USING (public.is_admin());

-- 7. Public Verification Function (RPC)
CREATE OR REPLACE FUNCTION public.verify_certificate(cert_id TEXT)
RETURNS TABLE (
  id TEXT,
  name TEXT,
  role TEXT,
  type TEXT,
  start_date DATE,
  end_date DATE,
  issued_at TIMESTAMPTZ,
  revoked BOOLEAN,
  issuer_name TEXT,
  issuer_title TEXT
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    c.id,
    c.name,
    c.role,
    c.type,
    c.start_date,
    c.end_date,
    c.issued_at,
    c.revoked,
    c.issuer_name,
    c.issuer_title
  FROM public.certificates c
  WHERE c.id = cert_id
  LIMIT 1;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

GRANT EXECUTE ON FUNCTION public.verify_certificate(TEXT) TO anon, authenticated;

-- 8. Auto-create Profile Trigger when a user is created in Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'role', 'member')
  )
  ON CONFLICT (id) DO UPDATE
  SET full_name = EXCLUDED.full_name,
      email = EXCLUDED.email;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 9. Employees & Interns Team Directory
CREATE TABLE IF NOT EXISTS public.team_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  role TEXT NOT NULL,
  department TEXT NOT NULL DEFAULT 'Engineering',
  type TEXT NOT NULL DEFAULT 'Intern' CHECK (type IN ('Intern', 'Full-time', 'Part-time', 'Contractor')),
  status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Completed', 'Upcoming')),
  start_date DATE,
  end_date DATE,
  location TEXT DEFAULT 'Remote',
  mentor TEXT,
  notes TEXT,
  stipend TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_team_members_email ON public.team_members(email);
CREATE INDEX IF NOT EXISTS idx_team_members_status ON public.team_members(status);
CREATE INDEX IF NOT EXISTS idx_team_members_type ON public.team_members(type);

ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins full access on team_members" ON public.team_members;
CREATE POLICY "Admins full access on team_members"
  ON public.team_members
  FOR ALL
  TO authenticated
  USING (public.is_admin());

