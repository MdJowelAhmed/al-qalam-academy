import type { CourseAudienceItem } from "@/types/content";

/**
 * Target audience profiles for the "কাদের জন্য আমাদের এই কোর্স?" section
 * on Al Qalam English Academy (`/english-academy`).
 */

export const courseAudienceData: CourseAudienceItem[] = [
  {
    id: "aud-ea-zero",
    academyId: "english-academy",
    badgeBn: "একদম শুরু থেকে",
    titleBn: "যারা একদম জিরো থেকে ইংরেজি শিখতে চান",
    descriptionBn:
      "ইংরেজির বেসিক দুর্বল বা আগে কখনো স্পোকেন শেখেননি—ভয় পাওয়ার কিছু নেই। আমরা একদম প্রথম ধাপ থেকে সহজভাবে হাত ধরে শেখাই।",
    iconName: "sprout",
    status: "published",
  },
  {
    id: "aud-ea-hesitation",
    academyId: "english-academy",
    badgeBn: "জড়তা কাটানো",
    titleBn: "যারা বুঝতে পারেন, কিন্তু কথা বলতে ভয় পান",
    descriptionBn:
      "মনে কথা থাকে কিন্তু বলার সময় আটকে যান—নিয়মিত Partner Dialogue ও ক্লাস প্র্যাকটিসের মাধ্যমে আপনার জড়তা পুরোপুরি কেটে যাবে।",
    iconName: "message-circle-question",
    status: "published",
  },
  {
    id: "aud-ea-sentences",
    academyId: "english-academy",
    badgeBn: "সঠিক বাক্য গঠন",
    titleBn: "যারা নিজেই আত্মবিশ্বাসের সাথে বাক্য বানাতে চান",
    descriptionBn:
      "মুখস্থ বিদ্যা নয়—Verb, Tense, Modal ও সহজ Sentence Pattern আয়ত্ত করে নিজেই নির্ভুল ইংরেজি বাক্য তৈরি করার দক্ষতা অর্জন করবেন।",
    iconName: "pen-tool",
    status: "published",
  },
  {
    id: "aud-ea-all-learners",
    academyId: "english-academy",
    badgeBn: "সবার জন্য উপযোগী",
    titleBn: "মাদরাসা, স্কুল-কলেজ শিক্ষার্থী ও কর্মজীবী",
    descriptionBn:
      "যারা শালীন ও ইসলামী পরিবেশে অল্প সময়ে পরিকল্পিত অনুশীলনের মাধ্যমে সহজে ইংরেজিতে কথা বলার অভ্যাস গড়তে চান।",
    iconName: "users",
    status: "published",
  },
];
