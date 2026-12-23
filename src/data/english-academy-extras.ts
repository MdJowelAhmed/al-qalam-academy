import type {
  AcademyFaqItem,
  CampusFacility,
  CourseModeOption,
  WhyLearnContent,
} from "@/types/content";

/**
 * Campus & Residential Facilities + English Academy Specific FAQs
 * for Al Qalam English Academy (`/english-academy`).
 */

export const campusFacilitiesData: CampusFacility[] = [
  {
    id: "fac-ea-islamic-env",
    academyId: "english-academy",
    titleBn: "শালীন ও নিরিবিলি ইসলামী পরিবেশ",
    descriptionBn:
      "পড়াশোনার পাশাপাশি আদব, শৃঙ্খলা এবং ইসলামী মূল্যবোধ বজায় রেখে একটি নিরাপদ ও মনোযোগী ক্যাম্পাস পরিবেশ নিশ্চিত করা হয়।",
    iconName: "shield-check",
    status: "published",
  },
  {
    id: "fac-ea-residential",
    academyId: "english-academy",
    titleBn: "আবাসিক সুবিধা ও দূরবর্তী শিক্ষার্থীদের সহায়তা",
    descriptionBn:
      "ঢাকার বাইরে (সিলেট, চট্টগ্রাম, রংপুর, খুলনা, রাজশাহী ইত্যাদি) থেকে আসা শিক্ষার্থীদের জন্য আবাসিক ব্যবস্থা ও সিট সংক্রান্ত তথ্য ভর্তির সময় অফিস থেকে নিশ্চিত করা হয়।",
    iconName: "home",
    status: "published",
  },
  {
    id: "fac-ea-small-batch",
    academyId: "english-academy",
    titleBn: "ছোট ব্যাচ সাইজ ও পর্যাপ্ত অনুশীলনের সুযোগ",
    descriptionBn:
      "প্রতিটি ব্যাচে সীমিত সংখ্যক শিক্ষার্থী রাখা হয়, যাতে ক্লাসে সবাই আলাদাভাবে ইংরেজিতে কথা বলার ও প্রশ্ন করার সুযোগ পায়।",
    iconName: "users",
    status: "published",
  },
  {
    id: "fac-ea-mentorship",
    academyId: "english-academy",
    titleBn: "শিক্ষকদের নিবিড় ও ব্যক্তিগত তত্ত্বাবধান",
    descriptionBn:
      "দুর্বল শিক্ষার্থীদের আলাদাভাবে চিহ্নিত করে শিক্ষকদের সরাসরি গাইডলাইন, উচ্চারণ সংশোধন এবং নিয়মিত উৎসাহ প্রদান করা হয়।",
    iconName: "user-check",
    status: "published",
  },
  {
    id: "fac-ea-assessments",
    academyId: "english-academy",
    titleBn: "নিয়মিত মূল্যায়ন ও ৫টি স্ট্রাকচার্ড এক্সাম",
    descriptionBn:
      "Verb/Vocabulary, Tense, Spoken 1, Spoken 2 এবং Speech Program—নিয়মিত পরীক্ষার মাধ্যমে প্রতিটি শিক্ষার্থীর বাস্তব অগ্রগতি যাচাই করা হয়।",
    iconName: "clipboard-check",
    status: "published",
  },
  {
    id: "fac-ea-discipline",
    academyId: "english-academy",
    titleBn: "নামাজ, আদব ও সুশৃঙ্খল দৈনিক রুটিন",
    descriptionBn:
      "জামাতের সাথে নামাজ, সময়ানুবর্তিতা এবং পারস্পরিক শ্রদ্ধাবোধের চর্চা শিক্ষার্থীদের চরিত্র ও আত্মবিশ্বাস উভয়ই গড়ে তোলে।",
    iconName: "clock",
    status: "published",
  },
];

