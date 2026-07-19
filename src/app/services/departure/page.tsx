import type { Metadata } from "next";

import { ServiceJourneyPage } from "@/components/services/ServiceJourneyPage";
import { serviceJourneys } from "@/lib/services/serviceJourneys";

export const metadata: Metadata = {
  title: "Departure Airport Assistance | Ahlan",
  description:
    "Terminal meet and greet, check-in, baggage and document assistance, security guidance, lounge access and escort to the gate.",
};

export default function DepartureServicesPage() {
  return <ServiceJourneyPage journey={serviceJourneys.departure} />;
}
