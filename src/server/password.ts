import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

function derive(password: string, salt: string) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 64, { N: 131072, r: 8, p: 1, maxmem: 160 * 1024 * 1024 },
      (error, key) => error ? reject(error) : resolve(key));
  });
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  return ["scrypt-v1", salt, (await derive(password, salt)).toString("hex")].join(":");
}

export async function passwordMatches(password: string, stored?: string) {
  const [version, salt, expected] = (stored || "").split(":");
  // Pay the same password derivation cost for an unknown email.
  const derived = await derive(password, salt || "0".repeat(32));
  const hash = Buffer.from(expected || "0".repeat(128), "hex");
  return hash.length === derived.length && timingSafeEqual(hash, derived) && version === "scrypt-v1";
}
