const PERSON_ID = "https://chuckproudfit.com/#person";
const SITE = "https://chuckproudfit.com";

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Chuck Proudfit",
  url: `${SITE}/`,
  jobTitle: "Founder and President, SKILLSOURCE",
  description:
    "Chuck Proudfit helps leaders and cities put faith to work: strong leaders, healthy cultures, and working Christians who are deployed, not just employed.",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Harvard University",
  },
  award: "BBB Torch Award for business ethics",
  knowsAbout: [
    "faith and work",
    "organizational development",
    "leadership",
    "workplace ministry",
  ],
  worksFor: { "@id": `${SITE}/#skillsource` },
  sameAs: [
    "https://skillsource.com/chuck-proudfit/",
    "https://atworkonpurpose.org/about-us/chuck-proudfit/",
    "https://atworkonpurpose.org/author/chuck/",
    "https://doi.org/10.69492/cbar.v19i1.672",
  ],
};

const skillsource = {
  "@type": "Organization",
  "@id": `${SITE}/#skillsource`,
  name: "SKILLSOURCE",
  url: "https://skillsource.com/",
  foundingDate: "1995",
  founder: { "@id": PERSON_ID },
};

const awop = {
  "@type": "Organization",
  "@id": `${SITE}/#awop`,
  name: "At Work On Purpose",
  url: "https://atworkonpurpose.org/",
  foundingDate: "2003",
  founder: { "@id": PERSON_ID },
};

export function Schema({ extra = [] }: { extra?: Record<string, unknown>[] }) {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [person, skillsource, awop, ...extra],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export { PERSON_ID, SITE };
