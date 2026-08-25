export type FAQItem = { question: string; answer: string; category?: string };
export const faqs: FAQItem[] = [
  {
    question: "Do I need to fast before my test?",
    answer:
      "Some tests, such as fasting glucose and lipid profiles, need 8–12 hours of fasting. Plain water is allowed. Your booking confirmation will clearly tell you what is required.",
  },
  {
    question: "How quickly will I receive my report?",
    answer:
      "Many routine tests are available the same day. The exact timeline is shown on each test page and shared again at collection.",
  },
  {
    question: "Can I book a home collection?",
    answer:
      "Yes. Choose home collection while booking and select a morning slot. Our phlebotomist will call before arriving.",
  },
  {
    question: "Do I need an appointment?",
    answer:
      "Appointments help us plan your visit, but walk-ins are welcome at our centre during operating hours.",
  },
  {
    question: "Can I take my regular medicines?",
    answer:
      "Continue regular medicines unless your clinician has asked you to pause them. Please tell the collection team about all medicines and supplements.",
  },
];
export function getServiceFaqs(serviceName: string, fastingRequired: boolean) {
  return [
    {
      question: `How should I prepare for the ${serviceName}?`,
      answer: fastingRequired
        ? "Please fast for 8–12 hours before collection. Plain water is allowed, and continue medicines only as advised by your clinician."
        : "No special fasting is needed. Drink water and bring a list of current medicines.",
    },
    ...faqs.slice(1, 3),
  ];
}
