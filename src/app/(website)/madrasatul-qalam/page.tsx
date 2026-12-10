import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AcademyDetailView } from "@/features/academies/academy-detail-view";
import {
  getAcademyById,
  getPrograms,
  getTeachers,
} from "@/lib/data-service";

export const metadata: Metadata = {
  title: "Madrasatul Qalam",
  description:
    "Explore Madrasatul Qalam — authentic Quranic Tajweed, Hifzul Quran, Arabic language, and Islamic sciences combined with foundational general studies.",
};

export default function MadrasatulQalamPage() {
  const academy = getAcademyById("madrasatul-qalam");
  if (!academy) notFound();

  const programs = getPrograms("madrasatul-qalam");
  const teachers = getTeachers("madrasatul-qalam");

  return (
    <AcademyDetailView
      academy={academy}
      programs={programs}
      teachers={teachers}
    />
  );
}
