import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Chuck · Chuck Proudfit",
  description: "Book Chuck Proudfit for speaking, consulting, or a media request.",
  alternates: { canonical: "https://chuckproudfit.com/contact" },
};

export default function Page() {
  return (
    <div className="field">
      <section className="section hero-wash" style={{ paddingTop: 56 }}>
        <div className="wrap hero-grid">
          <div>
            <p className="label">Book Chuck</p>
            <h1>
              Name and email are <em>enough.</em>
            </h1>
            <p className="lede">
              Speaking, consulting, or a media request. One form. Tell him the room, the firm, or
              the show.
            </p>
            <div className="hero-actions">
              <a className="btn" href="#contact" data-interest="Speaking">
                Open the form
              </a>
            </div>
          </div>
          <article className="panel">
            <p className="label">Also public</p>
            <h3>The organizations</h3>
            <p>
              <a href="https://skillsource.com/">skillsource.com</a>
            </p>
            <p>
              <a href="https://atworkonpurpose.org/">atworkonpurpose.org</a>
            </p>
            <p>Mission to Monday and Inside Out are his. Public URLs are not printed until he confirms them.</p>
          </article>
        </div>
      </section>
    </div>
  );
}
