import type { CoreValue, SiteConfig } from "@/types/content";

export const siteConfig: SiteConfig = {
  id: "site-al-qalam-main",
  institutionName: "Al Qalam Educational Institutions",
  institutionNameBn: "আল-কলম এডুকেশনাল ইনস্টিটিউশনস",
  tagline: "Nurturing Excellence in Modern & Islamic Education",
  taglineBn: "আধুনিক ও ইসলামী শিক্ষার সমন্বিত উৎকর্ষতা",
  description:
    "আল-কলম এডুকেশনাল ইনস্টিটিউশনস—যেখানে Al Qalam English Academy এবং Madrasatul Qalam-এর মাধ্যমে আধুনিক ইংরেজি দক্ষতা, বিশুদ্ধ কুরআন ও ইসলামী আদব-চরিত্রের সমন্বয়ে আগামী দিনের যোগ্য ও আত্মবিশ্বাসী প্রজন্ম গড়ে তোলা হয়।",
  primaryPhone: "+880 1850-109813",
  primaryEmail: "info@alqalam-edu.example",
  whatsappNumber: "8801850109813",
  establishedNote:
    "Official establishment history, accreditation details, and verified contact records will be published upon institutional confirmation.",
  demoNotice:
    "Preview Mode: Sample institutional details, schedules, and faculty profiles shown below are placeholder mock data pending official verification.",
  socialLinks: [
    {
      label: "WhatsApp",
      href: "https://wa.me/8801700000000",
      platform: "whatsapp",
    },
    {
      label: "Email",
      href: "mailto:info@alqalam-edu.example",
      platform: "email",
    },
    {
      label: "Facebook",
      href: "https://facebook.com",
      platform: "facebook",
    },
    {
      label: "YouTube",
      href: "https://youtube.com",
      platform: "youtube",
    },
  ],
};

export const institutionValues: CoreValue[] = [
  {
    id: "val-adab-character",
    title: "Adab & Moral Character",
    titleBn: "আদব ও নৈতিক চরিত্র",
    description:
      "একাডেমিক উন্নতির পাশাপাশি প্রতিটি ক্লাসে শালীনতা, সততা, বড়দের প্রতি শ্রদ্ধা এবং সুন্দর ইসলামী আদব-আখলাক চর্চাকে সর্বোচ্চ গুরুত্ব দেওয়া হয়।",
    iconName: "heart-handshake",
  },
  {
    id: "val-academic-rigor",
    title: "Structured Academic Rigor",
    titleBn: "সুশৃঙ্খল একাডেমিক মান",
    description:
      "পরিকল্পিত সিলেবাস, নিয়মিত মূল্যায়ন পরীক্ষা এবং শিক্ষকদের ব্যক্তিগত তত্ত্বাবধানের মাধ্যমে প্রতিটি শিক্ষার্থীর ধারাবাহিক উন্নতি নিশ্চিত করা হয়।",
    iconName: "book-open",
  },
  {
    id: "val-trilingual-fluency",
    title: "Language & Communication",
    titleBn: "ভাষা ও যোগাযোগ দক্ষতা",
    description:
      "প্রতিটি প্রতিষ্ঠানের লক্ষ্য অনুযায়ী সাবলীল ইংরেজি, শুদ্ধ বাংলা ও আরবি ভাষার শক্তিশালী ভিত্তি এবং আত্মবিশ্বাসী উপস্থাপনা দক্ষতা গড়ে তোলা হয়।",
    iconName: "languages",
  },
  {
    id: "val-guided-purpose",
    title: "Faith-Grounded Purpose",
    titleBn: "দ্বীনি চেতনা ও লক্ষ্য",
    description:
      "জ্ঞানার্জনকে আমানত ও ইবাদতের চেতনা হিসেবে লালন করে পরিবার, সমাজ ও উম্মাহর কল্যাণে নিবেদিত আদর্শ মানুষ হিসেবে গড়ে তোলার প্রয়াস।",
    iconName: "compass",
  },
  {
    id: "val-parent-partnership",
    title: "Parent Partnership",
    titleBn: "অভিভাবক সমন্বয়",
    description:
      "শিক্ষার্থীর অগ্রগতি, উপস্থিতি ও নৈতিক বিকাশ নিয়ে অভিভাবকদের সাথে স্বচ্ছ ও নিয়মিত যোগাযোগ রক্ষা করা হয়।",
    iconName: "users",
  },
  {
    id: "val-holistic-growth",
    title: "Holistic Student Growth",
    titleBn: "সর্বাঙ্গীণ বিকাশ",
    description:
      "স্পিচ প্রোগ্রাম, কিরাত মাহফিল, সেমিনার ও সহ-শিক্ষা কার্যক্রমের মাধ্যমে শিক্ষার্থীদের নেতৃত্বগুণ ও বাস্তব আত্মবিশ্বাস বৃদ্ধি করা হয়।",
    iconName: "award",
  },
];
