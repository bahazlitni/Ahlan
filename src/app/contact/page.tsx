import type { Metadata } from "next";

import { ContactPage } from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact Ahlan | Arrange Airport Assistance",
  description:
    "Send Ahlan your flight number, travel date, airport, passenger count and the assistance you need.",
};

export default function ContactRoute() {
  return <ContactPage locale="en" />;
}
