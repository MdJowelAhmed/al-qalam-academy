import type { CoreValue, SiteConfig } from "@/types/content";

export const siteConfig: SiteConfig = {
  id: "site-al-qalam-main",
  institutionName: "Al Qalam Educational Institutions",
  institutionNameBn: "আল-কলম এডুকেশনাল ইনস্টিটিউশনস",
  tagline: "Nurturing Excellence in Modern & Islamic Education",
  taglineBn: "আধুনিক ও ইসলামী শিক্ষার সমন্বিত উৎকর্ষতা",
  description:
    "Al Qalam Educational Institutions unites Al Qalam English Academy and Madrasatul Qalam to cultivate strong moral character, academic rigor, and lifelong curiosity.",
  primaryPhone: "+880 1700-000000",
  primaryEmail: "info@alqalam-edu.example",
  whatsappNumber: "8801700000000",
  establishedNote:
    "Official establishment history, accreditation details, and verified contact records will be published upon institutional confirmation.",
  demoNotice:
    "Preview Mode: Sample institutional details, schedules, and faculty profiles shown below are placeholder mock data pending official verification.",
  heroVideo: {
    id: "vid-campus-students-outdoor",
    src: "/images/Students outdoor video.mp4",
    poster: "/images/campus-hero.jpg",
    title: "Al Qalam Students Outdoor Activity",
    caption: "Student outdoor moments at Al Qalam Educational Institutions",
  },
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
      "Every classroom places respect, truthfulness, and compassionate discipline alongside academic progress.",
    iconName: "heart-handshake",
  },
  {
    id: "val-academic-rigor",
    title: "Structured Academic Rigor",
    titleBn: "সুশৃঙ্খল একাডেমিক মান",
    description:
      "Thoughtfully paced curricula with regular assessments, clear learning milestones, and attentive teacher mentorship.",
    iconName: "book-open",
  },
  {
    id: "val-trilingual-fluency",
    title: "Language & Communication",
    titleBn: "ভাষা ও যোগাযোগ দক্ষতা",
    description:
      "Dedicated emphasis on clear English, Bengali, and Arabic foundations tailored to each academy's academic track.",
    iconName: "languages",
  },
  {
    id: "val-guided-purpose",
    title: "Faith-Grounded Purpose",
    titleBn: "দ্বীনি চেতনা ও লক্ষ্য",
    description:
      "Encouraging students to pursue knowledge as a lifelong trust (Amanah) benefiting both family and society.",
    iconName: "compass",
  },
  {
    id: "val-parent-partnership",
    title: "Parent Partnership",
    titleBn: "অভিভাবক সমন্বয়",
    description:
      "Transparent communication with families so home values and classroom guidance reinforce one another.",
    iconName: "users",
  },
  {
    id: "val-holistic-growth",
    title: "Holistic Student Growth",
    titleBn: "সর্বাঙ্গীণ বিকাশ",
    description:
      "Co-curricular seminars, recitation circles, public speaking, and community service build balanced confidence.",
    iconName: "award",
  },
];
