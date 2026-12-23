import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AcademyDetailView } from "@/features/academies/academy-detail-view";
import {
  getAcademyById,
  getAcademyFaqs,
  getCampusFacilities,
  getCourseAudience,
  getCourseModes,
  getLearningJourneySteps,
  getStudentReviews,
  getTeachers,
  getWhyLearnWithUs,
} from "@/lib/data-service";

export const metadata: Metadata = {
  title: "Al Qalam English Academy",
  description:
    "Explore Al Qalam English Academy — modern English-medium education anchored in moral character, structured academics, and supportive mentorship.",
};

export default function EnglishAcademyPage() {
  const academy = getAcademyById("english-academy");
  if (!academy) notFound();

  const teachers = getTeachers("english-academy");
  const reviews = getStudentReviews("english-academy");
  const journeySteps = getLearningJourneySteps("english-academy");
  const audienceItems = getCourseAudience("english-academy");
  const courseModes = getCourseModes("english-academy");
  const whyLearnContent = getWhyLearnWithUs("english-academy");
  const facilities = getCampusFacilities("english-academy");
  const faqs = getAcademyFaqs("english-academy");

  return (
    <AcademyDetailView
      academy={academy}
      programs={[]}
      teachers={teachers}
      reviews={reviews}
      journeySteps={journeySteps}
      audienceItems={audienceItems}
      courseModes={courseModes}
      whyLearnContent={whyLearnContent}
      facilities={facilities}
      faqs={faqs}
    />
  );
}
