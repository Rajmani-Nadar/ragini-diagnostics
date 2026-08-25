import type { LucideIcon } from "lucide-react";
import {
  Activity,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserRound,
  UsersRound,
} from "lucide-react";

export type HealthPackage = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  featured: boolean;
  testsIncluded: string[];
  reportTime: string;
  homeCollection: boolean;
  fastingRequired: boolean;
  icon: LucideIcon;
  name: string;
  label: string;
  tests: string[];
};
export const packages: HealthPackage[] = [
  {
    slug: "basic-health-checkup",
    title: "Basic Health Checkup",
    subtitle: "A confident everyday baseline",
    name: "Essential",
    label: "Basic Checkup",
    price: "999",
    description: "The everyday baseline for staying ahead.",
    testsIncluded: [
      "Complete Blood Count",
      "Fasting Blood Sugar",
      "Lipid Profile",
      "Liver Function Test",
    ],
    tests: ["CBC", "Blood Sugar", "Lipid Profile", "Liver Function"],
    reportTime: "Same day",
    homeCollection: true,
    fastingRequired: true,
    icon: ShieldCheck,
    featured: false,
  },
  {
    slug: "full-body-checkup",
    title: "Full Body Checkup",
    subtitle: "Our most complete annual screen",
    name: "The Complete",
    label: "Full Body Checkup",
    price: "3,999",
    description:
      "A comprehensive view of your health, from one thoughtful appointment.",
    testsIncluded: [
      "75+ health markers",
      "Heart & thyroid markers",
      "Liver & kidney markers",
      "Vitamin panel",
      "Doctor consultation",
    ],
    tests: [
      "75+ health markers",
      "Heart & thyroid",
      "Liver & kidney",
      "Vitamin panel",
      "Doctor consultation",
    ],
    reportTime: "24 hours",
    homeCollection: true,
    fastingRequired: true,
    icon: HeartPulse,
    featured: true,
  },
  {
    slug: "diabetes-care-package",
    title: "Diabetes Care Package",
    subtitle: "A thoughtful view of metabolic wellness",
    name: "Metabolic",
    label: "Diabetes Package",
    price: "1,499",
    description: "Track the markers that matter for ongoing metabolic care.",
    testsIncluded: [
      "HbA1c",
      "Fasting Blood Sugar",
      "Lipid Profile",
      "Kidney Function Test",
    ],
    tests: ["HbA1c", "Fasting Glucose", "Lipid Profile", "Kidney Function"],
    reportTime: "Same day",
    homeCollection: true,
    fastingRequired: true,
    icon: Activity,
    featured: false,
  },
  {
    slug: "womens-wellness-package",
    title: "Women's Wellness Package",
    subtitle: "Carefully chosen for every chapter",
    name: "Her Wellness",
    label: "Women's Wellness",
    price: "2,499",
    description: "A considered set of tests for women's preventive health.",
    testsIncluded: [
      "Complete Blood Count",
      "Thyroid Profile",
      "Vitamin D",
      "Iron Profile",
      "Urine Routine",
    ],
    tests: ["CBC", "Thyroid Profile", "Vitamin D", "Iron Studies"],
    reportTime: "24 hours",
    homeCollection: true,
    fastingRequired: false,
    icon: Stethoscope,
    featured: false,
  },
  {
    slug: "senior-citizen-package",
    title: "Senior Citizen Package",
    subtitle: "Peace of mind with a wider picture",
    name: "Ragini 50+",
    label: "Senior Citizen",
    price: "2,999",
    description: "Preventive testing built around the needs of healthy ageing.",
    testsIncluded: [
      "Complete Blood Count",
      "HbA1c",
      "Thyroid Profile",
      "Vitamin B12",
      "Urine Routine",
    ],
    tests: ["CBC", "HbA1c", "Thyroid Profile", "Vitamin B12", "Urine Routine"],
    reportTime: "24 hours",
    homeCollection: true,
    fastingRequired: true,
    icon: UserRound,
    featured: false,
  },
  {
    slug: "executive-health-package",
    title: "Executive Health Package",
    subtitle: "Efficient, high-coverage prevention",
    name: "Executive",
    label: "Executive Health",
    price: "4,999",
    description: "A time-conscious screen for busy professionals.",
    testsIncluded: [
      "100+ health markers",
      "Cardiac risk markers",
      "Liver & kidney health",
      "Vitamin profile",
      "Physician review",
    ],
    tests: [
      "100+ markers",
      "Cardiac risk",
      "Liver & kidney",
      "Vitamin profile",
    ],
    reportTime: "24 hours",
    homeCollection: true,
    fastingRequired: true,
    icon: UsersRound,
    featured: false,
  },
  {
    slug: "heart-health-package",
    title: "Heart Health Package",
    subtitle: "Know your cardiovascular markers",
    name: "Cardio",
    label: "Heart Health",
    price: "2,199",
    description:
      "A focused screen to support better heart health conversations.",
    testsIncluded: [
      "Lipid Profile",
      "hs-CRP",
      "Fasting Blood Sugar",
      "HbA1c",
      "Kidney Function",
    ],
    tests: ["Lipid Profile", "hs-CRP", "Blood Sugar", "HbA1c"],
    reportTime: "Same day",
    homeCollection: true,
    fastingRequired: true,
    icon: HeartPulse,
    featured: false,
  },
  {
    slug: "vitamin-deficiency-package",
    title: "Vitamin Deficiency Package",
    subtitle: "Energy starts with knowing your levels",
    name: "Nourish",
    label: "Vitamin Deficiency",
    price: "1,999",
    description: "Understand key nutrient markers behind energy and immunity.",
    testsIncluded: [
      "Vitamin D",
      "Vitamin B12",
      "Iron Profile",
      "Calcium",
      "Complete Blood Count",
    ],
    tests: ["Vitamin D", "Vitamin B12", "Iron", "Calcium"],
    reportTime: "24 hours",
    homeCollection: true,
    fastingRequired: false,
    icon: Sparkles,
    featured: false,
  },
];
export function getPackage(slug: string) {
  return packages.find((item) => item.slug === slug);
}
