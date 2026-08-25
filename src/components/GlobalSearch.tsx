"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { services } from "@/data/services";
import { packages } from "@/data/packages";
import { blogArticles } from "@/data/blog";
const results = [
  ...services.map((item) => ({
    title: item.name,
    type: "Service",
    href: `/services/${item.slug}`,
  })),
  ...packages.map((item) => ({
    title: item.title,
    type: "Package",
    href: `/packages/${item.slug}`,
  })),
  ...blogArticles.map((item) => ({
    title: item.title,
    type: "Article",
    href: `/blog/${item.slug}`,
  })),
];
export default function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);
  const matches = results
    .filter((item) => item.title.toLowerCase().includes(query.toLowerCase()))
    .slice(0, 8);
  return (
    <>
      <button
        aria-label="Open global search"
        onClick={() => setOpen(true)}
        className="fixed bottom-24 left-5 z-40 hidden items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-3 text-xs font-bold text-slate-500 shadow-lg backdrop-blur-xl lg:flex"
      >
        <Search size={15} /> Search{" "}
        <kbd className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px]">
          Ctrl K
        </kbd>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-slate-950/40 p-5 pt-[15vh] backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              onClick={(event) => event.stopPropagation()}
              className="mx-auto w-full max-w-2xl overflow-hidden rounded-[28px] bg-white shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-slate-100 p-5">
                <Search size={20} className="text-blue-600" />
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="flex-1 text-base outline-none"
                  placeholder="Search tests, packages, articles..."
                />
                <button
                  aria-label="Close search"
                  onClick={() => setOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>
              <div className="max-h-96 overflow-y-auto p-3">
                {matches.map((item) => (
                  <a
                    onClick={() => setOpen(false)}
                    href={item.href}
                    key={`${item.type}-${item.title}`}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 hover:bg-[#f8fbff]"
                  >
                    <span className="text-sm font-bold text-slate-700">
                      {item.title}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
                      {item.type}
                    </span>
                  </a>
                ))}
                {matches.length === 0 && (
                  <p className="p-6 text-center text-sm text-slate-500">
                    No results found.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