export const academyFaqsData: AcademyFaqItem[] = [
  {
    id: "faq-ea-zero",
    academyId: "english-academy",
    questionBn: "একদম জিরো লেভেল থেকে কি আমি ইংরেজি শিখতে পারবো?",
    answerBn:
      "হ্যাঁ, অবশ্যই পারবেন। আমাদের কোর্সটি এমনভাবে সাজানো হয়েছে যাতে একদম শূন্য থেকে শুরু করা শিক্ষার্থীরাও ধাপে ধাপে Verb, Vocabulary, Tense, Modal ও সহজ Sentence Pattern আয়ত্ত করে নিজেই বাক্য তৈরি করতে এবং ইংরেজিতে কথা বলতে পারে।",
    status: "published",
  },
  {
    id: "faq-ea-40days",
    academyId: "english-academy",
    questionBn: "৪০ দিনের ব্যাচে কতটুকু উন্নতি হবে?",
    answerBn:
      "নিয়মিত ক্লাস, প্রতিদিনের Partner Dialogue, Vocabulary প্র্যাকটিস এবং Speech Program-এ অংশ নিলে ৪০ দিনেই ইংরেজি বলার জড়তা কেটে যাবে এবং আপনি আত্মবিশ্বাসের সাথে দৈনন্দিন কথোপকথন ও প্রেজেন্টেশন দিতে পারবেন ইনশাআল্লাহ।",
    status: "published",
  },
  {
    id: "faq-ea-hostel",
    academyId: "english-academy",
    questionBn:
      "ঢাকার বাইরে (সিলেট, চট্টগ্রাম, রংপুর, খুলনা ইত্যাদি) থেকে আসলে থাকার ব্যবস্থা আছে কি?",
    answerBn:
      "দেশের বিভিন্ন জেলা থেকে শিক্ষার্থীরা আমাদের ব্যাচে অংশগ্রহণ করে। আবাসিক সিট সংখ্যা, থাকা-খাওয়ার নিয়মাবলি ও বর্তমান সুবিধা সম্পর্কে নিশ্চিত তথ্য জানতে অনুগ্রহ করে সরাসরি আমাদের অফিসের ফোন বা হোয়াটসঅ্যাপে যোগাযোগ করুন।",
    status: "published",
  },
  {
    id: "faq-ea-fees-schedule",
    academyId: "english-academy",
    questionBn: "ভর্তি ফি, আসন্ন ব্যাচের তারিখ এবং ক্লাসের সময়সূচি কীভাবে জানবো?",
    answerBn:
      "প্রতি ৪০ দিন পর পর নতুন ব্যাচ শুরু হয়। আসন্ন ব্যাচের নির্দিষ্ট তারিখ, ভর্তি ফি ও ক্লাস শিডিউল জানতে আমাদের অফিস নম্বরে কল করুন অথবা নিচের WhatsApp বাটনে মেসেজ দিন।",
    status: "published",
  },
  {
    id: "faq-ea-certificate",
    academyId: "english-academy",
    questionBn: "কোর্স শেষে কি সার্টিফিকেট দেওয়া হয়?",
    answerBn:
      "হ্যাঁ, কোর্স শেষে ৫টি এক্সামের (Verb & Vocabulary, Tense, Spoken 1, Spoken 2 ও Speech Program) মূল্যায়নের ভিত্তিতে Overall Band Score-সহ একটি ইউনিক QR-Verified Academic Assessment Report Form ও সার্টিফিকেট প্রদান করা হয়।",
    status: "published",
  },
  {
    id: "faq-ea-madrasa-bg",
    academyId: "english-academy",
    questionBn:
      "মাদরাসা বা বাংলা মিডিয়ামের শিক্ষার্থীরা কি সহজে মানিয়ে নিতে পারবে?",
    answerBn:
      "অবশ্যই। আমাদের পাঠদান পদ্ধতি সম্পূর্ণ সহজ ও বাংলা-সহায়ক ব্যাখ্যায় পরিচালিত, যাতে মাদরাসা ও বাংলা মিডিয়াম ব্যাকগ্রাউন্ডের শিক্ষার্থীরাও কোনো ভীতি ছাড়াই স্বাচ্ছন্দ্যে ইংরেজি শিখতে পারে।",
    status: "published",
  },
];

