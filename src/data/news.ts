import type { NewsArticle } from "@/types/content";

export const newsData: NewsArticle[] = [
  {
    id: "news-001",
    slug: "unified-digital-portal-preview",
    academyScope: "both",
    title: "Launching the New Digital Home for Al Qalam Educational Institutions (Sample)",
    category: "Institutional Update",
    publishedAt: "2026-12-03",
    readTime: "3 min read",
    summary:
      "Our redesigned public website brings together clear information for both Al Qalam English Academy and Madrasatul Qalam in a calm, accessible experience.",
    body: [
      "Al Qalam Educational Institutions is introducing a unified digital platform designed for parents, prospective families, and our wider community.",
      "While both academies share a commitment to Adab, discipline, and academic integrity, the website keeps Al Qalam English Academy and Madrasatul Qalam cleanly organized with their own programs, faculty, and direct office contacts.",
      "Note: Current articles, schedules, and profiles represent structured mock data prepared ahead of official administrative verification and future CMS integration.",
    ],
    image: {
      id: "img-news-001",
      src: "/images/campus-hero.jpg",
      alt: "Al Qalam Educational Institutions sunlit campus exterior",
    },
    featured: true,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "news-002",
    slug: "english-academy-reading-corner-initiative",
    academyScope: "english-academy",
    title: "Strengthening Bilingual Reading Habits at Al Qalam English Academy (Sample)",
    category: "Academics",
    publishedAt: "2026-11-19",
    readTime: "4 min read",
    summary:
      "How structured classroom reading periods and guided library time foster vocabulary depth and joyful comprehension.",
    body: [
      "Strong reading habits form the cornerstone of every subject—from literature and science to thoughtful everyday communication.",
      "In this sample feature, we highlight how curated English and Bengali reading shelves help students progress at a steady, confident pace.",
      "Official library catalogues and term reading lists will be published once confirmed by faculty.",
    ],
    image: {
      id: "img-news-002",
      src: "/images/english-academy.jpg",
      alt: "Peaceful bilingual library at Al Qalam English Academy",
    },
    featured: true,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "news-003",
    slug: "madrasatul-qalam-tajweed-mentorship",
    academyScope: "madrasatul-qalam",
    title: "Patience & Precision in Quranic Tajweed at Madrasatul Qalam (Sample)",
    category: "Islamic Education",
    publishedAt: "2026-11-08",
    readTime: "4 min read",
    summary:
      "Exploring the calm, one-on-one listening method that helps young learners master Makharij with love and consistency.",
    body: [
      "Learning to recite the Holy Quran accurately is a lifelong blessing best nurtured through gentleness, repetition, and attentive listening.",
      "This sample article outlines Madrasatul Qalam's structured approach to Noorani, Nazirah, and Hifz revision diaries so parents can stay closely involved.",
      "Official program details will be confirmed by Madrasatul Qalam administration.",
    ],
    image: {
      id: "img-news-003",
      src: "/images/madrasatul-qalam.jpg",
      alt: "Serene Quranic study hall at Madrasatul Qalam",
    },
    featured: true,
    status: "published",
    isPlaceholderData: true,
  },
];
