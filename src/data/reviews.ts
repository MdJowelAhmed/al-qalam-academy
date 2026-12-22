import type { StudentReview } from "@/types/content";

/**
 * 12 sample student reviews from 12 locations across Bangladesh for Al Qalam English Academy.
 * Ordered cleanly into 6 West/North-West locations (indices 0–5) and 6 East/Central/South-East
 * locations (indices 6–11) so map connector lines never cross.
 * Coordinates (`mapX`, `mapY`) align with the `0 0 420 550` multi-division Bangladesh SVG.
 */

export const studentReviewsData: StudentReview[] = [
  // --- Left Column (North-West -> South-West, 6 reviews) ---
  {
    id: "rev-ea-dinajpur",
    academyId: "english-academy",
    studentName: "Sabbir Hossain (Sample)",
    district: "Dinajpur",
    division: "Rangpur",
    batchName: "Batch 06",
    rating: 5,
    quote:
      "The daily speaking drills and calm Islamic environment gave me real fluency within 40 days.",
    mapX: 72,
    mapY: 78,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "rev-ea-rangpur",
    academyId: "english-academy",
    studentName: "Rakibul Islam (Sample)",
    district: "Rangpur",
    division: "Rangpur",
    batchName: "Batch 07",
    rating: 5,
    quote:
      "Balanced modern English practice with respectful Adab—every single class felt purposeful.",
    mapX: 118,
    mapY: 108,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "rev-ea-bogura",
    academyId: "english-academy",
    studentName: "Fahim Shahriar (Sample)",
    district: "Bogura",
    division: "Rajshahi",
    batchName: "Batch 08",
    rating: 5,
    quote:
      "Verb, vocabulary, and tense sessions removed all my hesitation while forming sentences.",
    mapX: 116,
    mapY: 174,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "rev-ea-rajshahi",
    academyId: "english-academy",
    studentName: "Naimur Rahman (Sample)",
    district: "Rajshahi",
    division: "Rajshahi",
    batchName: "Batch 06",
    rating: 5,
    quote:
      "Structured 5-exam assessments kept me focused and helped me improve my spoken band score.",
    mapX: 66,
    mapY: 204,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "rev-ea-kushtia",
    academyId: "english-academy",
    studentName: "Hasibul Hasan (Sample)",
    district: "Kushtia",
    division: "Khulna",
    batchName: "Batch 07",
    rating: 5,
    quote:
      "Teachers gave personal feedback on pronunciation and presentation skills every week.",
    mapX: 98,
    mapY: 274,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "rev-ea-khulna",
    academyId: "english-academy",
    studentName: "Ashraful Alam (Sample)",
    district: "Khulna",
    division: "Khulna",
    batchName: "Batch 08",
    rating: 5,
    quote:
      "Warm brotherhood and disciplined spoken practice made the journey truly worthwhile.",
    mapX: 118,
    mapY: 374,
    status: "published",
    isPlaceholderData: true,
  },

  // --- Right Column (North-East -> South-East, 6 reviews) ---
  {
    id: "rev-ea-mymensingh",
    academyId: "english-academy",
    studentName: "Abdullah Al-Noman (Sample)",
    district: "Mymensingh",
    division: "Mymensingh",
    batchName: "Batch 08",
    rating: 5,
    quote:
      "Built a strong daily English speaking habit through guided partner dialogues and mock tests.",
    mapX: 204,
    mapY: 182,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "rev-ea-sylhet",
    academyId: "english-academy",
    studentName: "Mahmudul Hasan (Sample)",
    district: "Sylhet",
    division: "Sylhet",
    batchName: "Batch 07",
    rating: 5,
    quote:
      "Focused vocabulary building and attentive mentorship helped me speak naturally on stage.",
    mapX: 326,
    mapY: 188,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "rev-ea-dhaka",
    academyId: "english-academy",
    studentName: "Tanvir Ahmed (Sample)",
    district: "Dhaka",
    division: "Dhaka",
    batchName: "Batch 08",
    rating: 5,
    quote:
      "The 40-day speaking and grammar routine transformed my confidence in public presentations.",
    mapX: 204,
    mapY: 272,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "rev-ea-cumilla",
    academyId: "english-academy",
    studentName: "Tariqul Islam (Sample)",
    district: "Cumilla",
    division: "Chattogram",
    batchName: "Batch 06",
    rating: 5,
    quote:
      "Clear explanations of grammar and regular Speech Programs made learning enjoyable.",
    mapX: 266,
    mapY: 312,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "rev-ea-barishal",
    academyId: "english-academy",
    studentName: "Mehedi Hasan (Sample)",
    district: "Barishal",
    division: "Barishal",
    batchName: "Batch 05",
    rating: 5,
    quote:
      "Noticeable improvement in pronunciation and sentence accuracy from day one to graduation.",
    mapX: 208,
    mapY: 382,
    status: "published",
    isPlaceholderData: true,
  },
  {
    id: "rev-ea-chattogram",
    academyId: "english-academy",
    studentName: "Saiful Islam (Sample)",
    district: "Chattogram",
    division: "Chattogram",
    batchName: "Batch 08",
    rating: 5,
    quote:
      "Overcame my fear of speaking in front of an audience by the final Speech Program exam.",
    mapX: 354,
    mapY: 406,
    status: "published",
    isPlaceholderData: true,
  },
];
