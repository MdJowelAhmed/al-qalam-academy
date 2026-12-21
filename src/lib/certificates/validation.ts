import { z } from "zod";
import {
  certificateExams,
  SCORE_STEP,
  type ExamKey,
} from "@/config/certificate.config";

const scoreField = (max: number) =>
  z
    .number({ invalid_type_error: "Enter a valid number" })
    .min(0, "Score can't be negative")
    .max(max, `Maximum score is ${max}`)
    .refine((value) => Number.isInteger(Math.round((value / SCORE_STEP) * 1000) / 1000), {
      message: `Use steps of ${SCORE_STEP} (e.g. 7 or 7.5)`,
    });

const scoresShape = Object.fromEntries(
  certificateExams.map((exam) => [exam.key, scoreField(exam.maxScore)])
) as Record<ExamKey, ReturnType<typeof scoreField>>;

export const createCertificateSchema = z.object({
  studentName: z.string().trim().min(2, "Enter the student's full name"),
  studentRef: z.string().trim().min(4, "Enter a student ID or phone number"),
  courseTitle: z.string().trim().min(3, "Enter the course title"),
  batchName: z.string().trim().min(1, "Enter the batch name"),
  issueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid issue date"),
  scores: z.object(scoresShape),
});

export type CreateCertificateFormValues = z.infer<typeof createCertificateSchema>;

export const updateCertificateStatusSchema = z.object({
  status: z.enum(["ACTIVE", "REVOKED"]),
  revokedReason: z.string().trim().max(300).optional(),
});
