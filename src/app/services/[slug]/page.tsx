import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Clock3,
  Droplets,
  Home,
  ShieldCheck,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AppointmentForm from "@/components/AppointmentForm";
import PreparationCards from "@/components/PreparationCards";
import BookingBar from "@/components/BookingBar";
import { Badge, SectionHeading } from "@/components/ui";
import { getService, services } from "@/data/services";
import { getServiceFaqs } from "@/data/faq";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  medicalOrganizationJsonLd,
} from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return { title: "Test not found | Ragini Diagnostics" };
  return {
    title: `${service.name} | Ragini Diagnostics`,
    description: service.longDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | Ragini Diagnostics`,
      description: service.longDescription,
      type: "article",
      images: ["/images/og-image.svg"],
    },
  };
}
export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const Icon = service.icon;
  const relatedFaqs = getServiceFaqs(service.name, service.fastingRequired);
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: service.name, url: `/services/${service.slug}` },
  ]);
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
            __html: JSON.stringify(faqJsonLd(relatedFaqs)),
          }}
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
              href="/services"
              className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-blue-600"
            >
              <ArrowLeft size={16} /> All services
            </a>
            <div className="grid gap-12 lg:grid-cols-[1.2fr_.8fr]">
              <div>
                <Badge tone="teal">{service.category}</Badge>
                <h1 className="mt-5 text-4xl font-extrabold leading-tight md:text-6xl">
                  {service.name}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                  {service.longDescription}
                </p>
                <a
                  href="#appointment"
                  className="mt-8 inline-flex rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20"
                >
                  Book This Test
                </a>
              </div>
              <div className="rounded-[32px] bg-white p-7 shadow-xl shadow-blue-900/5">
                <div
                  className={`mb-6 grid h-14 w-14 place-items-center rounded-full ${service.color}`}
                >
                  <Icon size={25} />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Meta
                    icon={<Clock3 size={17} />}
                    label="Report time"
                    value={service.reportTime}
                  />
                  <Meta
                    icon={<Droplets size={17} />}
                    label="Sample type"
                    value={service.sampleType}
                  />
                  <Meta
                    icon={<ShieldCheck size={17} />}
                    label="Fasting"
                    value={
                      service.fastingRequired ? "Required" : "Not required"
                    }
                  />
                  <Meta
                    icon={<Home size={17} />}
                    label="Home collection"
                    value={
                      service.homeCollectionAvailable
                        ? "Available"
                        : "At centre"
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section-pad bg-white">
          <div className="container grid gap-14 lg:grid-cols-[1fr_1fr]">
            <div>
              <SectionHeading
                eyebrow="Test preparation"
                title="Arrive feeling prepared."
                copy="A few simple steps help us deliver the clearest possible result."
              />
              <PreparationCards items={service.preparation} />
            </div>
            <div>
              <SectionHeading eyebrow="Questions" title="About this test" />
              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {relatedFaqs.map((item) => (
                  <details key={item.question} className="group py-5">
                    <summary className="cursor-pointer list-none pr-6 text-sm font-bold marker:hidden">
                      {item.question}
                      <span className="float-right text-blue-600">+</span>
                    </summary>
                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="appointment" className="section-pad bg-[#f8fbff]">
          <div className="container max-w-4xl">
            <SectionHeading
              eyebrow="Book your visit"
              title={`Schedule your ${service.name}.`}
              copy="This request is free. Our team will call to confirm the details."
            />
            <div className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-900/5 md:p-9">
              <AppointmentForm defaultTest={service.name} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BookingBar />
    </>
  );
}
function Meta({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 text-blue-600">
        {icon}
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
          {label}
        </span>
      </div>
      <div className="mt-2 text-sm font-extrabold text-slate-800">{value}</div>
    </div>
  );
}
