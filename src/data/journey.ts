import type { LearningJourneyStep } from "@/types/content";

/**
 * 5-Step Learning Journey for Al Qalam English Academy.
 * Powers the interactive rotary dial & step cards section on `/english-academy`.
 */

export const learningJourneyData: LearningJourneyStep[] = [
  {
    id: "journey-ea-01",
    academyId: "english-academy",
    stepNumberBn: "স্টেপ ০১",
    titleBn: "Verb ও Vocabulary ফাউন্ডেশন",
    descriptionBn:
      "দৈনন্দিন ব্যবহারের গুরুত্বপূর্ণ Verb, প্রয়োজনীয় Vocabulary এবং সঠিক উচ্চারণ অনুশীলনের মাধ্যমে ইংরেজি শেখার একটি মজবুত ভিত্তি তৈরি করা।",
    iconName: "book-open",
    accentTone: "emerald",
    status: "published",
  },
  {
    id: "journey-ea-02",
    academyId: "english-academy",
    stepNumberBn: "স্টেপ ০২",
    titleBn: "Tense ও সঠিক বাক্য গঠন",
    descriptionBn:
      "জটিল নিয়ম মুখস্থ না করে বাস্তব জীবনের উদাহরণ ও নিয়মিত ক্লাস প্র্যাকটিসের মাধ্যমে সব Tense এবং সাবলীলভাবে সঠিক বাক্য গঠনের দক্ষতা অর্জন।",
    iconName: "layers",
    accentTone: "navy",
    status: "published",
  },
  {
    id: "journey-ea-03",
    academyId: "english-academy",
    stepNumberBn: "স্টেপ ০৩",
    titleBn: "Spoken Practice 1 ও Partner Dialogue",
    descriptionBn:
      "শিক্ষকদের সরাসরি তত্ত্বাবধানে সহপাঠীদের সাথে দৈনন্দিন কথোপকথন, প্রশ্নোত্তর ও রোল-প্লে অনুশীলনের মাধ্যমে ইংরেজিতে কথা বলার জড়তা কাটানো।",
    iconName: "message-square",
    accentTone: "gold",
    status: "published",
  },
  {
    id: "journey-ea-04",
    academyId: "english-academy",
    stepNumberBn: "স্টেপ ০৪",
    titleBn: "Spoken Practice 2 ও Speech Program",
    descriptionBn:
      "নিয়মিত স্টেজ স্পিচ, নির্ধারিত বিষয়ে প্রেজেন্টেশন এবং অডিয়েন্সের সামনে সাবলীলভাবে কথা বলার মাধ্যমে পূর্ণ আত্মবিশ্বাস গড়ে তোলা।",
    iconName: "mic",
    accentTone: "info",
    status: "published",
  },
  {
    id: "journey-ea-05",
    academyId: "english-academy",
    stepNumberBn: "স্টেপ ০৫",
    titleBn: "৫টি এক্সাম মূল্যায়ন ও QR-Verified সার্টিফিকেট",
    descriptionBn:
      "Verb/Vocabulary, Tense, Spoken 1, Spoken 2 ও Speech Program—এই ৫টি মূল্যায়নের ভিত্তিতে Overall Band Score-সহ QR-ভেরিফায়েড রিপোর্ট ফর্ম ও সার্টিফিকেট প্রদান।",
    iconName: "award",
    accentTone: "success",
    status: "published",
  },
];
