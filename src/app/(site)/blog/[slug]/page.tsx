import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import ConsultCTA from "@/components/home/ConsultCTA";
import { business } from "@/content/site";
import {
  blogAuthor,
  formatPostDate,
  getPost,
  getPublishedPosts,
  isPublished,
  posts,
  readingTime,
} from "@/content/blog";

// Posts go live on a schedule, so re-check hourly.
export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post || !isPublished(post)) return { title: "Blog" };
  const url = `https://www.jiyacosmetic.com/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url,
      publishedTime: `${post.date}T06:00:00-05:00`,
      authors: [blogAuthor.name],
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post || !isPublished(post)) notFound();

  const more = getPublishedPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: `${post.date}T06:00:00-05:00`,
    dateModified: `${post.date}T06:00:00-05:00`,
    mainEntityOfPage: `https://www.jiyacosmetic.com/blog/${post.slug}`,
    author: {
      "@type": "Person",
      name: "Sumeet Jindal",
      honorificPrefix: "Dr.",
      honorificSuffix: "MD, MBA",
      jobTitle: "Ophthalmologist and Oculofacial Surgeon",
      url: "https://www.jiyacosmetic.com/about",
    },
    publisher: {
      "@type": "MedicalBusiness",
      name: business.fullName,
      telephone: business.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: business.address.line1,
        addressLocality: business.address.city,
        addressRegion: business.address.state,
        postalCode: business.address.zip,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        <header className="bg-noir pt-32 lg:pt-40">
          <div className="container-site pb-12 lg:pb-16">
            <Reveal>
              <Link href="/blog" className="eyebrow link-underline text-gold">
                The JIYA Blog
              </Link>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 max-w-4xl font-display text-display-md font-light text-cream [text-wrap:balance]">
                {post.title}
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="label mt-8 text-cream/55">
                Medically reviewed by {blogAuthor.name}
              </p>
              <p className="label mt-2 text-cream/40">
                {formatPostDate(post.date)} &nbsp;·&nbsp; {readingTime(post)} min read
              </p>
            </Reveal>
          </div>
        </header>

        <div className="bg-noir-deep py-14 lg:py-20">
          <div className="container-site">
            <div className="max-w-2xl">
              {post.blocks.map((b, i) => {
                if (b.t === "h2")
                  return (
                    <h2
                      key={i}
                      className="mt-12 font-display text-3xl font-light leading-snug text-gold first:mt-0"
                    >
                      {b.x}
                    </h2>
                  );
                if (b.t === "ul")
                  return (
                    <ul key={i} className="mt-5 space-y-3">
                      {b.items.map((item, j) => (
                        <li
                          key={j}
                          className="relative pl-6 font-sans text-[1.02rem] font-light leading-relaxed text-cream/80 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-3 before:bg-gold"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                return (
                  <p
                    key={i}
                    className="mt-5 font-sans text-[1.02rem] font-light leading-relaxed text-cream/80 first:mt-0"
                  >
                    {b.x}
                  </p>
                );
              })}

              <div className="mt-14 border-t border-cream/10 pt-8">
                <p className="label text-cream/55">About the author</p>
                <p className="mt-3 font-sans text-sm font-light leading-relaxed text-cream/70">
                  {blogAuthor.name} is a {blogAuthor.role.toLowerCase()} and the founder of JIYA,
                  the Jindal Institute for Youthful Aging, in Raleigh, NC.{" "}
                  <Link href="/about" className="link-underline text-gold">
                    Meet the team
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="bg-noir py-16 lg:py-20">
          <div className="container-site">
            <div className="flex items-end justify-between gap-6">
              <h2 className="font-display text-display-md font-light uppercase text-cream">
                Keep reading
              </h2>
              <Link href="/blog" className="btn-ghost">
                All articles
              </Link>
            </div>
            <ul className="mt-10 grid gap-px bg-cream/10 md:grid-cols-3">
              {more.map((p) => (
                <li key={p.slug} className="bg-noir">
                  <Link href={`/blog/${p.slug}`} className="group block h-full p-7">
                    <p className="label text-cream/55">{formatPostDate(p.date)}</p>
                    <h3 className="mt-4 font-display text-xl font-light leading-snug text-cream group-hover:text-gold-soft">
                      {p.title}
                    </h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ConsultCTA />
    </>
  );
}
