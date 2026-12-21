import {
  findStoredCertificateByCode,
  listStoredCertificates,
} from "@/lib/certificates/certificate-store";
import type { Certificate } from "@/types/content";

/**
 * Server-only certificate data access.
 * Reads from the persistent certificate store so newly issued certificates are
 * immediately verifiable at `/verify/[code]` and printable at `/certificate-print/[code]`.
 */

export type VerificationOutcome =
  | { state: "valid"; certificate: Certificate }
  | { state: "revoked"; certificate: Certificate }
  | { state: "tampered" }
  | { state: "not-found" };

const CERT_CODE_PATTERN = /^[A-Z]{2,5}-\d{2}-[A-F0-9]{6}$/;

export function normalizeCertCode(raw: string): string {
  return decodeURIComponent(raw).trim().toUpperCase();
}

export function isWellFormedCertCode(code: string): boolean {
  return CERT_CODE_PATTERN.test(code);
}

export function getCertificates(): Certificate[] {
  return listStoredCertificates();
}

export function getCertificateByCode(rawCode: string): Certificate | undefined {
  const code = normalizeCertCode(rawCode);
  return findStoredCertificateByCode(code)?.certificate;
}

export function verifyCertificate(rawCode: string): VerificationOutcome {
  const code = normalizeCertCode(rawCode);
  if (!isWellFormedCertCode(code)) return { state: "not-found" };

  const found = findStoredCertificateByCode(code);
  if (!found) return { state: "not-found" };

  if (!found.isSignatureValid) {
    return { state: "tampered" };
  }

  if (found.certificate.status !== "ACTIVE") {
    return { state: "revoked", certificate: found.certificate };
  }

  return { state: "valid", certificate: found.certificate };
}
