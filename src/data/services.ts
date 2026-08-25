import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Baby,
  Beaker,
  Droplets,
  FlaskConical,
  HeartPulse,
  Microscope,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TestTube,
  Thermometer,
  Waves,
} from "lucide-react";

export const serviceCategories = [
  "All",
  "Blood Tests",
  "Diabetes",
  "Thyroid",
  "Heart Health",
  "Liver Function",
  "Kidney Function",
  "Vitamins",
  "Women's Health",
  "Hormones",
  "Fever & Infection",
] as const;
export type ServiceCategory = Exclude<
  (typeof serviceCategories)[number],
  "All"
>;
export type Service = {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  longDescription: string;
  reportTime: string;
  fastingRequired: boolean;
  preparation: string[];
  sampleType: string;
  homeCollectionAvailable: boolean;
  icon: LucideIcon;
  popular: boolean;
  color: string;
};

const base = {
  sampleType: "Blood sample",
  homeCollectionAvailable: true,
  preparation: [
    "Drink water before your appointment.",
    "Carry a list of current medications.",
  ],
  color: "bg-blue-50 text-blue-600",
};
export const services: Service[] = [
  {
    ...base,
    id: "cbc",
    slug: "complete-blood-count",
    name: "Complete Blood Count",
    category: "Blood Tests",
    shortDescription:
      "A detailed snapshot of your overall health and immunity.",
    longDescription:
      "A Complete Blood Count measures red cells, white cells, haemoglobin, and platelets to help assess general health, anaemia, and infection markers.",
    reportTime: "6 hours",
    fastingRequired: false,
    icon: Droplets,
    popular: true,
  },
  {
    ...base,
    id: "esr",
    slug: "erythrocyte-sedimentation-rate",
    name: "ESR Test",
    category: "Blood Tests",
    shortDescription: "A useful marker for inflammation in the body.",
    longDescription:
      "The ESR test measures how quickly red blood cells settle and can support the clinical evaluation of inflammation.",
    reportTime: "6 hours",
    fastingRequired: false,
    icon: TestTube,
    popular: false,
  },
  {
    ...base,
    id: "blood-group",
    slug: "blood-group-test",
    name: "Blood Group Test",
    category: "Blood Tests",
    shortDescription: "Know your ABO blood group and Rh factor.",
    longDescription:
      "A simple blood group test identifies your ABO type and Rh status for medical records and future care.",
    reportTime: "4 hours",
    fastingRequired: false,
    icon: Beaker,
    popular: false,
  },
  {
    ...base,
    id: "sugar-fasting",
    slug: "fasting-blood-sugar",
    name: "Fasting Blood Sugar",
    category: "Diabetes",
    shortDescription: "Reliable glucose screening for metabolic health.",
    longDescription:
      "Fasting blood sugar measures glucose after an overnight fast and is commonly used to screen for and monitor diabetes.",
    reportTime: "4 hours",
    fastingRequired: true,
    preparation: [
      "Fast for 8–12 hours before collection.",
      "Plain water is allowed during the fast.",
    ],
    icon: Activity,
    popular: true,
    color: "bg-teal-50 text-teal-600",
  },
  {
    ...base,
    id: "hba1c",
    slug: "hba1c-test",
    name: "HbA1c Test",
    category: "Diabetes",
    shortDescription: "See your average blood sugar over three months.",
    longDescription:
      "HbA1c reflects average blood glucose over the past two to three months and does not require fasting.",
    reportTime: "6 hours",
    fastingRequired: false,
    icon: Activity,
    popular: true,
    color: "bg-teal-50 text-teal-600",
  },
  {
    ...base,
    id: "thyroid",
    slug: "thyroid-profile",
    name: "Thyroid Profile",
    category: "Thyroid",
    shortDescription: "Understand thyroid function with one focused panel.",
    longDescription:
      "This panel measures key thyroid hormones to support evaluation of symptoms such as fatigue, weight change, or temperature sensitivity.",
    reportTime: "8 hours",
    fastingRequired: false,
    icon: Waves,
    popular: true,
    color: "bg-sky-50 text-sky-600",
  },
  {
    ...base,
    id: "tsh",
    slug: "tsh-test",
    name: "TSH Test",
    category: "Thyroid",
    shortDescription: "A focused check of your thyroid-stimulating hormone.",
    longDescription:
      "TSH is often the first-line laboratory marker used to assess thyroid function.",
    reportTime: "6 hours",
    fastingRequired: false,
    icon: Waves,
    popular: false,
    color: "bg-sky-50 text-sky-600",
  },
  {
    ...base,
    id: "lipid",
    slug: "lipid-profile",
    name: "Lipid Profile",
    category: "Heart Health",
    shortDescription: "Track cholesterol and heart health with confidence.",
    longDescription:
      "A lipid profile measures cholesterol and triglycerides to help assess cardiovascular risk alongside your clinician's advice.",
    reportTime: "8 hours",
    fastingRequired: true,
    preparation: [
      "Fast for 8–12 hours before collection.",
      "Avoid alcohol for 24 hours before the test.",
    ],
    icon: HeartPulse,
    popular: true,
    color: "bg-rose-50 text-rose-600",
  },
  {
    ...base,
    id: "hscrp",
    slug: "hs-crp-test",
    name: "hs-CRP Test",
    category: "Heart Health",
    shortDescription:
      "A high-sensitivity inflammation marker for heart risk context.",
    longDescription:
      "High-sensitivity CRP may support cardiovascular risk assessment when interpreted with your overall health profile.",
    reportTime: "8 hours",
    fastingRequired: false,
    icon: HeartPulse,
    popular: false,
    color: "bg-rose-50 text-rose-600",
  },
  {
    ...base,
    id: "lft",
    slug: "liver-function-test",
    name: "Liver Function Test",
    category: "Liver Function",
    shortDescription:
      "Essential markers for a clearer picture of liver wellness.",
    longDescription:
      "Liver function testing checks enzymes, proteins, and bilirubin to help evaluate liver health.",
    reportTime: "8 hours",
    fastingRequired: false,
    icon: FlaskConical,
    popular: true,
    color: "bg-amber-50 text-amber-600",
  },
  {
    ...base,
    id: "kidney",
    slug: "kidney-function-test",
    name: "Kidney Function Test",
    category: "Kidney Function",
    shortDescription: "Early insight into the health of your kidneys.",
    longDescription:
      "Kidney function testing includes markers such as creatinine and urea to support evaluation of renal health.",
    reportTime: "8 hours",
    fastingRequired: false,
    icon: Microscope,
    popular: true,
    color: "bg-violet-50 text-violet-600",
  },
  {
    ...base,
    id: "urine",
    slug: "urine-routine-test",
    name: "Urine Routine Test",
    category: "Kidney Function",
    shortDescription: "A routine screen for urinary and kidney health.",
    longDescription:
      "Urine routine testing examines physical, chemical, and microscopic characteristics of a urine sample.",
    reportTime: "6 hours",
    fastingRequired: false,
    sampleType: "Urine sample",
    icon: TestTube,
    popular: false,
    color: "bg-violet-50 text-violet-600",
  },
  {
    ...base,
    id: "vitd",
    slug: "vitamin-d-test",
    name: "Vitamin D Test",
    category: "Vitamins",
    shortDescription: "Check the nutrient that supports bones and immunity.",
    longDescription:
      "The Vitamin D test measures circulating vitamin D to help investigate deficiency and support treatment monitoring.",
    reportTime: "24 hours",
    fastingRequired: false,
    icon: Sparkles,
    popular: true,
    color: "bg-orange-50 text-orange-600",
  },
  {
    ...base,
    id: "b12",
    slug: "vitamin-b12-test",
    name: "Vitamin B12 Test",
    category: "Vitamins",
    shortDescription: "Know your levels for energy, nerves, and focus.",
    longDescription:
      "Vitamin B12 testing can help investigate nutritional deficiency and symptoms such as fatigue or tingling.",
    reportTime: "24 hours",
    fastingRequired: false,
    icon: Sparkles,
    popular: true,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    ...base,
    id: "iron",
    slug: "iron-profile",
    name: "Iron Profile",
    category: "Vitamins",
    shortDescription:
      "Understand the iron markers behind energy and wellbeing.",
    longDescription:
      "An iron profile brings together key iron markers to support investigation of anaemia and iron balance.",
    reportTime: "24 hours",
    fastingRequired: true,
    preparation: [
      "Fast for 8 hours before collection.",
      "Take supplements only as advised by your clinician.",
    ],
    icon: Beaker,
    popular: false,
    color: "bg-orange-50 text-orange-600",
  },
  {
    ...base,
    id: "pcos",
    slug: "pcos-screening-panel",
    name: "PCOS Screening Panel",
    category: "Women's Health",
    shortDescription: "A considered panel for hormonal health conversations.",
    longDescription:
      "This screening panel brings together selected metabolic and hormonal markers that may support a PCOS evaluation.",
    reportTime: "24 hours",
    fastingRequired: true,
    preparation: [
      "Fast for 8–12 hours before collection.",
      "Share your cycle day with the collection team.",
    ],
    icon: Stethoscope,
    popular: true,
    color: "bg-pink-50 text-pink-600",
  },
  {
    ...base,
    id: "prenatal",
    slug: "prenatal-screening",
    name: "Prenatal Screening",
    category: "Women's Health",
    shortDescription: "Important laboratory markers during pregnancy care.",
    longDescription:
      "Prenatal screening supports your care team with selected blood markers used during pregnancy monitoring.",
    reportTime: "24 hours",
    fastingRequired: false,
    icon: Baby,
    popular: false,
    color: "bg-pink-50 text-pink-600",
  },
  {
    ...base,
    id: "prolactin",
    slug: "prolactin-test",
    name: "Prolactin Test",
    category: "Hormones",
    shortDescription: "Measure a hormone linked to reproductive health.",
    longDescription:
      "Prolactin testing may support evaluation of menstrual, fertility, or lactation-related concerns when clinically indicated.",
    reportTime: "24 hours",
    fastingRequired: false,
    icon: Stethoscope,
    popular: false,
    color: "bg-fuchsia-50 text-fuchsia-600",
  },
  {
    ...base,
    id: "testosterone",
    slug: "testosterone-test",
    name: "Testosterone Test",
    category: "Hormones",
    shortDescription: "A focused view of androgen hormone levels.",
    longDescription:
      "Testosterone testing can support evaluation of symptoms related to hormone balance when interpreted clinically.",
    reportTime: "24 hours",
    fastingRequired: false,
    icon: Stethoscope,
    popular: false,
    color: "bg-fuchsia-50 text-fuchsia-600",
  },
  {
    ...base,
    id: "fever",
    slug: "fever-panel",
    name: "Fever Panel",
    category: "Fever & Infection",
    shortDescription: "Focused screening for common fever-related concerns.",
    longDescription:
      "A fever panel combines selected tests to help your clinician investigate common infectious and inflammatory patterns.",
    reportTime: "24 hours",
    fastingRequired: false,
    icon: Thermometer,
    popular: true,
    color: "bg-red-50 text-red-600",
  },
  {
    ...base,
    id: "dengue",
    slug: "dengue-ns1-test",
    name: "Dengue NS1 Test",
    category: "Fever & Infection",
    shortDescription: "Early laboratory screening for dengue infection.",
    longDescription:
      "The Dengue NS1 antigen test can help detect dengue infection early in the course of illness.",
    reportTime: "8 hours",
    fastingRequired: false,
    icon: Thermometer,
    popular: true,
    color: "bg-red-50 text-red-600",
  },
  {
    ...base,
    id: "malaria",
    slug: "malaria-parasite-test",
    name: "Malaria Parasite Test",
    category: "Fever & Infection",
    shortDescription: "Screen for malaria parasites during a fever illness.",
    longDescription:
      "This blood test looks for malaria parasites and should be interpreted with symptoms and clinical evaluation.",
    reportTime: "8 hours",
    fastingRequired: false,
    icon: Thermometer,
    popular: false,
    color: "bg-red-50 text-red-600",
  },
  {
    ...base,
    id: "crp",
    slug: "crp-test",
    name: "CRP Test",
    category: "Fever & Infection",
    shortDescription: "A marker that helps assess active inflammation.",
    longDescription:
      "CRP can rise with inflammation and is interpreted by a clinician alongside symptoms and other findings.",
    reportTime: "6 hours",
    fastingRequired: false,
    icon: ShieldCheck,
    popular: false,
    color: "bg-red-50 text-red-600",
  },
  {
    ...base,
    id: "allergy",
    slug: "allergy-screening",
    name: "Allergy Screening",
    category: "Fever & Infection",
    shortDescription:
      "Explore common allergen sensitivities with a blood panel.",
    longDescription:
      "Allergy screening measures selected immune responses to support investigation of suspected allergies.",
    reportTime: "48 hours",
    fastingRequired: false,
    icon: ShieldCheck,
    popular: false,
    color: "bg-emerald-50 text-emerald-600",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
