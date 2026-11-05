import type { Metadata } from "next";
import { PageView } from "./view";

export const metadata: Metadata = {
  title: "Consulting · Chuck Proudfit",
  description:
    "SKILLSOURCE is Chuck Proudfit’s consultancy. Strong leaders, healthy cultures, winning workplace strategy. Founded 1995.",
  alternates: { canonical: "https://chuckproudfit.com/consulting" },
};

export default function Page() {
  return <PageView />;
}
