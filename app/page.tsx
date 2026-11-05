import type { Metadata } from "next";
import { PageView } from "./view";

export const metadata: Metadata = {
  title: "Chuck Proudfit",
  description:
    "Chuck Proudfit helps leaders and cities put faith to work: strong leaders, healthy cultures, and working Christians who are deployed, not just employed.",
  alternates: { canonical: "https://chuckproudfit.com/" },
};

export default function Page() {
  return <PageView />;
}
