import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Media · Chuck Proudfit",
  description: "Short and long bios, the case study, and interview topics for hosts booking Chuck Proudfit.",
  alternates: { canonical: "https://chuckproudfit.com/media" },
};

const links = [
  ["SKILLSOURCE biography", "https://skillsource.com/chuck-proudfit"],
  ["At Work On Purpose biography", "https://atworkonpurpose.org/about-us/chuck-proudfit"],
  ["Leadership page", "https://atworkonpurpose.org/about-us/leadership"],
  ["Author archive", "https://atworkonpurpose.org/author/chuck"],
  ["CBAR case study", "https://doi.org/10.69492/cbar.v19i1.672"],
];

export default function Page() {
  return (
    <div className="field">
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <p className="label">Media</p>
          <h1>
            For the <em>host.</em>
          </h1>
          <div className="cards two">
            <article className="essay">
              <p className="label">Short bio</p>
              <p>
                Chuck Proudfit is the founder and president of SKILLSOURCE® and the founder of At
                Work On Purpose. He helps leaders and cities put faith to work. He studied
                organizational development at Harvard University, then worked in general management
                at Procter & Gamble, E&J Gallo Winery, and LensCrafters. He is the co-author of
                BIZNISTRY®: Transforming Lives through Enterprise and the author of Citywide
                Workplace Ministry in a Box. He hosts Vocation Transformation.
              </p>
              <p>
                The long bio is on the <a href="/about">about page</a>. The school is Harvard University.
              </p>
              <p>
                <a className="btn" href="#contact" data-interest="Media">
                  Press inquiry
                </a>
              </p>
            </article>
            <div>
              <p className="label">Interview topics</p>
              <ul className="book-list">
                <li>Deployed, not just employed</li>
                <li>The Choices Profile™</li>
                <li>BIZNISTRY®</li>
                <li>Citywide workplace ministry</li>
                <li>Return on Involvement™</li>
                <li>Spiritual State of the Workplace</li>
              </ul>
            </div>
          </div>
          <div className="cards" style={{ gridTemplateColumns: "1fr" }}>
            {links.map(([name, href]) => (
              <a className="lattice-card" key={href} href={href}>
                <p className="label">On the record</p>
                <h3>{name}</h3>
                <p className="more">Open</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
