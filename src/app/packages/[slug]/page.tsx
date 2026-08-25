import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Clock3, Home, Utensils } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingBar from "@/components/BookingBar";
import AppointmentForm from "@/components/AppointmentForm";
import PreparationCards from "@/components/PreparationCards";
import { Badge, SectionHeading } from "@/components/ui";
import { getPackage, packages } from "@/data/packages";
import { breadcrumbJsonLd, medicalOrganizationJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return packages.map((item) => ({ slug: item.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getPackage((await params).slug);
  if (!item) return { title: "Package not found | Ragini Diagnostics" };
  return {
    title: `${item.title} | Ragini Diagnostics`,
    description: item.description,
    alternates: { canonical: `/packages/${item.slug}` },
    openGraph: {
      title: `${item.title} | Ragini Diagnostics`,
      description: item.description,
      images: ["/images/og-image.svg"],
    },
  };
}
export default async function PackagePage({ params }: Props) {
  const item = getPackage((await params).slug);
  if (!item) notFound();
  const Icon = item.icon;
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Packages", url: "/packages" },
    { name: item.title, url: `/packages/${item.slug}` },
  ]);
  const prep = item.fastingRequired
    ? [
        "Fast for 8–12 hours before collection.",
        "Plain water is allowed during the fast.",
        "Avoid alcohol for 24 hours before your appointment.",
        "Continue medications unless instructed otherwise.",
      ]
    : [
        "No fasting is required for this package.",
        "Drink water before your appointment.",
        "Carry a list of current medications.",
        "Avoid strenuous exercise before collection.",
      ];
  return (
    <>
      <Header />
      <main className="pt-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(medicalOrganizationJsonLd),
          }}
        />
        <section className="bg-[#eef6ff] py-20">
          <div className="container">
            <a
              href="/packages"
              className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-blue-600"
            >
              <ArrowLeft size={16} /> All packages
            </a>
            <div className="grid items-center gap-12 lg:grid-cols-[1fr_.8fr]">
              <div>
                <Badge tone="teal">Preventive care</Badge>
                <h1 className="mt-5 text-4xl font-extrabold leading-tight md:text-6xl">
                  {item.title}
                </h1>
                <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                  {item.description}
                </p>
                <a
                  href="#appointment"
                  className="mt-8 inline-flex rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20"
                >
                  Book This Package
                </a>
              </div>
              <div className="rounded-[32px] bg-[#17243b] p-8 text-white shadow-xl">
                <Icon size={32} className="text-teal-300" />
                <div className="mt-6 text-sm text-slate-300">Starting from</div>
                <div className="mt-1 text-4xl font-extrabold">
                  ₹{item.price}
                </div>
                <div className="mt-7 grid gap-4 border-t border-white/10 pt-6 text-sm">
                  <span className="flex items-center gap-3">
                    <Clock3 size={17} className="text-teal-300" /> Results in{" "}
                    {item.reportTime}
                  </span>
                  <span className="flex items-center gap-3">
                    <Home size={17} className="text-teal-300" /> Home collection
                    included
                  </span>
                  <span className="flex items-center gap-3">
                    <Utensils size={17} className="text-teal-300" />{" "}
                    {item.fastingRequired
                      ? "Fasting required"
                      : "No fasting required"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section-pad bg-white">
          <div className="container grid gap-14 lg:grid-cols-[1fr_1fr]">
            <div>
              <SectionHeading
                eyebrow="What's included"
                title="A complete picture, thoughtfully grouped."
              />
              <ul className="space-y-4">
                {item.testsIncluded.map((test) => (
                  <li
                    key={test}
                    className="flex items-center gap-3 rounded-2xl bg-[#f8fbff] p-4 text-sm font-semibold"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-teal-50 text-teal-600">
                      <Check size={16} />
                    </span>
                    {test}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHeading
                eyebrow="Before your visit"
                title="A little preparation goes a long way."
              />
              <PreparationCards items={prep} />
            </div>
          </div>
        </section>
        <section id="appointment" className="section-pad bg-[#f8fbff]">
          <div className="container max-w-4xl">
            <SectionHeading
              eyebrow="Book your visit"
              title={`Schedule your ${item.title}.`}
              copy="Our team will call to confirm your appointment and collection preferences."
            />
            <div className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-900/5 md:p-9">
              <AppointmentForm defaultPackage={item.title} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BookingBar />
    </>
  );
}
