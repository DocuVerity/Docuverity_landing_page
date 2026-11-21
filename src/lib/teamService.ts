import { supabase } from './supabase';
import { TeamMember } from '../types/team';
import { AdminCertificateRow } from '../components/certificates/CertificateTable';

const LOCAL_STORAGE_KEY = 'docuverity_team_members_cache';

function getLocalTeamMembers(): TeamMember[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalTeamMembers(members: TeamMember[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(members));
  } catch {
    // ignore
  }
}

export async function fetchTeamMembers(certificates: AdminCertificateRow[]): Promise<TeamMember[]> {
  let dbMembers: TeamMember[] = [];
  let fetchedFromDb = false;

  try {
    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      dbMembers = data as TeamMember[];
      fetchedFromDb = true;
    }
  } catch {
    fetchedFromDb = false;
  }

  // If Supabase table is not yet set up, use local storage fallback
  if (!fetchedFromDb) {
    dbMembers = getLocalTeamMembers();
  }

  // Build a map of certificates by normalized email and name
  const certsByEmail = new Map<string, AdminCertificateRow[]>();
  const certsByName = new Map<string, AdminCertificateRow[]>();

  certificates.forEach((cert) => {
    if (cert.recipient_email) {
      const emailKey = cert.recipient_email.trim().toLowerCase();
      const existing = certsByEmail.get(emailKey) || [];
      existing.push(cert);
      certsByEmail.set(emailKey, existing);
    }
    const nameKey = cert.name.trim().toLowerCase();
    const existing = certsByName.get(nameKey) || [];
    existing.push(cert);
    certsByName.set(nameKey, existing);
  });

  // Track existing members to avoid duplication
  const seenEmails = new Set<string>();
  const seenNames = new Set<string>();

  const mergedMembers: TeamMember[] = dbMembers.map((member) => {
    const emailKey = member.email?.trim().toLowerCase();
    const nameKey = member.full_name?.trim().toLowerCase();

    if (emailKey) seenEmails.add(emailKey);
    if (nameKey) seenNames.add(nameKey);

    // Link certificates
    const matchedCerts = (emailKey ? certsByEmail.get(emailKey) : null) || certsByName.get(nameKey) || [];
    return {
      ...member,
      certificatesCount: matchedCerts.length,
      certificateIds: matchedCerts.map((c) => c.id),
    };
  });

  // Auto-import interns / recipients from certificates who are not yet explicitly in the directory
  certificates.forEach((cert) => {
    const emailKey = cert.recipient_email?.trim().toLowerCase();
    const nameKey = cert.name?.trim().toLowerCase();

    const alreadyPresent = (emailKey && seenEmails.has(emailKey)) || seenNames.has(nameKey);
    if (!alreadyPresent) {
      if (emailKey) seenEmails.add(emailKey);
      seenNames.add(nameKey);

      const isIntern =
        cert.type.toLowerCase().includes('intern') ||
        cert.role.toLowerCase().includes('intern') ||
        cert.type.toLowerCase().includes('completion');

      const isEnded = cert.end_date && new Date(cert.end_date) < new Date();
      const status = cert.revoked ? 'Completed' : isEnded ? 'Completed' : 'Active';

      mergedMembers.push({
        id: `cert-import-${cert.id}`,
        full_name: cert.name,
        email: cert.recipient_email || `${cert.name.toLowerCase().replace(/\s+/g, '.')}@member.docuverity.internal`,
        role: cert.role,
        department: cert.role.toLowerCase().includes('design')
          ? 'Design'
          : cert.role.toLowerCase().includes('market')
          ? 'Marketing'
          : 'Engineering',
        type: isIntern ? 'Intern' : 'Full-time',
        status,
        start_date: cert.start_date || undefined,
        end_date: cert.end_date || undefined,
        location: 'Remote',
        certificatesCount: 1,
        certificateIds: [cert.id],
        isAutoImported: true,
        notes: 'Imported from certificate records.',
        created_at: cert.issued_at,
      });
    }
  });

  return mergedMembers;
}

export async function saveTeamMember(member: Partial<TeamMember>): Promise<void> {
  const isImported = member.id?.startsWith('cert-import-');
  const isExisting = member.id && !isImported;

  const payload = {
    full_name: member.full_name?.trim() || '',
    email: member.email?.trim().toLowerCase() || '',
    phone: member.phone?.trim() || null,
    role: member.role?.trim() || '',
    department: member.department?.trim() || 'Engineering',
    type: member.type || 'Intern',
    status: member.status || 'Active',
    start_date: member.start_date || null,
    end_date: member.end_date || null,
    location: member.location?.trim() || 'Remote',
    mentor: member.mentor?.trim() || null,
    notes: member.notes?.trim() || null,
    stipend: member.stipend?.trim() || null,
    updated_at: new Date().toISOString(),
  };

  let savedToDb = false;
  try {
    if (isExisting) {
      const { error } = await supabase
        .from('team_members')
        .update(payload)
        .eq('id', member.id);
      if (!error) savedToDb = true;
    } else {
      const { error } = await supabase
        .from('team_members')
        .insert([{ ...payload, created_at: new Date().toISOString() }]);
      if (!error) savedToDb = true;
    }
  } catch {
    savedToDb = false;
  }

  // Local storage fallback
  const localMembers = getLocalTeamMembers();
  if (isExisting) {
    const idx = localMembers.findIndex((m) => m.id === member.id);
    if (idx !== -1) {
      localMembers[idx] = { ...localMembers[idx], ...payload, id: member.id! };
    } else {
      localMembers.push({ ...(payload as unknown as TeamMember), id: member.id! });
    }
  } else {
    const newId = (savedToDb ? member.id : null) || 'local-' + Date.now().toString(36);
    localMembers.unshift({
      ...(payload as unknown as TeamMember),
      id: newId,
      created_at: new Date().toISOString(),
    });
  }
  saveLocalTeamMembers(localMembers);
}

export async function deleteTeamMember(id: string): Promise<void> {
  if (!id.startsWith('cert-import-')) {
    try {
      await supabase.from('team_members').delete().eq('id', id);
    } catch {
      // ignore
    }
  }
  const localMembers = getLocalTeamMembers().filter((m) => m.id !== id);
  saveLocalTeamMembers(localMembers);
}

export function exportTeamToCsv(members: TeamMember[]): void {
  const headers = [
    'Full Name',
    'Email',
    'Phone',
    'Role / Title',
    'Category',
    'Department',
    'Status',
    'Start Date',
    'End Date',
    'Location',
    'Mentor',
    'Certificates Count',
    'Certificate IDs',
    'Notes',
  ];

  const rows = members.map((m) => [
    m.full_name,
    m.email,
    m.phone || '',
    m.role,
    m.type,
    m.department,
    m.status,
    m.start_date || '',
    m.end_date || '',
    m.location || '',
    m.mentor || '',
    m.certificatesCount || 0,
    (m.certificateIds || []).join('; '),
    m.notes ? m.notes.replace(/\r?\n/g, ' ') : '',
  ]);

  const escapeCsv = (val: string | number) => {
    const str = String(val);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const csvContent =
    '\uFEFF' +
    [headers.map(escapeCsv).join(','), ...rows.map((row) => row.map(escapeCsv).join(','))].join(
      '\r\n'
    );

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const timestamp = new Date().toISOString().split('T')[0];
  link.setAttribute('href', url);
  link.setAttribute('download', `DocuVerity_Team_Roster_${timestamp}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

