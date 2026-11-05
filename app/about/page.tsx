import type { Metadata } from "next";
import { PageView } from "./view";

export const metadata: Metadata = {
  title: "About · Chuck Proudfit",
  description:
    "Who is Chuck Proudfit? Founder of SKILLSOURCE and At Work On Purpose. Harvard University. Cincinnati. Faith at work.",
  alternates: { canonical: "https://chuckproudfit.com/about" },
};

export default function Page() {
  return <PageView />;
}
