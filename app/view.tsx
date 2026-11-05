import { allPosts } from "@/lib/posts";

export function PageView() {
  const latest = [...allPosts].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);

  return (
    <div className="field hue-coach">
      <section className="hero hero-wash">
        <div className="wrap hero-grid">
          <div>
            <p className="label">Chuck Proudfit · Founder, SKILLSOURCE®</p>
            <h1>
              Deployed, not
              <br />
              just <em>employed.</em>
            </h1>
            <p className="lede">
              Chuck Proudfit helps leaders and cities put faith to work: strong leaders, healthy
              cultures, and working Christians who are deployed, not just employed.
            </p>
            <div className="hero-actions">
              <a className="btn" href="#contact" data-interest="Speaking">
                Book Chuck
              </a>
              <a className="btn ghost" href="/about">
                About Chuck
              </a>
            </div>
          </div>
          <img
            src="/images/chuck-portrait.svg"
            width="575"
            height="800"
            alt="Chuck Proudfit"
            className="portrait"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="label">Proof</p>
          <div className="cards proof-row">
            <article className="offer-card proof-card">
              <div className="stat">1995</div>
              <p>SKILLSOURCE® established. Founder and president. Strong leaders, healthy cultures, winning strategy.</p>
            </article>
            <article className="offer-card proof-card">
              <div className="stat">2003</div>
              <p>At Work On Purpose founded in Cincinnati. Chuck is president of the board.</p>
            </article>
            <article className="offer-card proof-card">
              <div className="stat">99</div>
              <p>Episodes of Vocation Transformation, 2024 through 2026.</p>
            </article>
            <article className="offer-card proof-card">
              <div className="stat">2</div>
              <p>Published books. BIZNISTRY®, and Citywide Workplace Ministry in a Box.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="label">Work with Chuck</p>
          <h2>Speaking, consulting, and the writing.</h2>
          <div className="cards">
            <a className="panel work-card talk-vest" href="/speaking" style={{ ["--talk" as string]: "#ef5d17" }}>
              <p className="label">Speaking</p>
              <h3>A room, a city, a Monday</h3>
              <p>
                Keynotes on The Choices Profile™, BIZNISTRY®, citywide workplace ministry, and Return
                on Involvement™.
              </p>
              <p className="more">Learn more</p>
            </a>
            <a className="panel work-card talk-vest" href="/consulting" style={{ ["--talk" as string]: "#1e3a5f" }}>
              <p className="label">Consulting</p>
              <h3>SKILLSOURCE®, his firm</h3>
              <p>
                A collaborative network of specialists since 1995. Strong leaders, healthy cultures,
                winning strategies.
              </p>
              <p className="more">Learn more</p>
            </a>
            <a className="panel work-card talk-vest" href="/writing" style={{ ["--talk" as string]: "#1a4e8c" }}>
              <p className="label">Writing & podcast</p>
              <h3>Read it in his words</h3>
              <p>Essays from the archive, two books, and Vocation Transformation.</p>
              <p className="more">Learn more</p>
            </a>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <p className="label">The line</p>
          <h2>Deployed, not just employed.</h2>
          <div className="cards two">
            <article className="lattice-card">
              <p className="label">BIZNISTRY®</p>
              <h3>Business that is also ministry.</h3>
              <p>
                A self-sustaining enterprise dedicated to God, commissioned for a kingdom purpose,
                operating on biblical principles, integrating ministry through the work, and releasing
                a sustained flow of funds for further ministry.
              </p>
            </article>
            <article className="lattice-card">
              <p className="label">Workplace ekklesia</p>
              <h3>The church, still at work.</h3>
              <p>
                Citywide workplace ministry is not a handful of ministries that share a zip code. It
                is one network across church homes, denominations, and sectors. The application is
                Chuck’s. The ekklesia idea is wider than one man.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <p className="label">Writing</p>
          <h2>From the archive.</h2>
          <div className="cards" style={{ gridTemplateColumns: "1fr" }}>
            {latest.map((post) => (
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
