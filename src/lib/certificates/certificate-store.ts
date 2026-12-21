import { randomBytes, randomUUID } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  certificateConfig,
  certificateExams,
  type ExamKey,
} from "@/config/certificate.config";
import { certificatesData } from "@/data/certificates";
import { calculateCertificateResult } from "@/lib/certificates/grading";
import {
  signCertificate,
  verifyCertificateSignature,
} from "@/lib/certificates/signature";
import type {
  Certificate,
  CertificateExamScore,
  CertificateRecord,
  CertificateStatus,
} from "@/types/content";

/**
 * Certificate repository with safe Vercel/serverless compatibility:
 * - Locally: persists to `<project>/data/certificates.json`
 * - On Vercel (read-only project filesystem): persists to `os.tmpdir()` (`/tmp`)
 *   with an in-memory fallback so it never throws `EROFS`.
 *
 * Note: Vercel `/tmp` is ephemeral across cold starts; Phase 2 will swap this
 * file to MongoDB / PostgreSQL for permanent cloud persistence.
 */

const IS_SERVERLESS =
  Boolean(process.env.VERCEL) || Boolean(process.env.AWS_LAMBDA_FUNCTION_NAME);

const STORE_DIR = IS_SERVERLESS
  ? path.join(os.tmpdir(), "al-qalam-data")
  : path.join(process.cwd(), "data");

const STORE_FILE = path.join(STORE_DIR, "certificates.json");

interface StoredCertificateRecord extends CertificateRecord {
  signatureHash: string;
}

const globalForStore = globalThis as unknown as {
  __alQalamCertStore?: StoredCertificateRecord[];
};

function seedRecords(): StoredCertificateRecord[] {
  return certificatesData.map((record) => ({
    ...record,
    signatureHash: signCertificate(record),
  }));
}

function normalizeLegacyRecord(
  raw: Partial<StoredCertificateRecord>
): StoredCertificateRecord {
  const record: CertificateRecord = {
    id: raw.id ?? `cert-${randomUUID()}`,
    certCode: raw.certCode ?? "AQEA-26-000000",
    academyId: raw.academyId ?? certificateConfig.academyId,
    studentName: raw.studentName ?? "Unknown Candidate",
    fatherName: raw.fatherName ?? "To be updated",
    dateOfBirth: raw.dateOfBirth ?? "2010-01-01",
    issueDate: raw.issueDate ?? new Date().toISOString().slice(0, 10),
    examinerRemarks: raw.examinerRemarks ?? certificateConfig.defaultRemarks,
    status: raw.status ?? "ACTIVE",
    revokedReason: raw.revokedReason,
    exams: raw.exams ?? [],
    createdAt: raw.createdAt ?? new Date().toISOString(),
    updatedAt: raw.updatedAt ?? new Date().toISOString(),
    isPlaceholderData: raw.isPlaceholderData ?? false,
  };

  const needsResign = !raw.fatherName || !raw.dateOfBirth || !raw.signatureHash;
  return {
    ...record,
    signatureHash: needsResign
      ? signCertificate(record)
      : (raw.signatureHash as string),
  };
}