export const courseModesData: CourseModeOption[] = [
  {
    id: "mode-ea-offline",
    academyId: "english-academy",
    mode: "offline",
    isPreferred: true,
    badgeBn: "সবচেয়ে কার্যকরী • আমাদের প্রথম পছন্দ",
    titleBn: "অফলাইন কোর্স (সরাসরি ক্যাম্পাস)",
    subtitleBn: "৪০ দিনের নিবিড় প্র্যাকটিক্যাল Spoken English ও Grammar ব্যাচ",
    descriptionBn:
      "দ্রুত ইংরেজি বলার জড়তা কাটাতে আমরা অফলাইন কোর্সকেই সবচেয়ে বেশি প্রাধান্য দিই। সরাসরি শিক্ষকদের সামনে বসে প্র্যাকটিস, সহপাঠীদের সাথে দৈনন্দিন কথোপকথন এবং স্টেজ প্রেজেন্টেশনের ফলে শিক্ষার্থীরা সবচেয়ে দ্রুত ও বাস্তব উন্নতি অর্জন করে।",
    highlightsBn: [
      "শিক্ষকদের সরাসরি তত্ত্বাবধানে মুখোমুখি Spoken Practice ও উচ্চারণ সংশোধন",
      "প্রতিদিন সহপাঠীদের সাথে Partner Dialogue ও লাইভ স্টেজ Speech Program",
      "শালীন ইসলামী ক্যাম্পাস পরিবেশ ও দূরবর্তী শিক্ষার্থীদের আবাসিক সহায়তা",
      "৪০ দিনের সুশৃঙ্খল রুটিনে শতভাগ মনোযোগ ও তাৎক্ষণিক ফিডব্যাক",
      "৫টি স্ট্রাকচার্ড এক্সাম ও Overall Band Score-সহ QR-Verified সার্টিফিকেট",
    ],
    ctaLabelBn: "অফলাইন ব্যাচে ভর্তি হোন",
    images: [
      {
        id: "img-offline-1",
        src: "/images/courses/offline1.jpg",
        alt: "Al Qalam English Academy offline classroom session 1",
      },
      {
        id: "img-offline-2",
        src: "/images/courses/offline2.jpg",
        alt: "Al Qalam English Academy offline classroom session 2",
      },
      {
        id: "img-offline-3",
        src: "/images/courses/offline3.jpg",
        alt: "Al Qalam English Academy offline spoken practice 3",
      },
      {
        id: "img-offline-4",
        src: "/images/courses/offline4.jpg",
        alt: "Al Qalam English Academy offline student activity 4",
      },
      {
        id: "img-offline-5",
        src: "/images/courses/offline5.jpg",
        alt: "Al Qalam English Academy offline presentation session 5",
      },
      {
        id: "img-offline-6",
        src: "/images/courses/offline6.jpg",
        alt: "Al Qalam English Academy offline campus batch 6",
      },
    ],
    status: "published",
  },
  {
    id: "mode-ea-online",
    academyId: "english-academy",
    mode: "online",
    isPreferred: false,
    badgeBn: "দূর থেকে শেখার সুবিধা",
    titleBn: "অনলাইন কোর্স (লাইভ ক্লাস)",
    subtitleBn: "যারা ক্যাম্পাসে আসতে পারছেন না—তাদের জন্য ঘরে বসেই লাইভ ক্লাস",
    descriptionBn:
      "কর্মব্যস্ততা, পড়াশোনার চাপ বা দূরত্বের কারণে যারা সরাসরি ক্যাম্পাসে উপস্থিত হতে পারছেন না, তারা দেশ-বিদেশের যেকোনো প্রান্ত থেকে আমাদের ইন্টারঅ্যাক্টিভ লাইভ অনলাইন ব্যাচে যুক্ত হয়ে একদম জিরো থেকে ইংরেজি শিখতে পারবেন।",
    highlightsBn: [
      "ঘরে বসেই শিক্ষকদের সাথে সরাসরি লাইভ ইন্টারঅ্যাক্টিভ ক্লাস",
      "জিরো থেকে Verb, Tense, Modal, Conditional ও Sentence Pattern শিক্ষা",
      "অনলাইন Spoken Practice, প্রশ্নোত্তর ও নিয়মিত হোমওয়ার্ক ফিডব্যাক",
      "দেশ ও প্রবাসের যেকোনো জায়গা থেকে সহজে অংশগ্রহণের সুযোগ",
    ],
    ctaLabelBn: "অনলাইন ব্যাচ সম্পর্কে জানুন",
    images: [
      {
        id: "img-online-1",
        src: "/images/courses/online1.jpg",
        alt: "Al Qalam English Academy online live class 1",
      },
      {
        id: "img-online-2",
        src: "/images/courses/online2.jpg",
        alt: "Al Qalam English Academy online live class 2",
      },
      {
        id: "img-online-3",
        src: "/images/courses/online3.jpg",
        alt: "Al Qalam English Academy online interactive session 3",
      },
      {
        id: "img-online-4",
        src: "/images/courses/online4.jpg",
        alt: "Al Qalam English Academy online spoken practice 4",
      },
    ],
    status: "published",
  },
];

