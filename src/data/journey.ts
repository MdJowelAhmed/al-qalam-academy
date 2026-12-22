import type { LearningJourneyStep } from "@/types/content";

/**
 * 9-Step Learning Journey for Al Qalam English Academy.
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
    titleBn: "Modal Verb-এর বাস্তব প্রয়োগ",
    descriptionBn:
      "Can, Could, Should, Must, Would, Might-সহ সব Modal Verb ব্যবহার করে ভদ্র অনুরোধ, পরামর্শ, সম্ভাবনা ও মতামত স্বাভাবিকভাবে প্রকাশ করা শেখা।",
    iconName: "sliders",
    accentTone: "gold",
    status: "published",
  },
  {
    id: "journey-ea-04",
    academyId: "english-academy",
    stepNumberBn: "স্টেপ ০৪",
    titleBn: "Conditional Sentences অনুশীলন",
    descriptionBn:
      "Zero, First, Second ও Third Conditional-এর সহজ কাঠামো আয়ত্ত করে শর্তসাপেক্ষ ও বাস্তবধর্মী ইংরেজি বাক্য সাবলীলভাবে তৈরি করা।",
    iconName: "git-branch",
    accentTone: "info",
    status: "published",
  },
  {
    id: "journey-ea-05",
    academyId: "english-academy",
    stepNumberBn: "স্টেপ ০৫",
    titleBn: "Spoken Sentence Patterns",
    descriptionBn:
      "বারবার ব্যবহৃত আধুনিক ইংরেজি Sentence Pattern অনুশীলনের মাধ্যমে যেকোনো পরিস্থিতিতে দ্রুত ও নির্ভুলভাবে কথা বলার কাঠামো আয়ত্ত করা।",
    iconName: "layout-grid",
    accentTone: "success",
    status: "published",
  },
  {
    id: "journey-ea-06",
    academyId: "english-academy",
    stepNumberBn: "স্টেপ ০৬",
    titleBn: "Daily Common Usage Sentences",
    descriptionBn:
      "ঘর, ক্যাম্পাস, বাজার, অফিস ও দৈনন্দিন কথোপকথনে সবচেয়ে বেশি ব্যবহৃত ইংরেজি বাক্যগুলো নিয়মিত অনুশীলনের মাধ্যমে মুখস্থ না করে অভ্যাসে পরিণত করা।",
    iconName: "message-circle",
    accentTone: "emerald",
    status: "published",
  },
  {
    id: "journey-ea-07",
    academyId: "english-academy",
    stepNumberBn: "স্টেপ ০৭",
    titleBn: "Spoken Practice ও Partner Dialogue",
    descriptionBn:
      "শিক্ষকদের সরাসরি তত্ত্বাবধানে সহপাঠীদের সাথে জোড়ায় জোড়ায় কথোপকথন, প্রশ্নোত্তর ও রোল-প্লে প্র্যাকটিসের মাধ্যমে ইংরেজি বলার জড়তা সম্পূর্ণ কাটানো।",
    iconName: "message-square",
    accentTone: "navy",
    status: "published",
  },
  {
    id: "journey-ea-08",
    academyId: "english-academy",
    stepNumberBn: "স্টেপ ০৮",
    titleBn: "Presentations ও Speech Program",
    descriptionBn:
      "নির্ধারিত বিষয়ে নিয়মিত স্টেজ প্রেজেন্টেশন, স্পিচ প্রোগ্রাম এবং অডিয়েন্সের সামনে দাঁড়িয়ে আত্মবিশ্বাসের সাথে ইংরেজিতে বক্তব্য উপস্থাপন করা।",
    iconName: "mic",
    accentTone: "gold",
    status: "published",
  },
  {
    id: "journey-ea-09",
    academyId: "english-academy",
    stepNumberBn: "স্টেপ ০৯",
    titleBn: "৫টি এক্সাম মূল্যায়ন ও QR-Verified সার্টিফিকেট",
    descriptionBn:
      "Verb/Vocabulary, Tense, Spoken 1, Spoken 2 ও Speech Program—এই ৫টি মূল্যায়নের ভিত্তিতে Overall Band Score-সহ QR-ভেরিফায়েড রিপোর্ট ফর্ম ও সার্টিফিকেট প্রদান।",
    iconName: "award",
    accentTone: "success",
    status: "published",
  },
];
