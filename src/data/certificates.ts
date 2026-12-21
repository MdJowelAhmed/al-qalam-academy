import {
  certificateConfig,
  certificateExams,
  type ExamKey,
} from "@/config/certificate.config";
import type { CertificateExamScore, CertificateRecord } from "@/types/content";

/**
 * SAMPLE certificate records for initial seeding.
 * Real student certificates issued from `/admin/certificates` are persisted in `data/certificates.json`.
 */

function buildExams(
  certId: string,
  scores: Record<ExamKey, number>
): CertificateExamScore[] {
  return certificateExams.map((exam) => ({
    id: `${certId}-${exam.key.toLowerCase()}`,
    examKey: exam.key,
    examLabel: exam.label,
    score: scores[exam.key],
    maxScore: exam.maxScore,
  }));
}

export const certificatesData: CertificateRecord[] = [
  {
    id: "cert-0001",
    certCode: "AQEA-26-9F3A1C",
    academyId: "english-academy",
    studentName: "Ismail (Sample)",
    fatherName: "Md. Abdul Karim (Sample)",
    dateOfBirth: "2010-05-14",
    issueDate: "2026-12-16",
    examinerRemarks:
      "Ismail demonstrated very good fluency and clear pronunciation throughout the assessment. He handled spoken tasks confidently with relevant ideas.",
    status: "ACTIVE",
    exams: buildExams("cert-0001", {
      VERB_VOCAB: 7.5,
      TENSE: 7.0,
      SPOKEN_1: 7.5,
      SPOKEN_2: 7.5,
      SPEECH: 8.0,
    }),
    createdAt: "2026-12-16T10:00:00.000Z",
    updatedAt: "2026-12-16T10:00:00.000Z",
    isPlaceholderData: true,
  },
  {
    id: "cert-0002",
    certCode: "AQEA-26-4B7D20",
    academyId: "english-academy",
    studentName: "Sample Candidate Two",
    fatherName: "Md. Rafiqul Islam (Sample)",
    dateOfBirth: "2011-08-22",
    issueDate: "2026-12-16",
    examinerRemarks: certificateConfig.defaultRemarks,
    status: "ACTIVE",
    exams: buildExams("cert-0002", {
      VERB_VOCAB: 7.0,
      TENSE: 6.5,
      SPOKEN_1: 7.0,
      SPOKEN_2: 6.5,
      SPEECH: 7.0,
    }),
    createdAt: "2026-12-16T10:05:00.000Z",
    updatedAt: "2026-12-16T10:05:00.000Z",
    isPlaceholderData: true,
  },
];
