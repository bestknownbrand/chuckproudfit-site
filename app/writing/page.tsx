import type { Metadata } from "next";
import { allPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing · Chuck Proudfit",
  description: "Essays by Chuck Proudfit, in his words, with the original At Work On Purpose dates.",
  alternates: { canonical: "https://chuckproudfit.com/writing" },
};

export default function Page() {
  const posts = [...allPosts].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <div className="field">
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <p className="label">Writing</p>
          <h1>
            In his <em>words.</em>
          </h1>
          <p className="lede">
            Ten essays from the archive, to start. Each one keeps the original At Work On Purpose
            date and links back to the source. The books sit beside the essays, not inside them.
          </p>
          <div className="hero-actions">
            <a className="btn ghost" href="/books">
              The books
            </a>
          </div>
          <div className="cards" style={{ gridTemplateColumns: "1fr" }}>
            {posts.map((post) => (
              <a className="lattice-card" key={post.slug} href={`/writing/${post.slug}`}>
                <p className="label">{post.date}</p>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <p className="more">Read</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
