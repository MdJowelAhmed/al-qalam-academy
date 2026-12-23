import { academiesData } from "@/data/academies";
import { academyContactsData } from "@/data/contact";
import { courseAudienceData } from "@/data/course-audience";
import {
  academyFaqsData,
  campusFacilitiesData,
  courseModesData,
  whyLearnWithUsData,
} from "@/data/english-academy-extras";
import { galleryData } from "@/data/gallery";
import { homePageContent, type HomePageContent } from "@/data/home";
import { learningJourneyData } from "@/data/journey";
import { footerNavigation, mainNavigation } from "@/data/navigation";
import { programsData } from "@/data/programs";
import { studentReviewsData } from "@/data/reviews";
import { institutionValues, siteConfig } from "@/data/site";
import { teachersData } from "@/data/teachers";
import type {
  Academy,
  AcademyContactDetails,
  AcademyFaqItem,
  AcademyId,
  AcademyScope,
  CampusFacility,
  CoreValue,
  CourseAudienceItem,
  CourseModeOption,
  GalleryItem,
  LearningJourneyStep,
  NavigationLink,
  Program,
  SiteConfig,
  StudentReview,
  Teacher,
  WhyLearnContent,
} from "@/types/content";

/**
 * Centralized Data Access Layer
 * UI components read exclusively through these functions rather than importing
 * mock data files directly. In Phase 2, these functions can be swapped to fetch
 * from the Node.js / Express / MongoDB REST API without modifying UI components.
 */

export function getSiteConfig(): SiteConfig {
  return siteConfig;
}

export function getHomePageContent(): HomePageContent {
  return homePageContent;
}

export function getInstitutionValues(): CoreValue[] {
  return institutionValues;
}

export function getMainNavigation(): NavigationLink[] {
  return mainNavigation;
}

export function getFooterNavigation() {
  return footerNavigation;
}

export function getAcademies(): Academy[] {
  return academiesData.filter((item) => item.status === "published");
}

export function getAcademyById(id: AcademyId): Academy | undefined {
  return academiesData.find(
    (item) => item.id === id && item.status === "published"
  );
}

export function getTeachers(academyId?: AcademyId): Teacher[] {
  return teachersData.filter(
    (item) =>
      item.status === "published" &&
      (academyId ? item.academyId === academyId : true)
  );
}

export function getPrograms(academyId?: AcademyId): Program[] {
  return programsData.filter(
    (item) =>
      item.status === "published" &&
      (academyId ? item.academyId === academyId : true)
  );
}

export function getFeaturedPrograms(limit = 6): Program[] {
  return programsData
    .filter((item) => item.status === "published" && item.featured)
    .slice(0, limit);
}

export function getGalleryItems(scope?: AcademyScope): GalleryItem[] {
  return galleryData.filter(
    (item) =>
      item.status === "published" &&
      (scope ? item.academyScope === scope || item.academyScope === "both" : true)
  );
}

export function getAcademyContacts(
  academyId?: AcademyId
): AcademyContactDetails[] {
  return academyContactsData.filter((item) =>
    academyId ? item.academyId === academyId : true
  );
}

export function getStudentReviews(academyId?: AcademyId): StudentReview[] {
  return studentReviewsData.filter(
    (item) =>
      item.status === "published" &&
      (academyId ? item.academyId === academyId : true)
  );
}

export function getLearningJourneySteps(
  academyId?: AcademyId
): LearningJourneyStep[] {
  return learningJourneyData.filter(
    (item) =>
      item.status === "published" &&
      (academyId ? item.academyId === academyId : true)
  );
}

export function getCourseAudience(
  academyId?: AcademyId
): CourseAudienceItem[] {
  return courseAudienceData.filter(
    (item) =>
      item.status === "published" &&
      (academyId ? item.academyId === academyId : true)
  );
}

export function getCampusFacilities(academyId?: AcademyId): CampusFacility[] {
  return campusFacilitiesData.filter(
    (item) =>
      item.status === "published" &&
      (academyId ? item.academyId === academyId : true)
  );
}

export function getAcademyFaqs(academyId?: AcademyId): AcademyFaqItem[] {
  return academyFaqsData.filter(
    (item) =>
      item.status === "published" &&
      (academyId ? item.academyId === academyId : true)
  );
}

export function getCourseModes(academyId?: AcademyId): CourseModeOption[] {
  return courseModesData.filter(
    (item) =>
      item.status === "published" &&
      (academyId ? item.academyId === academyId : true)
  );
}

export function getWhyLearnWithUs(
  academyId: AcademyId
): WhyLearnContent | undefined {
  return whyLearnWithUsData.find(
    (item) => item.status === "published" && item.academyId === academyId
  );
}

export function getAcademyScopeLabel(scope: AcademyScope): string {
  if (scope === "english-academy") return "Al Qalam English Academy";
  if (scope === "madrasatul-qalam") return "Madrasatul Qalam";
  return "Both Academies";
}
