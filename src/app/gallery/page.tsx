"use client";
import { useState } from "react";
import { X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SectionHeading } from "@/components/ui";
const gallery = [
  {
    title: "Welcome, with warmth",
    category: "Reception",
    color: "from-blue-600 to-cyan-400",
  },
  {
    title: "Care at your doorstep",
    category: "Sample Collection",
    color: "from-teal-500 to-emerald-300",
  },
  {
    title: "Precision in every detail",
    category: "Laboratory Equipment",
    color: "from-slate-700 to-blue-500",
  },
  {
    title: "Health, together",
    category: "Health Camps",
    color: "from-amber-400 to-orange-500",
  },
  {
    title: "A calmer kind of waiting",
    category: "Reception",
    color: "from-cyan-400 to-blue-500",
  },
  {
    title: "Trained hands, gentle care",
    category: "Sample Collection",
    color: "from-emerald-400 to-teal-600",
  },
];
export default function GalleryPage() {
  const [selected, setSelected] = useState<(typeof gallery)[number] | null>(
    null,
  );
  return (
    <>
      <Header />
      <main className="section-pad pt-36">
        <div className="container">
          <SectionHeading
            eyebrow="Inside Ragini"
            title="A lab designed around people."
            copy="A glimpse into the spaces, people, and precision behind every result."
          />
          <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
            {gallery.map((item) => (
              <button
                key={item.title}
                onClick={() => setSelected(item)}
                className="mb-5 block w-full overflow-hidden rounded-[32px] text-left"
              >
                <div
                  className={`flex min-h-64 items-end bg-gradient-to-br ${item.color} p-6 transition hover:scale-[1.02]`}
                >
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-white/70">
                      {item.category}
                    </div>
                    <div className="mt-2 text-xl font-extrabold text-white">
                      {item.title}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/50 p-5"
          onClick={() => setSelected(null)}
        >
          <div
            className={`relative flex aspect-video w-full max-w-3xl items-end rounded-[32px] bg-gradient-to-br ${selected.color} p-8`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              aria-label="Close gallery preview"
              onClick={() => setSelected(null)}
              className="absolute right-5 top-5 rounded-full bg-white/20 p-2 text-white"
            >
              <X size={20} />
            </button>
            <div className="text-3xl font-extrabold text-white">
              {selected.title}
            </div>
          </div>
        </div>
      )}
      <Footer />
    </>
  );
}