export const whyLearnWithUsData: WhyLearnContent[] = [
  {
    id: "why-ea-25-limit",
    academyId: "english-academy",
    maxSeats: 25,
    maxSeatsBn: "২৫",
    spotlightBadgeBn: "অফলাইন ব্যাচ • সীমিত আসন নীতিমালা",
    spotlightHeadlineBn: "প্রতিটি অফলাইন ব্যাচে সর্বোচ্চ ২৫ জন শিক্ষার্থী",
    spotlightSummaryBn:
      "ভিড়ভাট্টা ক্লাসরুমে শুধু লেকচার শুনে ইংরেজি শেখা যায় না। তাই আমরা ইচ্ছাকৃতভাবেই প্রতিটি অফলাইন ব্যাচে মাত্র ২৫ জন শিক্ষার্থী ভর্তি করি—যাতে সবাইকে সমান গুরুত্ব দিয়ে সহজে, শৃঙ্খলার সাথে ও নিবিড় তত্ত্বাবধানে গড়ে তোলা যায়।",
    comparisonOthersBn: "সাধারণ ব্যাচ: ৬০–১০০+ শিক্ষার্থী",
    comparisonOursBn: "আল-কলম অফলাইন ব্যাচ: সর্বোচ্চ ২৫ জন",
    reasons: [
      {
        id: "why-ea-time",
        stepBn: "০১",
        titleBn: "প্রতিটি শিক্ষার্থীর জন্য পর্যাপ্ত সময়",
        descriptionBn:
          "ব্যাচ সাইজ মাত্র ২৫ জন হওয়ায় শিক্ষক প্রতিটি ক্লাসে প্রত্যেকের প্রতি আলাদা মনোযোগ দিতে পারেন—কেউ কখনো পেছনে পড়ে থাকে না।",
        iconName: "clock",
      },
      {
        id: "why-ea-identify",
        stepBn: "০২",
        titleBn: "ব্যক্তিগত সমস্যা ও দুর্বলতা চিহ্নিতকরণ",
        descriptionBn:
          "কার উচ্চারণে জড়তা, কার টেন্স বা ভোকাবুলারিতে দুর্বলতা কিংবা কে বাক্য সাজাতে আটকে যাচ্ছে—প্রতিটি শিক্ষার্থীর প্রকৃত সমস্যা আলাদাভাবে শনাক্ত করা হয়।",
        iconName: "search-check",
      },
      {
        id: "why-ea-solve",
        stepBn: "০৩",
        titleBn: "সরাসরি ও কার্যকর সমাধান প্রদান",
        descriptionBn:
          "শুধু সমস্যা চিহ্নিত করেই নয়; শিক্ষকদের নিবিড় গাইডলাইন ও হাতে-কলমে প্র্যাকটিসের মাধ্যমে ক্লাসেই প্রতিটি ভুল শুধরে দুর্বলতা দূর করা হয়।",
        iconName: "wrench",
      },
      {
        id: "why-ea-easy-class",
        stepBn: "০৪",
        titleBn: "সহজ ও প্রাণবন্ত ক্লাস পরিচালনা",
        descriptionBn:
          "সীমিত সংখ্যক শিক্ষার্থী থাকায় Partner Dialogue, Spoken Practice, প্রশ্নোত্তর ও Speech Program অত্যন্ত সহজে, শৃঙ্খলার সাথে এবং সবার অংশগ্রহণে সম্পন্ন হয়।",
        iconName: "users",
      },
    ],
    status: "published",
  },
];
