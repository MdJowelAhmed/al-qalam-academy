/**
 * Centralized Certificate & Report Form Configuration
 * Exam definitions, score scale, academy header details and verification URL
 * live here so any change updates the certificate globally.
 */

export type ExamKey = "VERB_VOCAB" | "TENSE" | "SPOKEN_1" | "SPOKEN_2" | "SPEECH";

export interface ExamDefinition {
  key: ExamKey;
  label: string;
  labelBn: string;
  maxScore: number;
}

/** Score input step (e.g. 6, 6.5, 7, 7.5). */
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

const fallbackSiteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const certificateConfig = {
  academyId: "english-academy",
  academyBrandMain: "Al Qalam",
  academyBrandSub: "English Academy",
  academyTagline: "Today's Learner, Tomorrow's Leader",
  academyAddressLines: [
    "South Keraniganj, Hasnabad",
    "Bashundhara Riverview, Dhaka.",
  ],
  academyPhone: "01868154272",
  reportBoxLine1: "ACADEMIC ASSESSMENT",
  reportBoxLine2: "REPORT FORM",
  codePrefix: "AQEA",
  authorizedByTitle: "Principal, Madrasatul Qalam",
  footerNote:
    "Note: This is an official academic performance report issued by Al Qalam English Academy to evaluate and motivate students.",
  defaultRemarks:
    "The candidate demonstrated commendable effort and steady progress across all assessment components. Continued practice in spoken fluency and vocabulary range will support even stronger results.",
  /** Base URL encoded in QR codes. Set NEXT_PUBLIC_SITE_URL in production. */
  verificationBaseUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || fallbackSiteUrl,
  verifyPath: "/verify",
} as const;

export function buildVerificationUrl(certCode: string): string {
  return `${certificateConfig.verificationBaseUrl}${certificateConfig.verifyPath}/${encodeURIComponent(certCode)}`;
}
