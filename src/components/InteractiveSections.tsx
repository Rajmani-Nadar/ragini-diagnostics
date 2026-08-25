"use client";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  FileCheck2,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  Send,
  Star,
  TestTube,
} from "lucide-react";
import { useEffect, useState } from "react";
import { testimonials } from "@/data/testimonials";
import { contact } from "@/lib/constants";
import AppointmentForm from "@/components/AppointmentForm";

export function HowItWorks() {
  const steps = [
    [CalendarDays, "Book a test", "Choose your tests and a time that works."],
    [TestTube, "Sample collection", "Visit our lab or let us come to you."],
    [
      FileCheck2,
      "Lab analysis",
      "Your sample is processed with care and precision.",
    ],
    [
      Send,
      "Receive report",
      "Get a clear digital report, same day when available.",
    ],
  ];
  return (
    <section className="section-pad bg-[#f8fbff]">
      <div className="container">
        <div className="mb-14 text-center">
          <div className="eyebrow mb-4">Simple by design</div>
          <h2 className="text-3xl font-extrabold md:text-5xl">
            From booking to clarity.
          </h2>
        </div>
        <div className="relative grid gap-9 md:grid-cols-4 md:gap-5">
          <div className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-gradient-to-r from-blue-200 via-teal-300 to-blue-200 md:block" />
          {steps.map(([Icon, title, copy], i) => (
            <div className="relative text-center" key={title as string}>
              <div className="relative z-10 mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-white text-blue-600 shadow-lg shadow-blue-900/10">
                <Icon size={23} />
                <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-teal-400 text-[10px] font-extrabold text-[#17243b]">
                  0{i + 1}
                </span>
              </div>
              <h3 className="font-extrabold">{title as string}</h3>
              <p className="mx-auto mt-2 max-w-[190px] text-sm leading-6 text-slate-500">
                {copy as string}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(
      () => setActive((index) => (index + 1) % testimonials.length),
      4500,
    );
    return () => window.clearInterval(timer);
  }, [paused]);
  return (
    <section className="section-pad bg-white">
      <div className="container">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="eyebrow mb-4">In their words</div>
            <h2 className="text-3xl font-extrabold md:text-5xl">
              Care people can feel.
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
            <span className="text-amber-400">★★★★★</span> 4.9 from 2,000+
            patients
          </div>
        </div>
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative overflow-hidden rounded-[32px] bg-[#f8fbff] p-7 md:p-12"
        >
          <AnimatePresence mode="wait">
            {(() => {
              const t = testimonials[active];
              return (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35 }}
                  className="grid items-center gap-8 md:grid-cols-[1fr_auto]"
                >
                  <div>
                    <Quote
                      size={30}
                      className="mb-5 text-teal-500"
                      fill="currentColor"
                    />
                    <p className="max-w-3xl text-xl font-medium leading-9 text-slate-700 md:text-3xl md:leading-[1.45]">
                      “{t.quote}”
                    </p>
                    <div className="mt-8 flex items-center gap-3">
                      <div className="grid h-11 w-11 place-items-center rounded-full bg-blue-100 text-xs font-extrabold text-blue-600">
                        {t.initials}
                      </div>
                      <div>
                        <div className="text-sm font-bold">{t.name}</div>
                        <div className="text-xs text-slate-500">{t.role}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1 self-start text-amber-400 md:self-center">
                    <Star size={17} fill="currentColor" />
                    <Star size={17} fill="currentColor" />
                    <Star size={17} fill="currentColor" />
                    <Star size={17} fill="currentColor" />
                    <Star size={17} fill="currentColor" />
                  </div>
                </motion.div>
              );
            })()}
          </AnimatePresence>
          <div className="mt-8 flex gap-2">
            {testimonials.map((t, index) => (
              <button
                aria-label={`Show testimonial from ${t.name}`}
                aria-current={index === active}
                onClick={() => setActive(index)}
                key={t.name}
                className={`h-1.5 rounded-full transition-all ${index === active ? "w-9 bg-blue-600" : "w-2 bg-slate-300"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function FAQ() {
  const [active, setActive] = useState(0);
  const faqs = [
    [
      "Do I need to fast before my test?",
      "Some tests, such as fasting glucose and lipid profiles, need fasting. Your booking confirmation will clearly tell you what is required.",
    ],
    [
      "How quickly will I receive my report?",
      "Many routine tests are available the same day. The exact timeline is shown when you select your test and is also shared at collection.",
    ],
    [
      "Can I book a home collection?",
      "Yes. Choose home collection at checkout and select a morning slot. Our phlebotomist will call before arriving.",
    ],
    [
      "Do I need an appointment?",
      "Appointments help us plan your visit, but walk-ins are welcome at our centre during operating hours.",
    ],
  ];
  return (
    <section className="section-pad bg-[#f8fbff]">
      <div className="container grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <div className="eyebrow mb-4">Questions, answered</div>
          <h2 className="text-3xl font-extrabold md:text-5xl">
            A little more clarity.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
            Still wondering about something? Our care team is one call away.
          </p>
          <a
            href="#contact"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-600"
          >
            Talk to our team <ArrowRight size={15} />
          </a>
        </div>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map(([q, a], i) => (
            <div key={q}>
              <button
                onClick={() => setActive(active === i ? -1 : i)}
                className="flex w-full items-center justify-between py-5 text-left text-[15px] font-bold"
              >
                {q}
                <ChevronDown
                  size={18}
                  className={`text-blue-600 transition ${active === i ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {active === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 pr-10 text-sm leading-7 text-slate-500">
                      {a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function ContactSection() {
  return (
    <section id="contact" className="section-pad bg-[#17243b] text-white">
      <div className="container grid gap-14 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <div className="eyebrow mb-4 text-teal-300">Let’s get started</div>
          <h2 className="text-3xl font-extrabold md:text-5xl">
            Your next healthy step starts here.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
            Book a test, ask a question, or let us help you choose the right
            checkup.
          </p>
          <div className="mt-9 space-y-5 text-sm">
            <a
              href={`tel:${contact.phone}`}
              className="flex items-center gap-3"
            >
              <Phone size={17} className="text-teal-300" />
              {contact.phone}
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-3"
            >
              <Send size={17} className="text-teal-300" />
              {contact.email}
            </a>
            <div className="flex items-start gap-3">
              <MapPin size={17} className="mt-1 shrink-0 text-teal-300" />
              {contact.address}
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
              <strong>Working hours</strong>
              <br />
              Mon–Sat, 7:00 AM–8:00 PM
              <br />
              <a
                href="tel:+919911234567"
                className="mt-2 inline-block font-bold text-teal-300"
              >
                Emergency: +91 99112 34567
              </a>
            </div>
          </div>
        </div>
        <div
          id="appointment"
          className="rounded-3xl bg-white p-6 text-slate-800 md:p-8"
        >
          <h3 className="mb-2 text-xl font-extrabold">Book your appointment</h3>
          <p className="mb-6 text-sm text-slate-500">
            Our team will call you back within 15 minutes.
          </p>
          <AppointmentForm />
        </div>
      </div>
    </section>
  );
}
export function WhatsAppButton() {
  return (
    <a
      aria-label="Chat on WhatsApp"
      href="https://wa.me/918001234567"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-emerald-900/20 transition hover:scale-105"
    >
      <MessageCircle size={26} fill="currentColor" />
    </a>
  );
}
