import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Podcast · Chuck Proudfit",
  description:
    "Vocation Transformation with Chuck Proudfit. Faith-active working Christians. Episodes from the public feed.",
  alternates: { canonical: "https://chuckproudfit.com/podcast" },
};

const episodes = [
  ["Lou Arnold II (Rewind)", "29 Oct 2026", "https://vocationtransformation.libsyn.com/lou-arnold-ii-rewind"],
  ["Tim Graham (Rewind)", "22 Oct 2026", "https://vocationtransformation.libsyn.com/tim-graham-rewind"],
  ["Karen Riel (Rewind)", "15 Oct 2026", "https://vocationtransformation.libsyn.com/karen-riel-rewind"],
  ["Micaiah Dawson (Rewind)", "8 Oct 2026", "https://vocationtransformation.libsyn.com/micaiah-dawson-rewind"],
  ["Karen Meyers (Rewind)", "1 Oct 2026", "https://vocationtransformation.libsyn.com/karen-meyers-rewind"],
  ["Eric Lies (Rewind)", "24 Sep 2026", "https://vocationtransformation.libsyn.com/eric-lies-rewind"],
  ["Rebecca Rife (Rewind)", "17 Sep 2026", "https://vocationtransformation.libsyn.com/rebecca-rife-rewind"],
  ["Justin Theriot (Rewind)", "10 Sep 2026", "https://vocationtransformation.libsyn.com/justin-theriot-rewind"],
  ["Emily Grant (Rewind)", "3 Sep 2026", "https://vocationtransformation.libsyn.com/emily-grant-rewind"],
  ["Jamal Maxim (Rewind)", "27 Aug 2026", "https://vocationtransformation.libsyn.com/jamal-maxim-rewind"],
  ["Katherine Helms (Rewind)", "20 Aug 2026", "https://vocationtransformation.libsyn.com/katherine-helms-rewind"],
  ["Hawken Lewis (Rewind)", "13 Aug 2026", "https://vocationtransformation.libsyn.com/hawken-lewis-rewind"],
  ["Pete Cafarchio (Rewind)", "6 Aug 2026", "https://vocationtransformation.libsyn.com/pete-cafarchio-rewind"],
  ["James Lenhoff (Rewind)", "30 Jul 2026", "https://vocationtransformation.libsyn.com/james-lenhoff-rewind"],
  ["Jane Doerman (Rewind)", "23 Jul 2026", "https://vocationtransformation.libsyn.com/jane-doerman-rewind"],
];

export default function Page() {
  return (
    <div className="field">
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="wrap">
          <p className="label">The show</p>
          <h1>
            Vocation <em>Transformation.</em>
          </h1>
          <p className="lede">
            Integrating Christian faith and work takes intentionality and innovation. Vocation
            Transformation celebrates the stories of faith-active working Christians. Chuck hosts.
            Ninety-nine episodes sit in the 2024–2026 run. These are the latest on the public feed.
          </p>
          <div className="cards" style={{ gridTemplateColumns: "1fr" }}>
            {episodes.map(([title, date, href]) => (
              <article className="lattice-card episode" key={href}>
                <p className="label">{date}</p>
                <h3>{title}</h3>
                <p className="more">
                  <a href={href}>Open this episode</a>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
