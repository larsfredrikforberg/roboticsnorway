import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInterview, interviews } from "@/content/interviews";
import { formatNewsDate } from "@/content/news";

/**
 * Unlisted interview page. Reachable by direct URL only: it is not linked from the site, not in the
 * sitemap, RSS feed or search corpus, and it asks search engines not to index or follow it.
 */
export function generateStaticParams() {
  return interviews.map((interview) => ({ slug: interview.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const interview = getInterview(slug);
  const robots: Metadata["robots"] = {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  };
  if (!interview) return { title: "Not found", robots };
  return {
    title: interview.title,
    robots,
    openGraph: { title: interview.title, type: "article" },
  };
}

export default async function InterviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const interview = getInterview(slug);
  if (!interview) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <p className="font-heading text-sm tracking-[0.14em] text-flag uppercase">Robotics Norway · Interview</p>
      <h1 className="mt-3 font-heading text-4xl text-navy sm:text-5xl">{interview.title}</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        <time dateTime={interview.date}>{formatNewsDate(interview.date)}</time>
        {` · ${interview.byline}`}
      </p>
      <div className="mt-8 space-y-5 text-base leading-7">
        {interview.intro.map((text, index) => (
          <p key={index}>{text}</p>
        ))}
        {interview.blocks.map((block, index) => {
          if (block.type === "heading") {
            return (
              <h2 key={index} className="pt-6 font-heading text-2xl text-navy">
                {block.text}
              </h2>
            );
          }
          if (block.type === "question") {
            return (
              <p key={index} className="pt-2 font-semibold text-navy">
                {block.text}
              </p>
            );
          }
          if (block.type === "answer") {
            return (
              <div key={index} className="space-y-5">
                {block.paragraphs.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </div>
            );
          }
          return <p key={index}>{block.text}</p>;
        })}
      </div>
      <aside className="mt-12 border-t border-border pt-6 text-sm leading-6 text-muted-foreground">
        <p>{interview.note}</p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {interview.sources.map((source) => (
            <li key={source.href}>
              <a
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-navy underline decoration-border underline-offset-4 hover:decoration-navy"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </article>
  );
}
