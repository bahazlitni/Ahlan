import type { Metadata } from "next";

import { AboutPage } from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About Ahlan | Airport Assistance in Libya",
  description:
    "Ahlan coordinates the staff, procedures and handovers involved in departure, arrival and transit assistance at the airport.",
};

export default function AboutRoute() {
  return <AboutPage locale="en" />;
}