function readAllStored(): StoredCertificateRecord[] {
  try {
    if (!fs.existsSync(STORE_DIR)) {
      fs.mkdirSync(STORE_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_FILE)) {
      const seeded = globalForStore.__alQalamCertStore ?? seedRecords();
      fs.writeFileSync(STORE_FILE, JSON.stringify(seeded, null, 2), "utf-8");
      globalForStore.__alQalamCertStore = seeded;
      return seeded;
    }
    const raw = fs.readFileSync(STORE_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<StoredCertificateRecord>[];
    const normalized = Array.isArray(parsed)
      ? parsed.map(normalizeLegacyRecord)
      : seedRecords();
    globalForStore.__alQalamCertStore = normalized;
    return normalized;
  } catch (error) {
    console.warn("Certificate store falling back to memory:", error);
    if (!globalForStore.__alQalamCertStore) {
      globalForStore.__alQalamCertStore = seedRecords();
    }
    return globalForStore.__alQalamCertStore;
  }
}

function writeAllStored(records: StoredCertificateRecord[]): void {
  globalForStore.__alQalamCertStore = records;
  try {
    if (!fs.existsSync(STORE_DIR)) {
      fs.mkdirSync(STORE_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_FILE, JSON.stringify(records, null, 2), "utf-8");
  } catch (error) {
    console.warn("Could not write certificate store to disk:", error);
  }
}

function toCertificate(stored: StoredCertificateRecord): Certificate {
  return {
    ...stored,
    ...calculateCertificateResult(stored.exams),
    signatureHash: stored.signatureHash,
  };
}

function generateUniqueCertCode(existing: StoredCertificateRecord[]): string {
  const year = String(new Date().getFullYear()).slice(-2);
  const used = new Set(existing.map((item) => item.certCode));

  for (let attempt = 0; attempt < 20; attempt += 1) {
    const suffix = randomBytes(3).toString("hex").toUpperCase();
    const candidate = `${certificateConfig.codePrefix}-${year}-${suffix}`;
    if (!used.has(candidate)) {
      return candidate;
    }
  }
  throw new Error("Could not generate a unique certificate code.");
}

export interface CreateCertificateInput {
  studentName: string;
  fatherName: string;
  dateOfBirth: string;
  issueDate: string;
  examinerRemarks?: string;
  scores: Record<ExamKey, number>;
}

export function listStoredCertificates(): Certificate[] {
  return readAllStored()
    .map(toCertificate)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function findStoredCertificateByCode(
  code: string
): { certificate: Certificate; isSignatureValid: boolean } | undefined {
  const found = readAllStored().find((item) => item.certCode === code);
  if (!found) return undefined;
  return {
    certificate: toCertificate(found),
    isSignatureValid: verifyCertificateSignature(found, found.signatureHash),
  };
}

export function createStoredCertificate(
  input: CreateCertificateInput
): Certificate {
  const all = [...readAllStored()];
  const id = `cert-${randomUUID()}`;
  const certCode = generateUniqueCertCode(all);
  const now = new Date().toISOString();

  const exams: CertificateExamScore[] = certificateExams.map((exam) => ({
    id: `${id}-${exam.key.toLowerCase()}`,
    examKey: exam.key,
    examLabel: exam.label,
    score: input.scores[exam.key],
    maxScore: exam.maxScore,
  }));

  const record: CertificateRecord = {
    id,
    certCode,
    academyId: certificateConfig.academyId,
    studentName: input.studentName.trim(),
    fatherName: input.fatherName.trim(),
    dateOfBirth: input.dateOfBirth,
    issueDate: input.issueDate,
    examinerRemarks:
      input.examinerRemarks?.trim() || certificateConfig.defaultRemarks,
    status: "ACTIVE",
    exams,
    createdAt: now,
    updatedAt: now,
    isPlaceholderData: false,
  };

  const stored: StoredCertificateRecord = {
    ...record,
    signatureHash: signCertificate(record),
  };

  all.unshift(stored);
  writeAllStored(all);

  return toCertificate(stored);
}

export function updateStoredCertificateStatus(
  certCode: string,
  status: CertificateStatus,
  revokedReason?: string
): Certificate | undefined {
  const all = [...readAllStored()];
  const index = all.findIndex((item) => item.certCode === certCode);
  if (index === -1) return undefined;

  const updated: StoredCertificateRecord = {
    ...all[index],
    status,
    revokedReason:
      status === "REVOKED"
        ? revokedReason?.trim() || "Revoked by academy administration."
        : undefined,
    updatedAt: new Date().toISOString(),
  };

  all[index] = updated;
  writeAllStored(all);

  return toCertificate(updated);
}

export function deleteStoredCertificate(certCode: string): boolean {
  const all = readAllStored();
  const next = all.filter((item) => item.certCode !== certCode);
  if (next.length === all.length) return false;
  writeAllStored(next);
  return true;
}
