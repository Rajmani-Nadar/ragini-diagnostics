import { ArrowRight, Check, Clock3, Home } from "lucide-react";
import { packages } from "@/data/packages";
import { SectionHeading } from "@/components/ui";
export default function PackageBrowser() {
  return (
    <section className="section-pad pt-36">
      <div className="container">
        <SectionHeading
          eyebrow="Health packages"
          title="A smarter way to stay one step ahead."
          copy="Thoughtfully grouped tests that make preventive care easier to begin."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {packages.map((item) => (
            <article
              key={item.slug}
              className={`relative flex flex-col rounded-[32px] border p-7 ${item.featured ? "border-blue-600 bg-[#17243b] text-white shadow-xl shadow-blue-900/15" : "border-slate-100 bg-white shadow-sm"}`}
            >
              {item.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-teal-300 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#17243b]">
                  Most chosen
                </span>
              )}
              <div className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
                {item.subtitle}
              </div>
              <h2 className="mt-3 text-xl font-extrabold">{item.title}</h2>
              <p
                className={`mt-3 text-sm leading-6 ${item.featured ? "text-slate-300" : "text-slate-500"}`}
              >
                {item.description}
              </p>
              <div className="my-6 text-3xl font-extrabold">₹{item.price}</div>
              <div
                className={`mb-6 grid gap-3 text-xs ${item.featured ? "text-slate-300" : "text-slate-500"}`}
              >
                <span className="flex items-center gap-2">
                  <Check size={15} className="text-teal-500" />{" "}
                  {item.testsIncluded.length}+ included tests
                </span>
                <span className="flex items-center gap-2">
                  <Clock3 size={15} className="text-teal-500" />{" "}
                  {item.reportTime} report
                </span>
                <span className="flex items-center gap-2">
                  <Home size={15} className="text-teal-500" /> Home collection
                </span>
              </div>
              <a
                href={`/packages/${item.slug}`}
                className="mt-auto flex items-center justify-center gap-2 rounded-full bg-blue-600 py-3 text-xs font-bold text-white"
              >
                View package <ArrowRight size={14} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
