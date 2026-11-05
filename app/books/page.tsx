import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Books · Chuck Proudfit",
  description:
    "BIZNISTRY: Transforming Lives through Enterprise, co-author. Citywide Workplace Ministry in a Box, author.",
  alternates: { canonical: "https://chuckproudfit.com/books" },
};

export default function Page() {
  return (
    <div className="field">
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <p className="label">Books</p>
          <h1>
            Two in print. One still <em>open.</em>
          </h1>
          <p className="lede">
            Buy links stay off this page until the editions he wants cited are confirmed. The
            titles are not.
          </p>
          <div className="cards">
            <article className="lattice-card">
              <p className="label">Co-author</p>
              <h3>BIZNISTRY®: Transforming Lives through Enterprise</h3>
              <p>
                Business as ministry, written with his pastor. A self-sustaining enterprise
                dedicated to God, commissioned for a kingdom purpose, operating on biblical
                principles, integrating ministry through the work, and releasing funds for the next
                ministry.
              </p>
            </article>
            <article className="lattice-card">
              <p className="label">Author</p>
              <h3>Citywide Workplace Ministry in a Box</h3>
              <p>
                The city model as a toolkit. Also referenced as Citywide Marketplace Ministry in a
                Box. The city is a network of networks, not a list of programs that share a skyline.
              </p>
            </article>
            <article className="lattice-card">
              <p className="label">Forthcoming</p>
              <h3>Vocation Transformation</h3>
              <p>
                A manuscript under the same name as the podcast. It is not listed as in print, and
                this page does not invent a publication date.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
