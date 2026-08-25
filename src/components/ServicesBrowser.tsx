"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { services, serviceCategories } from "@/data/services";
import { SectionHeading } from "@/components/ui";

export default function ServicesBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [popularOnly, setPopularOnly] = useState(false);
  const filtered = useMemo(
    () =>
      services.filter(
        (item) =>
          (category === "All" || item.category === category) &&
          (!popularOnly || item.popular) &&
          item.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [category, popularOnly, query],
  );
  return (
    <section className="section-pad pt-36">
      <div className="container">
        <SectionHeading
          eyebrow="Our services"
          title="Diagnostics, made easier to understand."
          copy="Explore our complete test menu, built around clear preparation and dependable turnaround."
        />
        <div className="mb-8 grid gap-4 lg:grid-cols-[1fr_auto]">
          <label className="relative block">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
              placeholder="Search by test name"
              aria-label="Search diagnostic tests"
            />
          </label>
          <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-600">
            <SlidersHorizontal size={17} className="text-blue-600" />
            <input
              type="checkbox"
              checked={popularOnly}
              onChange={(event) => setPopularOnly(event.target.checked)}
              className="h-4 w-4 accent-blue-600"
            />{" "}
            Popular tests only
          </label>
        </div>
        <div className="mb-9 flex gap-2 overflow-x-auto pb-2">
          {serviceCategories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-bold transition ${category === item ? "bg-blue-600 text-white" : "bg-white text-slate-500 hover:text-blue-600"}`}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="mb-5 text-sm font-semibold text-slate-500">
          Showing {filtered.length} {filtered.length === 1 ? "test" : "tests"}
        </p>
        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                key={item.id}
                className="flex min-h-[240px] flex-col rounded-[32px] border border-slate-100 bg-white p-6 shadow-sm"
              >
                <div
                  className={`mb-7 grid h-12 w-12 place-items-center rounded-full ${item.color}`}
                >
                  <Icon size={21} />
                </div>
                <div className="mb-2 text-[10px] font-bold uppercase tracking-widest text-blue-600">
                  {item.category}
                </div>
                <h2 className="font-[Manrope] text-lg font-extrabold">
                  {item.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.shortDescription}
                </p>
                <a
                  href={`/services/${item.slug}`}
                  className="group mt-auto flex items-center gap-2 pt-5 text-xs font-bold text-blue-600"
                >
                  View test details{" "}
                  <ArrowRight
                    size={14}
                    className="transition group-hover:translate-x-1"
                  />
                </a>
              </motion.article>
            );
          })}
        </motion.div>
        {filtered.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
            No tests match that search. Try a broader term or category.
          </div>
        )}
      </div>
    </section>
  );
}
