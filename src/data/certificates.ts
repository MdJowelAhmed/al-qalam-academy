import {
  certificateConfig,
  certificateExams,
  type ExamKey,
} from "@/config/certificate.config";
import type { CertificateExamScore, CertificateRecord } from "@/types/content";

/**
 * SAMPLE certificate records for the public verification preview.
 * Student names and scores are placeholders — not real issued certificates.
 * In Phase 2 these come from the `certificates` + `certificate_exams` tables.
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
    certCode: "ENG-26-9F3A1C",
    academyId: "english-academy",
    studentName: "Sample Student One",
    studentRef: "01712-XXX-421",
    courseTitle: certificateConfig.defaultCourseTitle,
    batchName: "Batch 07 — Morning (Sample)",
    issueDate: "2026-11-30",
    status: "ACTIVE",
    exams: buildExams("cert-0001", {
      VERB_VOCAB: 8,
      TENSE: 7.5,
      SPOKEN_1: 8,
      SPOKEN_2: 7.5,
      SPEECH: 7.5,
    }),
    createdAt: "2026-11-30T10:00:00.000Z",
    updatedAt: "2026-11-30T10:00:00.000Z",
    isPlaceholderData: true,
  },
  {
    id: "cert-0002",
    certCode: "ENG-26-4B7D20",
    academyId: "english-academy",
    studentName: "Sample Student Two",
    studentRef: "01819-XXX-087",
    courseTitle: certificateConfig.defaultCourseTitle,
    batchName: "Batch 07 — Morning (Sample)",
    issueDate: "2026-11-30",
    status: "ACTIVE",
    exams: buildExams("cert-0002", {
      VERB_VOCAB: 7,
      TENSE: 6.5,
      SPOKEN_1: 7,
      SPOKEN_2: 6.5,
      SPEECH: 7,
    }),
    createdAt: "2026-11-30T10:05:00.000Z",
    updatedAt: "2026-11-30T10:05:00.000Z",
    isPlaceholderData: true,
  },
  {
    id: "cert-0003",
    certCode: "ENG-26-C81E5A",
    academyId: "english-academy",
    studentName: "Sample Student Three",
    studentRef: "01556-XXX-310",
    courseTitle: certificateConfig.defaultCourseTitle,
    batchName: "Batch 08 — Evening (Sample)",
    issueDate: "2026-12-14",
    status: "ACTIVE",
    exams: buildExams("cert-0003", {
      VERB_VOCAB: 6,
      TENSE: 5.5,
      SPOKEN_1: 6,
      SPOKEN_2: 5,
      SPEECH: 6,
    }),
    createdAt: "2026-12-14T09:30:00.000Z",
    updatedAt: "2026-12-14T09:30:00.000Z",
    isPlaceholderData: true,
  },
  {
    id: "cert-0004",
    certCode: "ENG-26-77AF03",
    academyId: "english-academy",
    studentName: "Sample Student Four",
    studentRef: "01911-XXX-652",
    courseTitle: certificateConfig.defaultCourseTitle,
    batchName: "Batch 06 — Evening (Sample)",
    issueDate: "2026-08-20",
    status: "REVOKED",
    revokedReason: "Reissued with corrected details (sample revocation).",
    exams: buildExams("cert-0004", {
      VERB_VOCAB: 7,
      TENSE: 7,
      SPOKEN_1: 6.5,
      SPOKEN_2: 7,
      SPEECH: 6.5,
    }),
    createdAt: "2026-08-20T11:00:00.000Z",
    updatedAt: "2026-09-02T08:15:00.000Z",
    isPlaceholderData: true,
  },
];
