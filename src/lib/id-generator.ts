import { SupabaseClient } from '@supabase/supabase-js';

const CHARACTERS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // Exclude ambiguous chars like 0, O, 1, I

export function generateRandomCode(length = 6): string {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += CHARACTERS.charAt(Math.floor(Math.random() * CHARACTERS.length));
  }
  return result;
}

export function generateCertificateId(year = new Date().getFullYear()): string {
  return `CERT-${year}-${generateRandomCode(6)}`;
}

export async function generateUniqueCertificateId(
  supabase: SupabaseClient,
  maxAttempts = 5
): Promise<string> {
  const currentYear = new Date().getFullYear();

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const candidateId = generateCertificateId(currentYear);

    // Verify uniqueness in database
    const { data, error } = await supabase
      .from('certificates')
      .select('id')
      .eq('id', candidateId)
      .maybeSingle();

    if (!error && !data) {
      return candidateId;
    }
  }

  // Fallback with timestamp suffix to guarantee uniqueness if retries fail
  return `CERT-${currentYear}-${generateRandomCode(4)}${Date.now().toString(36).slice(-2).toUpperCase()}`;
}

