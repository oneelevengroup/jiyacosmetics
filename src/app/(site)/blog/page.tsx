import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ConsultCTA from "@/components/home/ConsultCTA";
import { formatPostDate, getPublishedPosts, readingTime } from "@/content/blog";

// Posts go live on a schedule, so re-check hourly.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Eyelid and facial surgery insights from Dr. Sumeet Jindal and the JIYA team in Raleigh, NC: recovery, consultations, results and what to expect.",
  alternates: { canonical: "https://www.jiyacosmetic.com/blog" },
};

export default function BlogIndex() {
  const posts = getPublishedPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <section className="bg-noir pt-32 lg:pt-40">
        <div className="container-site pb-14 lg:pb-20">
          <Reveal>
            <span className="eyebrow text-gold">The JIYA Blog</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 max-w-4xl font-display text-display-lg font-light uppercase text-gold">
              Notes from Dr. Jindal and our team
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-2xl font-sans text-base font-light leading-relaxed text-cream/70">
              Honest answers about eyelid and facial surgery, recovery and natural results, from
              the surgeons and clinicians at JIYA in Brier Creek.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-noir-deep py-16 lg:py-24">
        <div className="container-site">
          {featured && (
            <Reveal>
              <Link
                href={`/blog/${featured.slug}`}
                className="group block border border-cream/10 bg-noir-2 p-8 transition-colors duration-500 hover:border-gold/50 lg:p-12"
              >
                <span className="eyebrow text-gold">Latest</span>
                <h2 className="mt-5 max-w-3xl font-display text-display-md font-light text-cream group-hover:text-gold-soft">
                  {featured.title}
                </h2>
                <p className="mt-5 max-w-2xl font-sans text-[0.95rem] font-light leading-relaxed text-cream/70">
                  {featured.description}
                </p>
                <p className="label mt-7 text-cream/55">
                  {formatPostDate(featured.date)} &nbsp;·&nbsp; {readingTime(featured)} min read
                </p>
              </Link>
            </Reveal>
          )}

          {rest.length > 0 && (
            <ul className="mt-12 grid gap-px bg-cream/10 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post, i) => (
                <Reveal key={post.slug} as="li" delay={0.04 * i} className="bg-noir-deep">
                  <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col p-8">
                    <p className="label text-cream/55">{formatPostDate(post.date)}</p>
                    <h3 className="mt-4 font-display text-2xl font-light leading-snug text-cream group-hover:text-gold-soft">
                      {post.title}
                    </h3>
                    <p className="mt-4 flex-1 font-sans text-sm font-light leading-relaxed text-cream/65">
                      {post.description}
                    </p>
                    <span className="btn-ghost mt-6 self-start">Read article</span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </section>

      <ConsultCTA />
    </>
  );
}
