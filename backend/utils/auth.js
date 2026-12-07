import crypto from 'crypto';

/**
 * Hash a credential (password or PIN) using scrypt with a unique 16-byte random salt.
 */
export function hashCredential(value, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(String(value), salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

/**
 * Verify a credential against stored hash (salt:hash) or plaintext fallback.
 */
export function verifyCredential(plainValue, storedValue) {
  if (!plainValue || !storedValue) return false;

  // Stored as cryptographic salt:hash
  if (typeof storedValue === 'string' && storedValue.includes(':')) {
    try {
      const [salt, key] = storedValue.split(':');
      const keyBuffer = Buffer.from(key, 'hex');
      const derivedKey = crypto.scryptSync(String(plainValue), salt, 64);
      if (keyBuffer.length !== derivedKey.length) return false;
      return crypto.timingSafeEqual(keyBuffer, derivedKey);
    } catch {
      return false;
    }
  }

  // Plaintext comparison for backward-compatibility
  return String(plainValue) === String(storedValue);
}

