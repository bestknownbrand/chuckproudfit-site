const talks = [
  {
    title: "The Choices Profile™",
    text: "Five choices. Integrate rather than isolate. Respond rather than resist. Commit rather than compromise. Serve rather than sit back. Steward rather than spend. A witness is built one choice at a time.",
  },
  {
    title: "BIZNISTRY®",
    text: "Business as ministry: dedicated, commissioned, biblical, integrated, and funding the next work. The name started when SKILLSOURCE carried the ministry instead of a fundraiser.",
  },
  {
    title: "Citywide Workplace Ministry",
    text: "Not ministries that happen to share a zip code. One network across church homes, denominations, and sectors. The church, still at work, in a city. He applies the ekklesia idea. He does not claim he invented it.",
  },
  {
    title: "Spiritual State of the Workplace",
    text: "The struggles working Christians actually name, and the solutions he draws from scripture. It became the founding framework of At Work On Purpose. The printed list of struggles stays unlocked until the wording is confirmed.",
  },
  {
    title: "Return on Involvement™",
    text: "A grid for ministry at work, from Luke 10. Bless, fellowship, meet the felt need, proclaim, disciple. Credit Ed Silvoso’s Prayer Evangelism for the steps. The grid is Chuck’s application.",
  },
];

export function PageView() {
  return (
    <div className="field hue-coach">
      <section className="section hero-wash" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <p className="label">Speaking</p>
          <h1>
            Bring him into the <em>room.</em>
          </h1>
          <p className="lede">
            Keynotes and working sessions for leaders who want Monday to count. He comes from the
            marketplace. He does not perform a church service and call it a keynote.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#contact" data-interest="Speaking">
              Book Chuck
            </a>
          </div>
        </div>
      </section>
      <section className="section speaker-floor">
        <div className="wrap">
          <div className="cards talks">
            {talks.map((talk) => (
              <article className="lattice-card" key={talk.title}>
                <p className="label">Talk</p>
                <h3>{talk.title}</h3>
                <p>{talk.text}</p>
              </article>
            ))}
          </div>
          <div className="cards two" style={{ marginTop: 18 }}>
            <article className="panel">
              <p className="label">Heard in public</p>
              <h3>The record already out.</h3>
              <p>Faith@Work Summit keynote, 2017. Lausanne Movement, Work With Purpose, 2024. iWork4Him. XL Leadership Summit, Cincinnati. Overcomers TV.</p>
            </article>
            <article className="panel">
              <p className="label">For the host</p>
              <h3>Tell him the room.</h3>
              <p>Audience, date, and what you want people to do on Monday. A short bio and a long one are on the media page. Fee and travel are arranged in the conversation, not printed here.</p>
              <p className="more">
                <a href="/media">Media kit</a>
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
