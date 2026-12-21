import type { NavigationLink } from "@/types/content";

export const mainNavigation: NavigationLink[] = [
  {
    id: "nav-home",
    label: "Home",
    href: "/",
  },
  {
    id: "nav-about",
    label: "About",
    href: "/about",
  },
  {
    id: "nav-academies",
    label: "Academies",
    href: "/english-academy",
    children: [
      {
        id: "nav-english-academy",
        label: "Al Qalam English Academy",
        href: "/english-academy",
        description:
          "Modern English-medium education anchored in moral character and analytical thinking.",
      },
      {
        id: "nav-madrasatul-qalam",
        label: "Madrasatul Qalam",
        href: "/madrasatul-qalam",
        description:
          "Authentic Quranic, Arabic, and Islamic sciences combined with foundational general studies.",
      },
    ],
  },
  {
    id: "nav-programs",
    label: "Programs",
    href: "/programs",
  },
  {
    id: "nav-activities",
    label: "Activities",
    href: "/activities",
  },
  {
    id: "nav-news",
    label: "News & Notices",
    href: "/news",
  },
  {
    id: "nav-gallery",
    label: "Gallery",
    href: "/gallery",
  },
  {
    id: "nav-contact",
    label: "Contact",
    href: "/contact",
  },
];

export const footerNavigation = {
  institutions: [
    { id: "foot-about", label: "About Al Qalam", href: "/about" },
    {
      id: "foot-english",
      label: "Al Qalam English Academy",
      href: "/english-academy",
    },
    {
      id: "foot-madrasa",
      label: "Madrasatul Qalam",
      href: "/madrasatul-qalam",
    },
    { id: "foot-programs", label: "Programs & Courses", href: "/programs" },
    { id: "foot-verify", label: "Verify a Certificate", href: "/verify" },
  ],
  campusLife: [
    { id: "foot-activities", label: "Activities & Events", href: "/activities" },
    { id: "foot-news", label: "News & Notices", href: "/news" },
    { id: "foot-gallery", label: "Photo Gallery", href: "/gallery" },
    { id: "foot-contact", label: "Admissions & Contact", href: "/contact" },
  ],
};
