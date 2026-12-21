import { createHmac, timingSafeEqual } from "node:crypto";
import type { CertificateRecord } from "@/types/content";

/**
 * Server-only certificate integrity signature (HMAC-SHA256).
 * Never import this file from a Client Component — the secret must stay on the server.
 *
 * Set CERTIFICATE_HMAC_SECRET in the environment. The fallback exists only so the
 * mock-data preview runs locally; it must not be used in production.
 */

const DEV_FALLBACK_SECRET = "al-qalam-dev-only-certificate-secret";

function getSecret(): string {
  return process.env.CERTIFICATE_HMAC_SECRET ?? DEV_FALLBACK_SECRET;
}

/** Canonical, order-stable payload. Any edit to these fields breaks the signature. */
function canonicalPayload(record: CertificateRecord): string {
  const exams = [...record.exams]
    .sort((a, b) => a.examKey.localeCompare(b.examKey))
    .map((exam) => `${exam.examKey}:${exam.score}/${exam.maxScore}`)
    .join(",");

  return [
    record.certCode,
    record.academyId,
    record.studentName.trim(),
    record.courseTitle.trim(),
    record.batchName.trim(),
    record.issueDate,
    exams,
  ].join("|");
}

export function signCertificate(record: CertificateRecord): string {
  return createHmac("sha256", getSecret())
    .update(canonicalPayload(record))
    .digest("hex");
}

export function verifyCertificateSignature(
  record: CertificateRecord,
  signatureHash: string
): boolean {
  const expected = Buffer.from(signCertificate(record), "hex");
  const provided = Buffer.from(signatureHash, "hex");
  return (
    expected.length === provided.length && timingSafeEqual(expected, provided)
  );
}

/** Short fingerprint for display on printed documents. */
export function shortFingerprint(signatureHash: string): string {
  return signatureHash.slice(0, 12).toUpperCase();
}
