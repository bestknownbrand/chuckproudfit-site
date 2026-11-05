export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-card">
          <h2>
            Deployed, not just <em>employed.</em>
          </h2>
          <p>
            God has not only employed people in the workplace. He has deployed them. The job is a
            position. The platform is what he gave with it.
          </p>
          <div style={{ marginTop: "22px" }}>
            <a className="btn" href="#contact" data-interest="Speaking">
              Book Chuck
            </a>
          </div>
        </div>
        <div className="cols">
          <div>
            <p className="wordmark" style={{ color: "#fff" }}>
              <span>chuck</span>proudfit
            </p>
            <p>
              Leaders and cities putting faith to work. Strong leaders, healthy cultures, and
              working Christians who are deployed, not just employed.
            </p>
          </div>
          <nav aria-label="Companies">
            <h3>Companies</h3>
            <a href="https://skillsource.com/">SKILLSOURCE®</a>
            <p>Founder and president, est. 1995</p>
          </nav>
          <nav aria-label="Ministry and media">
            <h3>Ministry & media</h3>
            <a href="https://atworkonpurpose.org/">At Work On Purpose</a>
            <p>Founder 2003 · board president</p>
            <a href="/podcast">Vocation Transformation</a>
            <p>Mission to Monday</p>
            <p>Inside Out</p>
          </nav>
          <nav aria-label="Boards and affiliations">
            <h3>Boards & affiliations</h3>
            <p>Transform Our World</p>
            <p>Corporate leadership team</p>
            <p>NET · Neighborhoods Embracing Transformation</p>
            <p>Co-founder</p>
            <p>Good Cities</p>
            <p>Self Sustaining Enterprises</p>
            <p>Nuway Foundation</p>
          </nav>
        </div>
        <p className="legal">
          Books: <a href="/books">BIZNISTRY®</a>
          {" · "}
          <a href="/books">Citywide Workplace Ministry in a Box</a>
          {" · "}
          <a href="/media">Media</a>
          {" · "}© {new Date().getFullYear()} Chuck Proudfit
        </p>
      </div>
    </footer>
  );
}
