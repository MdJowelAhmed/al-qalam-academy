import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AcademyDetailView } from "@/features/academies/academy-detail-view";
import {
  getAcademyById,
  getAcademyFaqs,
  getCampusFacilities,
  getCourseAudience,
  getLearningJourneySteps,
  getPrograms,
  getStudentReviews,
  getTeachers,
} from "@/lib/data-service";

export const metadata: Metadata = {
  title: "Al Qalam English Academy",
  description:
    "Explore Al Qalam English Academy — modern English-medium education anchored in moral character, structured academics, and supportive mentorship.",
};

export default function EnglishAcademyPage() {
  const academy = getAcademyById("english-academy");
  if (!academy) notFound();

  const programs = getPrograms("english-academy");
  const teachers = getTeachers("english-academy");
  const reviews = getStudentReviews("english-academy");
  const journeySteps = getLearningJourneySteps("english-academy");
  const audienceItems = getCourseAudience("english-academy");
  const facilities = getCampusFacilities("english-academy");
  const faqs = getAcademyFaqs("english-academy");

  return (
    <AcademyDetailView
      academy={academy}
      programs={programs}
      teachers={teachers}
      reviews={reviews}
      journeySteps={journeySteps}
      audienceItems={audienceItems}
      facilities={facilities}
      faqs={faqs}
    />
  );
}
