/**
 * Centralized Certificate & Transcript Configuration
 * Exam definitions, score scale, grade bands, code format and verification URL
 * live here so the scale or grading policy can change without touching UI code.
 */

export type ExamKey = "VERB_VOCAB" | "TENSE" | "SPOKEN_1" | "SPOKEN_2" | "SPEECH";

export interface ExamDefinition {
  key: ExamKey;
  label: string;
  labelBn: string;
  maxScore: number;
}

export interface GradeBand {
  grade: string;
  label: string;
  minPercentage: number;
  isPass: boolean;
}

/** Score input step (e.g. 7, 7.5). */
export const SCORE_STEP = 0.5;

/** Default per-exam maximum. Change here to rescale every exam at once. */
export const DEFAULT_EXAM_MAX_SCORE = 9;

export const certificateExams: ExamDefinition[] = [
  {
    key: "VERB_VOCAB",
    label: "Verb & Vocabulary Exam",
    labelBn: "ভার্ব ও ভোকাবুলারি পরীক্ষা",
    maxScore: DEFAULT_EXAM_MAX_SCORE,
  },
  {
    key: "TENSE",
    label: "Tense Exam",
    labelBn: "টেন্স পরীক্ষা",
    maxScore: DEFAULT_EXAM_MAX_SCORE,
  },
  {
    key: "SPOKEN_1",
    label: "Spoken Exam 1",
    labelBn: "স্পোকেন পরীক্ষা ১",
    maxScore: DEFAULT_EXAM_MAX_SCORE,
  },
  {
    key: "SPOKEN_2",
    label: "Spoken Exam 2",
    labelBn: "স্পোকেন পরীক্ষা ২",
    maxScore: DEFAULT_EXAM_MAX_SCORE,
  },
  {
    key: "SPEECH",
    label: "Speech Program",
    labelBn: "স্পিচ প্রোগ্রাম",
    maxScore: DEFAULT_EXAM_MAX_SCORE,
  },
];

/** Ordered highest → lowest. The first band whose minimum is met wins. */
export const gradeBands: GradeBand[] = [
  { grade: "A+", label: "Outstanding", minPercentage: 85, isPass: true },
  { grade: "A", label: "Excellent", minPercentage: 75, isPass: true },
  { grade: "B+", label: "Very Good", minPercentage: 65, isPass: true },
  { grade: "B", label: "Good", minPercentage: 50, isPass: true },
  { grade: "F", label: "Needs Review", minPercentage: 0, isPass: false },
];

export const certificateConfig = {
  academyId: "english-academy",
  title: "Certificate of Achievement",
  defaultCourseTitle: "Intensive Spoken & Grammar Curriculum",
  codePrefix: "ENG",
  directorTitle: "Director, Al Qalam English Academy",
  /** Base URL encoded in QR codes. Set NEXT_PUBLIC_SITE_URL in production. */
  verificationBaseUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ??
    "http://localhost:3000",
  verifyPath: "/verify",
} as const;

export function buildVerificationUrl(certCode: string): string {
  return `${certificateConfig.verificationBaseUrl}${certificateConfig.verifyPath}/${encodeURIComponent(certCode)}`;
}
