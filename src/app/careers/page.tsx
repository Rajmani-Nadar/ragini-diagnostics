"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SectionHeading } from "@/components/ui";
const positions = [
  {
    title: "Senior Phlebotomist",
    location: "Bengaluru · Full time",
    description: "Make every collection feel calm, careful, and human.",
  },
  {
    title: "Laboratory Technician",
    location: "Bengaluru · Full time",
    description: "Bring precision and curiosity to a modern diagnostic lab.",
  },
  {
    title: "Patient Care Coordinator",
    location: "Bengaluru · Full time",
    description: "Help people move from questions to clarity.",
  },
];
export default function CareersPage() {
  const [applied, setApplied] = useState("");
  return (
    <>
      <Header />
      <main className="section-pad pt-36">
        <div className="container">
          <SectionHeading
            eyebrow="Join Ragini"
            title="Build a healthier future with us."
            copy="We are looking for thoughtful people who believe excellent care lives in the details."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {positions.map((position) => (
              <article
                key={position.title}
                className="rounded-[32px] border border-slate-100 bg-white p-7 shadow-sm"
              >
                <div className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
                  Open position
                </div>
                <h2 className="mt-4 text-xl font-extrabold">
                  {position.title}
                </h2>
                <div className="mt-2 text-sm font-semibold text-teal-600">
                  {position.location}
                </div>
                <p className="mt-5 text-sm leading-6 text-slate-500">
                  {position.description}
                </p>
                <button
                  onClick={() => setApplied(position.title)}
                  className="mt-7 rounded-full bg-blue-600 px-5 py-3 text-xs font-bold text-white"
                >
                  Apply now
                </button>
              </article>
            ))}
          </div>
        </div>
      </main>
      {applied && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/40 p-5"
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setApplied("");
            }}
            className="relative w-full max-w-md rounded-[32px] bg-white p-8"
          >
            <button
              type="button"
              aria-label="Close application"
              onClick={() => setApplied("")}
              className="absolute right-5 top-5 text-slate-400"
            >
              ×
            </button>
            <h2 className="text-2xl font-extrabold">Apply for {applied}</h2>
            <input
              required
              className="mt-7 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
              placeholder="Your name"
            />
            <input
              required
              type="email"
              className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
              placeholder="Email address"
            />
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
            />
            <button className="mt-5 w-full rounded-full bg-blue-600 py-3 text-sm font-bold text-white">
              Submit application
            </button>
          </form>
        </div>
      )}
      <Footer />
    </>
  );
}
