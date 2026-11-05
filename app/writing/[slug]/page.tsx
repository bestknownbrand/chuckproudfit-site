import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Rich } from "@/lib/rich";
import { allPosts, getPost } from "@/lib/posts";

export function generateStaticParams() {
  return allPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Writing · Chuck Proudfit" };
  return {
    title: `${post.title} · Chuck Proudfit`,
    description: post.excerpt,
    alternates: { canonical: `https://chuckproudfit.com/writing/${post.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.date,
    author: { "@id": "https://chuckproudfit.com/#person" },
    mainEntityOfPage: `https://chuckproudfit.com/writing/${post.slug}`,
    sameAs: post.sourceUrl,
  };

  return (
    <div className="field">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <p className="label">{post.date}</p>
          <h1>{post.title}</h1>
          <article className="essay">
            {post.body.map((paragraph, index) => (
              <p key={index}>
                <Rich text={paragraph} />
              </p>
            ))}
            <p className="source-note">
              First published by Chuck Proudfit at At Work On Purpose.{" "}
              <a href={post.sourceUrl}>Original</a>
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
