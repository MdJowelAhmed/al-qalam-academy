import type { Activity } from "@/types/content";

export const activitiesData: Activity[] = [
  {
    id: "act-qiraat-mahfil",
    slug: "annual-qiraat-and-seerah-assembly",
    academyScope: "madrasatul-qalam",
    title: "Annual Qira'at & Seerah Assembly (Sample)",
    category: "Islamic",
    date: "2026-11-18",
    location: "Madrasatul Qalam Main Hall (Sample)",
    summary:
      "A dignified gathering celebrating beautiful Quranic recitation, Seerah reflections, and student Nasheed presentations.",
    details:
      "Sample event entry illustrating co-curricular Islamic assemblies hosted at Madrasatul Qalam to build students' confidence in Tajweed and prophetic history.",
    image: {
      id: "img-act-qiraat",
      src: "/images/madrasatul-qalam.jpg",
      alt: "Islamic learning hall prepared for Qira'at and Seerah assembly",
    },
    featured: true,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "act-english-elocution",
    slug: "english-reading-and-elocution-day",
    academyScope: "english-academy",
    title: "English Reading & Elocution Showcase (Sample)",
    category: "Academic",
    date: "2026-10-24",
    location: "English Academy Auditorium (Sample)",
    summary:
      "Students present prepared speeches, storytelling readings, and collaborative vocabulary showcases before parents and teachers.",
    details:
      "Sample event entry illustrating Al Qalam English Academy's emphasis on articulate expression, listening skills, and stage composure.",
    image: {
      id: "img-act-elocution",
      src: "/images/english-academy.jpg",
      alt: "Auditorium prepared for English reading and elocution showcase",
    },
    featured: true,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "act-parent-workshop",
    slug: "parent-teacher-tarbiyah-dialogue",
    academyScope: "both",
    title: "Parent–Teacher Tarbiyah & Academic Dialogue (Sample)",
    category: "Community",
    date: "2026-10-05",
    location: "Al Qalam Campus Courtyard Hall (Sample)",
    summary:
      "An interactive orientation bringing together families from both academies to align home study routines and character mentorship.",
    details:
      "Sample event entry highlighting collaborative parent engagement across both Al Qalam English Academy and Madrasatul Qalam.",
    image: {
      id: "img-act-parent",
      src: "/images/campus-hero.jpg",
      alt: "Al Qalam campus courtyard welcoming parents and teachers",
    },
    featured: true,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "act-science-exhibition",
    slug: "young-scholars-science-and-book-fair",
    academyScope: "english-academy",
    title: "Young Scholars Science & Book Exhibition (Sample)",
    category: "Co-Curricular",
    date: "2026-09-14",
    location: "Academic Wing A Library (Sample)",
    summary:
      "Hands-on student science models, bilingual reading corners, and curated book displays encouraging independent curiosity.",
    details:
      "Sample event entry illustrating project-based exploration and reading culture at Al Qalam English Academy.",
    image: {
      id: "img-act-science",
      src: "/images/english-academy.jpg",
      alt: "Academic library set up for student science and book exhibition",
    },
    featured: false,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "act-ramadan-prep",
    slug: "ramadan-readiness-and-charity-drive",
    academyScope: "both",
    title: "Community Compassion & Readiness Workshop (Sample)",
    category: "Community",
    date: "2026-08-29",
    location: "Joint Campus Initiative (Sample)",
    summary:
      "Guided lessons on gratitude, neighborly care, and student-led community support activities supervised by faculty.",
    details:
      "Sample community initiative demonstrating shared values of empathy and service across both institutions.",
    image: {
      id: "img-act-community",
      src: "/images/english-academy.jpg",
      alt: "Hall prepared for student community workshop",
    },
    featured: false,
    status: "published",
    isPlaceholderData: true,
  },
];
