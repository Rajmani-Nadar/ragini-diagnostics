import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getArticle, blogArticles } from "@/data/blog";
import { Badge } from "@/components/ui";
export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const article = getArticle((await params).slug);
  return article
    ? {
        title: `${article.title} | Ragini Diagnostics`,
        description: article.excerpt,
        alternates: { canonical: `/blog/${article.slug}` },
        openGraph: {
          title: article.title,
          description: article.excerpt,
          images: ["/images/og-image.svg"],
        },
      }
    : { title: "Article not found | Ragini Diagnostics" };
}
export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  return (
    <>
      <Header />
      <main className="section-pad pt-36">
        <article className="container max-w-4xl">
          <Badge tone="teal">{article.category}</Badge>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">
            {article.title}
          </h1>
          <div className="mt-5 text-sm text-slate-500">
            {article.date} · {article.readingTime}
          </div>
          <div className="mt-12 grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
            <aside className="h-fit rounded-3xl bg-[#eef6ff] p-6 lg:sticky lg:top-28">
              <div className="text-xs font-bold uppercase tracking-widest text-blue-600">
                In this article
              </div>
              <ul className="mt-4 space-y-3 text-sm font-semibold text-slate-600">
                {article.toc.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
            <div className="space-y-7 text-[17px] leading-8 text-slate-600">
              {article.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="rounded-3xl bg-teal-50 p-6 text-sm leading-7 text-teal-900">
                This article is for general information and does not replace
                advice from a qualified healthcare professional.
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
