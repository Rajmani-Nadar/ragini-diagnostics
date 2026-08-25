import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SectionHeading } from "@/components/ui";
import { blogArticles } from "@/data/blog";
export const metadata: Metadata = {
  title: "Health Journal | Ragini Diagnostics",
  description: "Clear, practical health information from Ragini Diagnostics.",
};
export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="section-pad pt-36">
        <div className="container">
          <SectionHeading
            eyebrow="Health journal"
            title="Useful context for healthier decisions."
            copy="Practical guides to help you understand tests, preparation, and preventive care."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {blogArticles.map((article) => (
              <article
                key={article.slug}
                className="rounded-[32px] border border-slate-100 bg-white p-7 shadow-sm"
              >
                <div className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
                  {article.category}
                </div>
                <h2 className="mt-4 text-xl font-extrabold leading-tight">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {article.excerpt}
                </p>
                <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
                  <span>{article.date}</span>
                  <span>{article.readingTime}</span>
                </div>
                <a
                  href={`/blog/${article.slug}`}
                  className="mt-6 inline-flex text-sm font-bold text-blue-600"
                >
                  Read article →
                </a>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
