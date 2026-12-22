import type { Academy } from "@/types/content";

/**
 * Strictly separated institutional profiles for:
 * 1. Al Qalam English Academy
 * 2. Madrasatul Qalam
 *
 * All contact numbers, addresses, and schedules below are placeholder mock data
 * clearly marked with `isPlaceholderData: true` until officially verified.
 */

export const academiesData: Academy[] = [
  {
    id: "english-academy",
    slug: "english-academy",
    name: "Al Qalam English Academy",
    nameBn: "আল-কলম ইংলিশ একাডেমি",
    shortName: "English Academy",
    tagline: "Contemporary English-Medium Excellence with Ethical Foundations",
    summary:
      "A structured English-medium academic wing focused on fluency, numeracy, scientific inquiry, and respectful character development.",
    description: [
      "Al Qalam English Academy offers a calm, well-structured English-medium learning environment designed to build strong reading comprehension, articulate communication, mathematics, and science fundamentals.",
      "Alongside modern academic subjects, students are guided in everyday Islamic etiquette (Adab), Bengali language literacy, and collaborative problem-solving.",
    ],
    mission:
      "To prepare confident, articulate, and ethically grounded learners who excel in modern academics while honoring timeless moral values.",
    highlights: [
      "Dedicated English-medium instruction with supportive Bengali literacy",
      "Small-group speaking, reading, and creative writing workshops",
      "Structured mathematics, general science, and digital literacy tracks",
      "Regular parent-teacher progress reviews and formative assessments",
    ],
    ageGroup: "Early Years to Secondary (Sample Range)",
    mediumOfInstruction: "English Medium (with Bengali & foundational Islamic Studies)",
    scheduleSummary: "Sunday – Thursday, 8:00 AM – 1:30 PM (Sample Schedule)",
    campusLabel: "Academic Wing A — English Academy Block (Sample)",
    address: "House 12, Road 4, Academic Block A, Dhaka (Placeholder Address)",
    phone: "+880 1700-000101",
    whatsappNumber: "8801700000101",
    email: "english.academy@alqalam-edu.example",
    heroImage: {
      id: "img-english-academy-hero",
      src: "/images/english-academy-banner.jpg",
      alt: "Al Qalam English Academy official banner featuring faculty — Hasnabad, South Keraniganj, Dhaka",
    },
    heroVideo: {
      id: "vid-english-academy-students",
      src: "/images/Students outdoor video.mp4",
      poster: "/images/english-academy.jpg",
      title: "Al Qalam English Academy — Student Outdoor Moments",
      caption: "Students engaged in outdoor campus activities",
    },
    status: "published",
    isPlaceholderData: true,
    verificationNote:
      "Sample academy profile, schedule, and contact details — pending official verification by Al Qalam English Academy administration.",
  },
  {
    id: "madrasatul-qalam",
    slug: "madrasatul-qalam",
    name: "Madrasatul Qalam",
    nameBn: "মাদরাসাতুল কলম",
    shortName: "Madrasatul Qalam",
    tagline: "Authentic Quranic & Islamic Scholarship with Disciplined Tarbiyah",
    summary:
      "A dedicated Islamic educational wing nurturing accurate Quran recitation, Hifz, Arabic language, and classical Islamic studies alongside essential general subjects.",
    description: [
      "Madrasatul Qalam is committed to preserving authentic Quranic learning with Tajweed, structured memorization (Hifz), Arabic comprehension, and classical Islamic sciences taught with patience and care.",
      "Students also study foundational Bengali, English, and Mathematics so they grow into well-rounded, socially responsible contributors to their communities.",
    ],
    mission:
      "To cultivate sincere students of sacred knowledge grounded in the Quran, Sunnah, refined character (Tarbiyah), and practical life readiness.",
    highlights: [
      "Noorani Qaida, Nazirah, and Tajweed-focused Quranic mastery",
      "Supervised Hifzul Quran track with systematic daily revision (Sabak & Amukhta)",
      "Arabic language, Fiqh, Seerah, and Aqeedah fundamentals",
      "Integrated foundational Bengali, English, and Mathematics support",
    ],
    ageGroup: "Maktab, Hifz & Kitab Levels (Sample Range)",
    mediumOfInstruction: "Bengali & Arabic (with foundational English)",
    scheduleSummary: "Saturday – Thursday, 7:30 AM – 2:00 PM (Sample Schedule)",
    campusLabel: "Academic Wing B — Madrasatul Qalam Campus (Sample)",
    address: "House 18, Road 6, Madrasa Campus Wing B, Dhaka (Placeholder Address)",
    phone: "+880 1700-000202",
    whatsappNumber: "8801700000202",
    email: "madrasatul.qalam@alqalam-edu.example",
    heroImage: {
      id: "img-madrasatul-qalam-hero",
      src: "/images/madrasatul-qalam-banner.jpg",
      alt: "Madrasatul Qalam students and teachers gathered together in uniform",
    },
    status: "published",
    isPlaceholderData: true,
    verificationNote:
      "Sample madrasa profile, schedule, and contact details — pending official verification by Madrasatul Qalam administration.",
  },
];
