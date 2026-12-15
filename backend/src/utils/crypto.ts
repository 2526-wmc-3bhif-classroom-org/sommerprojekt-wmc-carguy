import * as crypto from "crypto";
import { JWT_SECRET } from "../config";

// Generate a static 32-byte key from the JWT_SECRET
const ENCRYPTION_KEY = crypto
    .createHash("sha256")
    .update(JWT_SECRET)
    .digest();

const IV_LENGTH = 16; // For AES, this is always 16 bytes

export function encrypt(text: string): string {
    if (!text) return "";
    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv("aes-256-cbc", ENCRYPTION_KEY, iv);
    let encrypted = cipher.update(text, "utf8", "hex");
    encrypted += cipher.final("hex");
    return iv.toString("hex") + ":" + encrypted;
}

export function decrypt(text: string): string {
    if (!text) return "";
    const parts = text.split(":");
    if (parts.length !== 2) return "";
    const iv = Buffer.from(parts[0], "hex");
    const encryptedText = Buffer.from(parts[1], "hex");
    const decipher = crypto.createDecipheriv("aes-256-cbc", ENCRYPTION_KEY, iv);
    let decrypted = decipher.update(encryptedText);
    decrypted = Buffer.concat([decrypted, decipher.final()]);
    return decrypted.toString("utf8");
}
