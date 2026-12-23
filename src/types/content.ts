import type { ExamKey } from "@/config/certificate.config";
import type { AcademyKey } from "@/config/theme.config";

/**
 * Shared Content Domain Types
 * Designed for direct compatibility with a future Node.js/Express/MongoDB REST API.
 * All entities carry stable IDs, academy relationships, and publication status.
 */

export type PublishStatus = "published" | "draft";
export type AcademyId = AcademyKey;
export type AcademyScope = AcademyId | "both";

export interface ImageAsset {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface VideoAsset {
  id: string;
  src: string;
  poster: string;
  title: string;
  caption?: string;
}

export interface SiteConfig {
  id: string;
  institutionName: string;
  institutionNameBn: string;
  tagline: string;
  taglineBn: string;
  description: string;
  primaryPhone: string;
  primaryEmail: string;
  whatsappNumber: string;
  establishedNote: string;
  demoNotice: string;
  heroVideo?: VideoAsset;
  socialLinks: {
    label: string;
    href: string;
    platform: "facebook" | "youtube" | "whatsapp" | "email";
  }[];
}

export interface NavigationLink {
  id: string;
  label: string;
  href: string;
  description?: string;
  children?: NavigationLink[];
}

export interface Academy {
  id: AcademyId;
  slug: string;
  name: string;
  nameBn: string;
  shortName: string;
  tagline: string;
  summary: string;
  description: string[];
  mission: string;
  highlights: string[];
  ageGroup: string;
  mediumOfInstruction: string;
  scheduleSummary: string;
  campusLabel: string;
  address: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  heroImage: ImageAsset;
  heroVideo?: VideoAsset;
  status: PublishStatus;
  isPlaceholderData: boolean;
  verificationNote: string;
}

export interface Teacher {
  id: string;
  academyId: AcademyId;
  name: string;
  nameBn?: string;
  role: string;
  department: string;
  qualificationPlaceholder: string;
  bio: string;
  specialties: string[];
  photo: ImageAsset;
  featured: boolean;
  status: PublishStatus;
  isPlaceholderData: boolean;
}

export interface Program {
  id: string;
  slug: string;
  academyId: AcademyId;
  title: string;
  titleBn?: string;
  category: string;
  level: string;
  duration: string;
  schedule: string;
  summary: string;
  outcomes: string[];
  featured: boolean;
  status: PublishStatus;
  isPlaceholderData: boolean;
}

export interface Activity {
  id: string;
  slug: string;
  academyScope: AcademyScope;
  title: string;
  category: "Academic" | "Islamic" | "Co-Curricular" | "Community";
  date: string;
  location: string;
  summary: string;
  details: string;
  image: ImageAsset;
  featured: boolean;
  status: PublishStatus;
  isPlaceholderData: boolean;
}

export interface Notice {
  id: string;
  slug: string;
  academyScope: AcademyScope;
  title: string;
  titleBn?: string;
  category: "Academic" | "Admissions" | "Holiday" | "General";
  publishedAt: string;
  summary: string;
  body: string[];
  isPinned: boolean;
  status: PublishStatus;
  isPlaceholderData: boolean;
}

export interface NewsArticle {
  id: string;
  slug: string;
  academyScope: AcademyScope;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  summary: string;
  body: string[];
  image: ImageAsset;
  featured: boolean;
  status: PublishStatus;
  isPlaceholderData: boolean;
}

export interface GalleryItem {
  id: string;
  academyScope: AcademyScope;
  title: string;
  category: "Campus" | "Classrooms" | "Events" | "Activities";
  dateLabel: string;
  description: string;
  image: ImageAsset;
  status: PublishStatus;
  isPlaceholderData: boolean;
}

export interface AcademyContactDetails {
  id: string;
  academyId: AcademyId;
  academyName: string;
  academyNameBn: string;
  officeTitle: string;
  address: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  officeHours: string;
  isPlaceholderData: boolean;
}

export type CertificateStatus = "ACTIVE" | "REVOKED";

/** Mirrors the future `certificate_exams` table. */
export interface CertificateExamScore {
  id: string;
  examKey: ExamKey;
  examLabel: string;
  score: number;
  maxScore: number;
}

/** Raw record as stored (mirrors the future `certificates` table). */
export interface CertificateRecord {
  id: string;
  certCode: string;
  academyId: AcademyId;
  studentName: string;
  fatherName: string;
  dateOfBirth: string;
  issueDate: string;
  examinerRemarks: string;
  status: CertificateStatus;
  revokedReason?: string;
  exams: CertificateExamScore[];
  createdAt: string;
  updatedAt: string;
  isPlaceholderData: boolean;
}

export interface CertificateResult {
  overallBand: number;
  totalObtained: number;
  totalMax: number;
  percentage: number;
  grade: string;
  gradeLabel: string;
  isPass: boolean;
}

/** Record enriched with computed result and integrity signature. */
export interface Certificate extends CertificateRecord, CertificateResult {
  signatureHash: string;
}

export interface CoreValue {
  id: string;
  title: string;
  titleBn: string;
  description: string;
  iconName: "book-open" | "compass" | "heart-handshake" | "award" | "languages" | "users";
}

export type BangladeshDivision =
  | "Dhaka"
  | "Chattogram"
  | "Sylhet"
  | "Rajshahi"
  | "Khulna"
  | "Barishal"
  | "Rangpur"
  | "Mymensingh";

export interface StudentReview {
  id: string;
  academyId: AcademyId;
  studentName: string;
  district: string;
  division: BangladeshDivision;
  batchName: string;
  rating: number;
  quote: string;
  mapX: number;
  mapY: number;
  status: PublishStatus;
  isPlaceholderData: boolean;
}

export type JourneyAccentTone = "emerald" | "navy" | "gold" | "info" | "success";

export interface LearningJourneyStep {
  id: string;
  academyId: AcademyId;
  stepNumberBn: string;
  titleBn: string;
  descriptionBn: string;
  iconName:
    | "book-open"
    | "layers"
    | "sliders"
    | "git-branch"
    | "layout-grid"
    | "message-circle"
    | "message-square"
    | "mic"
    | "award";
  accentTone: JourneyAccentTone;
  status: PublishStatus;
}

export interface CourseAudienceItem {
  id: string;
  academyId: AcademyId;
  badgeBn: string;
  titleBn: string;
  descriptionBn: string;
  iconName: "sprout" | "message-circle-question" | "pen-tool" | "users";
  status: PublishStatus;
}

export interface CampusFacility {
  id: string;
  academyId: AcademyId;
  titleBn: string;
  descriptionBn: string;
  iconName:
    | "shield-check"
    | "home"
    | "users"
    | "user-check"
    | "clipboard-check"
    | "clock";
  status: PublishStatus;
}

export interface AcademyFaqItem {
  id: string;
  academyId: AcademyId;
  questionBn: string;
  answerBn: string;
  status: PublishStatus;
}

export interface CourseModeOption {
  id: string;
  academyId: AcademyId;
  mode: "offline" | "online";
  isPreferred: boolean;
  badgeBn: string;
  titleBn: string;
  subtitleBn: string;
  descriptionBn: string;
  highlightsBn: string[];
  ctaLabelBn: string;
  images: ImageAsset[];
  status: PublishStatus;
}

export interface WhyLearnReason {
  id: string;
  stepBn: string;
  titleBn: string;
  descriptionBn: string;
  iconName: "clock" | "search-check" | "wrench" | "users";
}

export interface WhyLearnContent {
  id: string;
  academyId: AcademyId;
  maxSeats: number;
  maxSeatsBn: string;
  spotlightBadgeBn: string;
  spotlightHeadlineBn: string;
  spotlightSummaryBn: string;
  comparisonOthersBn: string;
  comparisonOursBn: string;
  reasons: WhyLearnReason[];
  status: PublishStatus;
}
