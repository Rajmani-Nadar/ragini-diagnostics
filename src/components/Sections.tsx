"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronDown,
  Clock,
  FileCheck2,
  Home,
  MapPin,
  MessageCircle,
  Microscope,
  Phone,
  Star,
  Stethoscope,
  UserRound,
  UsersRound,
} from "lucide-react";
import { services } from "@/data/services";
import { packages } from "@/data/packages";
import { testimonials } from "@/data/testimonials";
import { useState } from "react";
import { contact } from "@/lib/constants";
import {
  AnimatedContainer,
  SectionHeading,
  StatsCounter,
} from "@/components/ui";

const rise = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};
function Heading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return <SectionHeading eyebrow={eyebrow} title={title} copy={copy} />;
}
export function WhyChooseUs() {
  const items = [
    [
      BadgeCheck,
      "Accurate reports",
      "Every sample is double-checked before it reaches you.",
    ],
    [
      UsersRound,
      "People who care",
      "Experienced professionals who treat you with warmth.",
    ],
    [
      Microscope,
      "Advanced equipment",
      "Modern technology for dependable, precise results.",
    ],
    [
      Stethoscope,
      "Fair by design",
      "Transparent pricing and packages built for real life.",
    ],
    [
      Clock,
      "Fast turnaround",
      "More of the answers you need, on the same day.",
    ],
    [
      Heart,
      "Patient-centered",
      "Support at every step, from booking to report.",
    ],
  ];
  return (
    <section id="about" className="section-pad bg-white">
      <div className="container">
        <Heading
          eyebrow="Why Ragini"
          title="The little details make a big difference."
          copy="Good diagnostics should feel clear, considered, and close to home. That is the standard we bring to every sample."
        />
        <motion.div
          variants={{ show: { transition: { staggerChildren: 0.06 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map(([Icon, title, copy]) => (
            <motion.div
              variants={rise}
              key={title as string}
              className="group rounded-3xl border border-slate-100 bg-[#f8fbff] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:bg-white hover:shadow-xl hover:shadow-blue-900/5"
            >
              <div className="mb-8 grid h-11 w-11 place-items-center rounded-2xl bg-white text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white">
                <Icon size={20} />
              </div>
              <h3 className="text-[17px] font-extrabold">{title as string}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {copy as string}
              </p>
            </motion.div>
          ))}
        </motion.div>
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-slate-100 pt-10 md:grid-cols-4">
          <StatsCounter value={98} suffix="%" label="Accuracy you can trust" />
          <StatsCounter value={500} suffix="+" label="Tests under one roof" />
          <StatsCounter
            value={24}
            suffix="/7"
            label="Support when you need it"
          />
          <StatsCounter
            value={6}
            suffix=" hrs"
            label="Reports from collection"
          />
        </div>
      </div>
    </section>
  );
}
function Heart() {
  return <BadgeCheck size={20} />;
}
export function Services() {
  return (
    <section id="services" className="section-pad bg-[#f8fbff]">
      <div className="container">
        <Heading
          eyebrow="Popular tests"
          title="Know your health, one marker at a time."
          copy="From everyday essentials to focused screening, choose the test that feels right for you."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services
            .slice(0, 8)
            .map(({ name, shortDescription, slug, icon: Icon, color }) => (
              <motion.div
                whileHover={{ y: -5 }}
                key={name}
                className="group flex min-h-[230px] flex-col rounded-[32px] border border-slate-100 bg-white p-6 shadow-sm transition hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div
                  className={`mb-8 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-white to-slate-50 shadow-inner ${color}`}
                >
                  <Icon size={21} />
                </div>
                <h3 className="font-extrabold">{name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {shortDescription}
                </p>
                <a
                  href={`/services/${slug}`}
                  className="group/link mt-auto flex items-center gap-2 pt-5 text-xs font-bold text-blue-600"
                >
                  Learn more{" "}
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover/link:translate-x-1"
                  />
                </a>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
export function HealthPackages() {
  return (
    <section id="packages" className="section-pad bg-white">
      <div className="container">
        <Heading
          eyebrow="Health packages"
          title="A smarter way to stay one step ahead."
          copy="Thoughtfully grouped tests that make preventive care easier to begin."
        />
        <div className="grid gap-4 lg:grid-cols-5">
          {packages.map((item) => (
            <div
              key={item.name}
              className={`relative flex flex-col rounded-[32px] border p-6 ${item.featured ? "border-transparent bg-gradient-to-br from-blue-600 via-[#17243b] to-teal-500 text-white shadow-2xl shadow-blue-900/20 lg:-mt-4 lg:mb-[-16px]" : "border-slate-100 bg-[#f8fbff]"}`}
            >
              {item.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-teal-300 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#17243b]">
                  Most chosen
                </span>
              )}
              <div
                className={`text-[11px] font-bold uppercase tracking-widest ${item.featured ? "text-teal-200" : "text-blue-600"}`}
              >
                {item.name}
              </div>
              <h3 className="mt-3 text-xl font-extrabold">{item.label}</h3>
              <p
                className={`mt-3 min-h-[48px] text-sm leading-6 ${item.featured ? "text-slate-200" : "text-slate-500"}`}
              >
                {item.description}
              </p>
              <div className="my-6 border-t border-current/10 pt-5">
                <span className="text-3xl font-extrabold">₹{item.price}</span>
                <span className="text-xs opacity-60"> / person</span>
              </div>
              <div
                className={`mb-5 grid grid-cols-2 gap-2 text-[10px] font-bold ${item.featured ? "text-slate-200" : "text-slate-500"}`}
              >
                <span>{item.tests.length}+ tests</span>
                <span>6-24 hr report</span>
                <span className="col-span-2">Home collection available</span>
              </div>
              <ul className="space-y-3">
                {item.tests.map((test) => (
                  <li key={test} className="flex gap-2 text-xs">
                    <Check
                      size={15}
                      className={
                        item.featured ? "text-teal-200" : "text-teal-500"
                      }
                    />
                    {test}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-7 rounded-full py-3 text-center text-xs font-bold ${item.featured ? "bg-white text-blue-600" : "bg-white text-blue-600 shadow-sm"}`}
              >
                View package
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function HomeCollection() {
  return (
    <section className="section-pad overflow-hidden bg-gradient-to-br from-[#e5f8f5] to-[#eff6ff]">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <div className="absolute -inset-5 rounded-[45%] bg-teal-200/30 blur-2xl" />
          <div className="relative grid aspect-[1.15] place-items-center overflow-hidden rounded-[38%_62%_48%_52%/48%_40%_60%_52%] bg-gradient-to-br from-teal-500 to-blue-600">
            <div className="relative h-56 w-56 rounded-full border-[28px] border-white/20">
              <div className="absolute inset-8 grid place-items-center rounded-full bg-white text-teal-500">
                <Home size={65} strokeWidth={1.2} />
              </div>
            </div>
            <span className="absolute bottom-8 left-8 rounded-2xl bg-white px-4 py-3 text-xs font-bold text-slate-700 shadow-xl">
              At your doorstep <span className="ml-2 text-teal-500">●</span>
            </span>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <Heading
            eyebrow="Home collection"
            title="Healthcare that comes to you."
            copy="Skip the traffic and the waiting room. Our trained phlebotomists collect your sample from the comfort of home."
          />
          <ul className="mb-8 grid gap-4 sm:grid-cols-2">
            {[
              "Free doorstep collection",
              "Trained phlebotomists",
              "Temperature-controlled transport",
              "Flexible morning slots",
            ].map((x, i) => (
              <AnimatedContainer
                key={x}
                delay={i * 0.06}
                className="flex items-center gap-3 text-sm font-semibold"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-teal-500 shadow-sm">
                  <Check size={15} />
                </span>
                {x}
              </AnimatedContainer>
            ))}
          </ul>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#17243b] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1"
          >
            Request home collection <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
