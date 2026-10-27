export type UserRole = 'admin' | 'member';

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  created_at: string;
}

export interface Certificate {
  id: string; // e.g. CERT-2026-A7K9Q2
  user_id: string;
  name: string;
  role: string;
  type: string;
  start_date: string | null;
  end_date: string | null;
  issued_at: string;
  revoked: boolean;
}

export interface CertificateWithProfile extends Certificate {
  profiles?: Profile;
}

