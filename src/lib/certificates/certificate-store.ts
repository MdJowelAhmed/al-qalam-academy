import { randomBytes, randomUUID } from "node:crypto";
import fs from "node:fs";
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
 * File-backed persistent certificate repository (`data/certificates.json`).
 * Persists newly issued certificates across reloads and restarts.
 * In Phase 2, swap only this file to read/write MongoDB or PostgreSQL.
 */

const STORE_DIR = path.join(process.cwd(), "data");
const STORE_FILE = path.join(STORE_DIR, "certificates.json");

interface StoredCertificateRecord extends CertificateRecord {
  signatureHash: string;
}

function ensureStoreFile(): void {
  if (!fs.existsSync(STORE_DIR)) {
    fs.mkdirSync(STORE_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_FILE)) {
    const seeded: StoredCertificateRecord[] = certificatesData.map((record) => ({
      ...record,
      signatureHash: signCertificate(record),
    }));
    fs.writeFileSync(STORE_FILE, JSON.stringify(seeded, null, 2), "utf-8");
  }
}

function readAllStored(): StoredCertificateRecord[] {
  ensureStoreFile();
  const raw = fs.readFileSync(STORE_FILE, "utf-8");
  const parsed = JSON.parse(raw) as StoredCertificateRecord[];
  return Array.isArray(parsed) ? parsed : [];
}

function writeAllStored(records: StoredCertificateRecord[]): void {
  ensureStoreFile();
  fs.writeFileSync(STORE_FILE, JSON.stringify(records, null, 2), "utf-8");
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

export function maskStudentRef(rawRef: string): string {
  const trimmed = rawRef.trim();
  if (trimmed.length <= 4) return trimmed;
  const visibleStart = trimmed.slice(0, Math.min(5, trimmed.length - 3));
  const visibleEnd = trimmed.slice(-3);
  return `${visibleStart}-XXX-${visibleEnd}`;
}

export interface CreateCertificateInput {
  studentName: string;
  studentRef: string;
  courseTitle: string;
  batchName: string;
  issueDate: string;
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
  const all = readAllStored();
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
    studentRef: maskStudentRef(input.studentRef),
    courseTitle: input.courseTitle.trim(),
    batchName: input.batchName.trim(),
    issueDate: input.issueDate,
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
  const all = readAllStored();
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
