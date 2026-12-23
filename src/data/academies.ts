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
    tagline: "বিশুদ্ধ কুরআন, হিফজ ও আদর্শ ইসলামী তারবিয়াহর নির্ভরযোগ্য দ্বীনি প্রতিষ্ঠান",
    summary:
      "তাজবীদসহ বিশুদ্ধ কুরআন শিক্ষা, হিফজুল কুরআন, আরবি ভাষা ও প্রয়োজনীয় দ্বীনি ইলমের পাশাপাশি আদব-আখলাক ও মৌলিক সাধারণ শিক্ষার সমন্বিত ইসলামী বিদ্যাপীঠ।",
    description: [
      "মাদরাসাতুল কলম অত্যন্ত যত্ন, আদব ও সুশৃঙ্খল পদ্ধতিতে নূরানী, নাযেরা, তাজবীদসহ বিশুদ্ধ কুরআন তিলাওয়াত, হিফজুল কুরআন এবং আরবি ও ইসলামী জ্ঞানের ভিত্তি গড়ে তুলতে নিবেদিত।",
      "দ্বীনি শিক্ষার পাশাপাশি শিক্ষার্থীদের জন্য বাংলা, ইংরেজি ও গণিতের মৌলিক শিক্ষাও সমন্বিতভাবে প্রদান করা হয়, যাতে তারা দ্বীন ও দুনিয়ার কল্যাণে যোগ্য ও দায়িত্বশীল মানুষ হিসেবে বেড়ে ওঠে।",
    ],
    mission:
      "কুরআন-সুন্নাহর বিশুদ্ধ জ্ঞান, উত্তম তারবিয়াহ ও আদর্শ চরিত্রের সমন্বয়ে নিষ্ঠাবান ও যোগ্য তালেবে ইলম গড়ে তোলাই আমাদের মূল লক্ষ্য।",
    highlights: [
      "নূরানী কায়দা, নাযেরা ও তাজবীদসহ বিশুদ্ধ কুরআন শিক্ষার সুশৃঙ্খল ব্যবস্থা",
      "অভিজ্ঞ হাফেজ উস্তাদদের তত্ত্বাবধানে সবক, সাতসবক ও আমুখতাভিত্তিক হিফজ বিভাগ",
      "আরবি ভাষা, ফিকহ, সীরাত ও আকীদার মৌলিক পাঠদান ও আমলি তারবিয়াহ",
      "সমন্বিত মৌলিক বাংলা, ইংরেজি ও গণিত শিক্ষার ব্যবস্থা",
    ],
    ageGroup: "মক্তব, নূরানী, হিফজ ও কিতাব বিভাগ (নমুনা তথ্য)",
    mediumOfInstruction: "বাংলা ও আরবি (মৌলিক ইংরেজিসহ)",
    scheduleSummary: "শনিবার – বৃহস্পতিবার, সকাল ৭:৩০ – দুপুর ২:০০ (নমুনা সময়সূচি)",
    campusLabel: "একাডেমিক উইং বি — মাদরাসাতুল কলম ক্যাম্পাস, ঢাকা",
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
