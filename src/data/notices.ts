import type { Notice } from "@/types/content";

export const noticesData: Notice[] = [
  {
    id: "notice-001",
    slug: "sample-admissions-inquiry-window",
    academyScope: "both",
    title: "Admissions Inquiry Desk Open for Upcoming Academic Session (Sample)",
    titleBn: "আসন্ন শিক্ষাবর্ষের ভর্তি তথ্য ডেস্ক চালু (নমুনা নোটিশ)",
    category: "Admissions",
    publishedAt: "2026-12-01",
    summary:
      "Parents interested in Al Qalam English Academy or Madrasatul Qalam may contact the respective academy office for official admission dates and assessment procedures.",
    body: [
      "This is a sample notice demonstrating how official admissions announcements will appear once published via the future Admin Dashboard.",
      "Please note that exact admission dates, fee structures, and seat availability are confirmed directly by each academy's admissions office.",
      "Families are encouraged to reach out via the dedicated phone or WhatsApp contact for either Al Qalam English Academy or Madrasatul Qalam.",
    ],
    isPinned: true,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "notice-002",
    slug: "english-academy-term-assessment-schedule",
    academyScope: "english-academy",
    title: "Term Assessment & Parent Consultation Guidelines (Sample)",
    titleBn: "টার্ম মূল্যায়ন ও অভিভাবক মতবিনিময় নির্দেশিকা (নমুনা)",
    category: "Academic",
    publishedAt: "2026-11-22",
    summary:
      "Sample academic calendar update outlining revision weeks and individual parent–teacher report card meetings for Al Qalam English Academy.",
    body: [
      "This placeholder notice illustrates term assessment communication for Al Qalam English Academy parents.",
      "Revision worksheets and parent consultation slots are shared through official classroom circulars once verified.",
    ],
    isPinned: false,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "notice-003",
    slug: "madrasatul-qalam-hifz-revision-review",
    academyScope: "madrasatul-qalam",
    title: "Monthly Hifz & Nazirah Progress Review Schedule (Sample)",
    titleBn: "মাসিক হিফজ ও নাযেরা অগ্রগতি মূল্যায়ন সূচি (নমুনা)",
    category: "Academic",
    publishedAt: "2026-11-15",
    summary:
      "Sample notice for Madrasatul Qalam guardians regarding monthly Tajweed evaluation and Sabak-Amukhta progress reports.",
    body: [
      "This placeholder notice demonstrates how Madrasatul Qalam shares Hifz and Nazirah evaluation schedules with families.",
      "Guardians are invited to review daily revision diaries with their child's assigned Ustad.",
    ],
    isPinned: false,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "notice-004",
    slug: "winter-campus-timing-advisory",
    academyScope: "both",
    title: "Seasonal Campus Timing Advisory (Sample)",
    titleBn: "শীতকালীন ক্যাম্পাস সময়সূচি সংক্রান্ত বিজ্ঞপ্তি (নমুনা)",
    category: "General",
    publishedAt: "2026-11-04",
    summary:
      "Sample seasonal timing reminder ensuring comfortable morning arrival hours for students across both wings.",
    body: [
      "This placeholder notice represents seasonal schedule updates published for parents and transport coordinators.",
      "Always verify official arrival and dismissal times directly with your academy office.",
    ],
    isPinned: false,
    status: "published",
    isPlaceholderData: true,
  },
];
