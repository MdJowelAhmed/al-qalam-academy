import { certificatesData } from "@/data/certificates";
import { calculateCertificateResult } from "@/lib/certificates/grading";
import {
  signCertificate,
  verifyCertificateSignature,
} from "@/lib/certificates/signature";
import type { Certificate, CertificateRecord } from "@/types/content";

/**
 * Server-only certificate data access.
 * Phase 2: replace the mock lookups with REST calls; the signature is then
 * stored at issue time instead of being computed here.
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

function enrich(record: CertificateRecord): Certificate {
  return {
    ...record,
    ...calculateCertificateResult(record.exams),
    // Mock stage: simulate the signature written at issue time.
    signatureHash: signCertificate(record),
  };
}

export function getCertificates(): Certificate[] {
  return certificatesData.map(enrich);
}

export function getCertificateByCode(rawCode: string): Certificate | undefined {
  const code = normalizeCertCode(rawCode);
  const record = certificatesData.find((item) => item.certCode === code);
  return record ? enrich(record) : undefined;
}

export function verifyCertificate(rawCode: string): VerificationOutcome {
  const code = normalizeCertCode(rawCode);
  if (!isWellFormedCertCode(code)) return { state: "not-found" };

  const certificate = getCertificateByCode(code);
  if (!certificate) return { state: "not-found" };

  if (!verifyCertificateSignature(certificate, certificate.signatureHash)) {
    return { state: "tampered" };
  }

  if (certificate.status !== "ACTIVE") {
    return { state: "revoked", certificate };
  }

  return { state: "valid", certificate };
}
