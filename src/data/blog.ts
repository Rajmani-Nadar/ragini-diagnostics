export type BlogArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
  content: string[];
  toc: string[];
};
const articles = [
  [
    "why-cbc-test-is-important",
    "Why a CBC Test Is Important for Everyday Health",
    "What your complete blood count can reveal about immunity, anaemia, and wellbeing.",
    "Blood Tests",
  ],
  [
    "diabetes-monitoring-guide",
    "A Practical Guide to Diabetes Monitoring",
    "Build a clearer routine around blood sugar checks and long-term health.",
    "Diabetes",
  ],
  [
    "thyroid-test-preparation",
    "How to Prepare for a Thyroid Test",
    "Simple guidance on timing, medicines, and what to expect at collection.",
    "Thyroid",
  ],
  [
    "vitamin-d-deficiency-symptoms",
    "Common Signs of Vitamin D Deficiency",
    "Learn why this important nutrient is worth checking with your clinician.",
    "Vitamins",
  ],
  [
    "understanding-lipid-profile",
    "Understanding Your Lipid Profile",
    "A plain-English look at cholesterol, triglycerides, and heart health.",
    "Heart Health",
  ],
  [
    "annual-health-checkup",
    "Why an Annual Health Checkup Matters",
    "Preventive care helps turn small signals into timely conversations.",
    "Preventive Care",
  ],
  [
    "home-blood-collection",
    "What to Expect From Home Blood Collection",
    "A calm, step-by-step guide to preparing for a doorstep sample visit.",
    "Patient Care",
  ],
  [
    "liver-health-markers",
    "The Liver Health Markers to Know",
    "Understand the role of enzymes and bilirubin in liver function testing.",
    "Liver Function",
  ],
  [
    "kidney-function-explained",
    "Kidney Function Tests, Explained",
    "What creatinine, urea, and urine testing can tell your care team.",
    "Kidney Function",
  ],
  [
    "fever-tests-at-home",
    "Which Tests Help Investigate a Fever?",
    "A responsible guide to testing and seeking clinical advice during fever.",
    "Fever & Infection",
  ],
] as const;
export const blogArticles: BlogArticle[] = articles.map(
  ([slug, title, excerpt, category], index) => ({
    slug,
    title,
    excerpt,
    category,
    date: `2026-${String(Math.max(1, 8 - Math.floor(index / 3))).padStart(2, "0")}-${String(24 - index).padStart(2, "0")}`,
    readingTime: `${4 + (index % 4)} min read`,
    toc: ["The quick answer", "What to know", "When to speak with a clinician"],
    content: [
      "Reliable health information starts with context. A laboratory result is one useful part of a bigger conversation with your clinician.",
      `For ${title.toLowerCase()}, preparation and timing can make the process easier. Follow the instructions provided with your booking and ask questions when anything is unclear.`,
      "If symptoms are persistent, severe, or worrying you, seek medical advice promptly rather than relying on a test alone.",
    ],
  }),
);
export function getArticle(slug: string) {
  return blogArticles.find((article) => article.slug === slug);
}
