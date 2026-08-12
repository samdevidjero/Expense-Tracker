import QRCode from "qrcode";
import { generateId } from "@/lib/utils";

/**
 * This app has no backend, so "shareable links" are simulated: a fake id
 * under a fictitious domain, never a real, resolvable URL. The QR code
 * still encodes real text and is genuinely scannable — it just won't
 * resolve to anything, which is made clear in the UI next to it.
 */
export function generateShareId(): string {
  return generateId().slice(0, 8);
}

export function buildShareUrl(shareId: string): string {
  return `https://share.expensetracker.demo/e/${shareId}`;
}

export async function buildQrCodeDataUrl(text: string): Promise<string> {
  return QRCode.toDataURL(text, {
    margin: 1,
    width: 180,
    color: { dark: "#0b0b0b", light: "#ffffff" },
  });
}
