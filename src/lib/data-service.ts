import { academiesData } from "@/data/academies";
import { activitiesData } from "@/data/activities";
import { academyContactsData } from "@/data/contact";
import { galleryData } from "@/data/gallery";
import { footerNavigation, mainNavigation } from "@/data/navigation";
import { newsData } from "@/data/news";
import { noticesData } from "@/data/notices";
import { programsData } from "@/data/programs";
import { institutionValues, siteConfig } from "@/data/site";
import { teachersData } from "@/data/teachers";
import type {
  Academy,
  AcademyContactDetails,
  AcademyId,
  AcademyScope,
  Activity,
  CoreValue,
  GalleryItem,
  NavigationLink,
  NewsArticle,
  Notice,
  Program,
  SiteConfig,
  Teacher,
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

export function getActivities(scope?: AcademyScope): Activity[] {
  return activitiesData.filter(
    (item) =>
      item.status === "published" &&
      (scope ? item.academyScope === scope || item.academyScope === "both" : true)
  );
}

export function getNotices(scope?: AcademyScope): Notice[] {
  return noticesData
    .filter(
      (item) =>
        item.status === "published" &&
        (scope
          ? item.academyScope === scope || item.academyScope === "both"
          : true)
    )
    .sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      return b.publishedAt.localeCompare(a.publishedAt);
    });
}

export function getNoticeBySlug(slug: string): Notice | undefined {
  return noticesData.find(
    (item) => item.slug === slug && item.status === "published"
  );
}

export function getNewsArticles(scope?: AcademyScope): NewsArticle[] {
  return newsData
    .filter(
      (item) =>
        item.status === "published" &&
        (scope
          ? item.academyScope === scope || item.academyScope === "both"
          : true)
    )
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return newsData.find(
    (item) => item.slug === slug && item.status === "published"
  );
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

export function getAcademyScopeLabel(scope: AcademyScope): string {
  if (scope === "english-academy") return "Al Qalam English Academy";
  if (scope === "madrasatul-qalam") return "Madrasatul Qalam";
  return "Both Academies";
}
