import type { Metadata } from "next";
import { PageView } from "./view";

export const metadata: Metadata = {
  title: "Speaking · Chuck Proudfit",
  description:
    "Book Chuck Proudfit. Keynotes on The Choices Profile, BIZNISTRY, citywide workplace ministry, and Return on Involvement.",
  alternates: { canonical: "https://chuckproudfit.com/speaking" },
};

export default function Page() {
  return <PageView />;
}
