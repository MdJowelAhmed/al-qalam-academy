export interface HomeHeroPillar {
  id: string;
  label: string;
  title: string;
  subtitle: string;
}

export interface HomeHighlightStat {
  id: string;
  value: string;
  label: string;
  detail: string;
  iconName: "building" | "clock" | "map" | "shield";
}

export interface HomeCampusPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
}

export interface HomeStudentHighlight {
  id: string;
  studentName: string;
  district: string;
  batchName: string;
  quote: string;
}

export interface HomePageContent {
  heroPillars: HomeHeroPillar[];
  highlights: HomeHighlightStat[];
  campusPhotos: HomeCampusPhoto[];
  studentHighlights: HomeStudentHighlight[];
}

export const homePageContent: HomePageContent = {
  heroPillars: [
    {
      id: "pillar-wing-a",
      label: "উইং ০১",
      title: "Al Qalam English Academy",
      subtitle: "৪০ দিনে জিরো থেকে স্পোকেন ইংলিশ (অফলাইন ও অনলাইন)",
    },
    {
      id: "pillar-wing-b",
      label: "উইং ০২",
      title: "Madrasatul Qalam",
      subtitle: "কুরআন, হিফজ, আরবি ও আদর্শ ইসলামী শিক্ষা",
    },
    {
      id: "pillar-ethos",
      label: "মূল্যবোধ",
      title: "জ্ঞান ও আদবের সমন্বয়",
      subtitle: "শালীন, নিরাপদ ও ইসলামী পরিবেশে মানসম্মত শিক্ষা",
    },
  ],
  highlights: [
    {
      id: "stat-wings",
      value: "২টি স্বতন্ত্র উইং",
      label: "সমন্বিত শিক্ষা ব্যবস্থা",
      detail: "Al Qalam English Academy এবং Madrasatul Qalam—প্রতিটি উইংয়ে আলাদা শিক্ষক ও পরিকল্পিত সিলেবাস।",
      iconName: "building",
    },
    {
      id: "stat-batch",
      value: "৪০ দিনের ব্যাচ",
      label: "অফলাইন ও অনলাইন কোর্স",
      detail: "ক্যাম্পাসে সরাসরি অফলাইন ক্লাসকে সর্বোচ্চ অগ্রাধিকার, পাশাপাশি প্রবাসী ও দূরের শিক্ষার্থীদের জন্য অনলাইন ব্যাচ।",
      iconName: "clock",
    },
    {
      id: "stat-nationwide",
      value: "সারাদেশের শিক্ষার্থী",
      label: "নিরাপদ ও শালীন পরিবেশ",
      detail: "ঢাকাসহ দেশের বিভিন্ন জেলা থেকে শিক্ষার্থীরা এসে একসাথে শৃঙ্খলাবদ্ধ পরিবেশে ইংরেজি ও দ্বীনি শিক্ষা গ্রহণ করে।",
      iconName: "map",
    },
    {
      id: "stat-certificate",
      value: "QR-Verified রিপোর্ট",
      label: "৫টি এক্সাম ও Band Score",
      detail: "প্রতিটি ব্যাচ শেষে ৫টি স্ট্রাকচার্ড এক্সামের মাধ্যমে মূল্যায়ন ও অনলাইনে যাচাইযোগ্য QR সার্টিফিকেট প্রদান।",
      iconName: "shield",
    },
  ],
  campusPhotos: [
    {
      id: "home-campus-1",
      src: "/images/courses/offline1.jpg",
      alt: "আল-কলম ইংলিশ একাডেমির অফলাইন ক্লাসরুমে শিক্ষার্থীদের পাঠদান",
      caption: "অফলাইন ক্লাসে সরাসরি শিক্ষকের তত্ত্বাবধানে পাঠদান",
      tag: "English Academy",
    },
    {
      id: "home-campus-2",
      src: "/images/courses/offline3.jpg",
      alt: "শিক্ষার্থীদের স্পোকেন প্র্যাকটিস ও পার্টনার কনভার্সেশন সেশন",
      caption: "প্রতিদিনের স্পোকেন ও ডায়ালগ প্র্যাকটিস সেশন",
      tag: "Spoken Practice",
    },
    {
      id: "home-campus-3",
      src: "/images/madrasatul-qalam-banner.jpg",
      alt: "মাদরাসাতুল কলমের শিক্ষার্থী ও সম্মানিত উস্তাদগণ",
      caption: "মাদরাসাতুল কলমে আদব, কুরআন ও তারবিয়াহর পরিবেশ",
      tag: "Madrasatul Qalam",
    },
    {
      id: "home-campus-4",
      src: "/images/courses/offline5.jpg",
      alt: "প্রেজেন্টেশন ও স্পিচ প্রোগ্রামে শিক্ষার্থীদের অংশগ্রহণ",
      caption: "প্রেজেন্টেশন ও স্পিচ প্রোগ্রামে আত্মবিশ্বাসী অংশগ্রহণ",
      tag: "Speech Program",
    },
  ],
  studentHighlights: [
    {
      id: "home-rev-1",
      studentName: "সাব্বির হোসেন (নমুনা)",
      district: "দিনাজপুর",
      batchName: "ব্যাচ ০৬",
      quote:
        "একদম জিরো থেকে শুরু করে ৪০ দিনের প্রতিদিনকার স্পোকেন প্র্যাকটিস আর শালীন ইসলামী পরিবেশ আমাকে ইংরেজিতে কথা বলার সাহস দিয়েছে।",
    },
    {
      id: "home-rev-2",
      studentName: "মাহমুদুল হাসান (নমুনা)",
      district: "সিলেট",
      batchName: "ব্যাচ ০৭",
      quote:
        "শিক্ষকদের আন্তরিক গাইডলাইন, ভোকাবুলারি ও টেন্সের সহজ প্রয়োগ আর স্টেজে স্পিচ দেওয়ার অনুশীলন আমার জড়তা পুরোপুরি কাটিয়ে দিয়েছে।",
    },
    {
      id: "home-rev-3",
      studentName: "তানভীর আহমেদ (নমুনা)",
      district: "ঢাকা",
      batchName: "ব্যাচ ০৮",
      quote:
        "মুখস্থ না করে কীভাবে নিজেই সঠিক বাক্য তৈরি করে কথা বলতে হয়, তা এখানে হাতে-কলমে শিখেছি। প্রতিটি এক্সাম ও ফিডব্যাক দারুণ কার্যকর।",
    },
  ],
};
