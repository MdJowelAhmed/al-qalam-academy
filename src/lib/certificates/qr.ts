import QRCode from "qrcode";
import { buildVerificationUrl } from "@/config/certificate.config";

/**
 * Server-side QR generation. Returns an SVG string so the code stays crisp
 * at any print resolution and adds nothing to the client bundle.
 */
export async function generateVerificationQrSvg(certCode: string): Promise<string> {
  return QRCode.toString(buildVerificationUrl(certCode), {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 0,
  });
}
