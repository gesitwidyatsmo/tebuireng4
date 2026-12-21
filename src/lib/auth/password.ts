import crypto from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(crypto.scrypt);
const SCRYPT_KEY_LENGTH = 64;

/**
 * Menghasilkan hash password dengan format `scrypt$<saltHex>$<derivedKeyHex>`.
 */
export async function hashPassword(password: string): Promise<string> {
  if (password.length < 8) {
    throw new Error("Password minimal 8 karakter.");
  }

  const salt = crypto.randomBytes(16).toString("hex");
  const derivedKey = (await scryptAsync(
    password,
    salt,
    SCRYPT_KEY_LENGTH,
  )) as Buffer;

  return `scrypt$${salt}$${derivedKey.toString("hex")}`;
}

/**
 * Memverifikasi password terhadap hash tersimpan secara constant-time.
 */
export async function verifyPassword(
  password: string,
  storedHash: string,
): Promise<boolean> {
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }

  const [, salt, expectedHex] = parts;
  if (!salt || !expectedHex) {
    return false;
  }

  const expectedBuffer = Buffer.from(expectedHex, "hex");
  const derivedBuffer = (await scryptAsync(
    password,
    salt,
    expectedBuffer.length,
  )) as Buffer;

  if (derivedBuffer.length !== expectedBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(derivedBuffer, expectedBuffer);
}
