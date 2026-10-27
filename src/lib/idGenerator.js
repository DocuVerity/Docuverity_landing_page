const CHARACTERS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // Exclude ambiguous 0, O, 1, I

export function generateRandomCode(length = 6) {
  const values = new Uint8Array(length);
  crypto.getRandomValues(values);
  let result = '';
  for (let i = 0; i < length; i++) {
    result += CHARACTERS[values[i] % CHARACTERS.length];
  }
  return result;
}

export function generateCertificateId(year = new Date().getFullYear()) {
  return `CERT-${year}-${generateRandomCode(6)}`;
}

