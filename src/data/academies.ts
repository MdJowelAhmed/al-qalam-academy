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
    tagline:
      "ইসলামী পরিবেশে একদম জিরো থেকে সাবলীল ইংরেজি ও আত্মবিশ্বাসী ব্যক্তিত্ব গঠনের নির্ভরযোগ্য প্রতিষ্ঠান",
    summary:
      "একদম জিরো লেভেল থেকে ৪০ দিনের পরিকল্পিত অনুশীলনে আত্মবিশ্বাসের সাথে ইংরেজি বাক্য গঠন, Spoken English ও প্রেজেন্টেশন শেখার একটি নির্ভরযোগ্য প্রতিষ্ঠান।",
    description: [
      "আল-কলম ইংলিশ একাডেমি একটি পরিকল্পিত ও শৃঙ্খলাবদ্ধ ইংরেজি শিক্ষা প্রতিষ্ঠান, যেখানে একদম জিরো লেভেল থেকে ধাপে ধাপে Verb, Vocabulary, Tense, Modal ও সহজ Sentence Pattern-এর মাধ্যমে শিক্ষার্থীদের সাবলীলভাবে ইংরেজিতে কথা বলার উপযোগী করে গড়ে তোলা হয়।",
      "মুখস্থ বিদ্যার বাইরে গিয়ে প্রতিদিনের Partner Dialogue, ক্লাস প্র্যাকটিস ও নিয়মিত Speech Program-এর মাধ্যমে শিক্ষার্থীরা জড়তা কাটিয়ে নিজেই নির্ভুল বাক্য তৈরি এবং অডিয়েন্সের সামনে আত্মবিশ্বাসের সাথে প্রেজেন্টেশন দিতে শেখে—একটি শালীন ও ইসলামী আদবের পরিবেশে।",
    ],
    mission:
      "নৈতিকতা, আদব ও ইসলামী মূল্যবোধ অটুট রেখে প্রতিটি শিক্ষার্থীকে আত্মবিশ্বাসী, সাবলীল এবং দক্ষ ইংরেজি বক্তা হিসেবে গড়ে তোলাই আমাদের মূল লক্ষ্য।",
    highlights: [
      "একদম জিরো লেভেল থেকে ৪০ দিনের পরিকল্পিত ও গাইডেড ব্যাচ",
      "প্রতিদিন Partner Dialogue, Spoken Practice ও Speech Program",
      "Verb, Tense, Modal ও Sentence Pattern-এর সহজ ও বাস্তব প্রয়োগ",
      "৫টি স্ট্রাকচার্ড এক্সাম ও Overall Band Score-সহ QR-Verified সার্টিফিকেট",
    ],
    ageGroup: "মাদরাসা, স্কুল-কলেজ শিক্ষার্থী ও কর্মজীবী (সবার জন্য উপযোগী)",
    mediumOfInstruction: "সহজ বাংলা ব্যাখ্যাসহ সম্পূর্ণ প্র্যাকটিক্যাল Spoken English",
    scheduleSummary: "প্রতি ৪০ দিন পর পর নতুন ব্যাচ শুরু হয়",
    campusLabel: "হাসনাবাদ, দক্ষিণ কেরানীগঞ্জ, ঢাকা",
    address: "হাসনাবাদ, বসুন্ধরা রিভারভিউ, দক্ষিণ কেরানীগঞ্জ, ঢাকা",
    phone: "+880 1850-109813",
    whatsappNumber: "8801850109813",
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
      title: "আল-কলম ইংলিশ একাডেমি — শিক্ষার্থীদের আউটডোর অ্যাক্টিভিটি",
      caption: "আল-কলম ইংলিশ একাডেমির শিক্ষার্থীদের আউটডোর ও স্পোকেন অ্যাক্টিভিটি",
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
