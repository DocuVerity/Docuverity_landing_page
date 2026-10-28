export function generateCertificateId(year = new Date().getFullYear()): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Base32 without lookalikes 0/O, 1/I
  const randomBytes = new Uint8Array(6);
  crypto.getRandomValues(randomBytes);
  let randomString = '';
  for (let i = 0; i < 6; i++) {
    randomString += chars[randomBytes[i] % chars.length];
  }
  return `CERT-${year}-${randomString}`;
}
