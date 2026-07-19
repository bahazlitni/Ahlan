import type { Metadata } from "next";

import { ServiceJourneyPage } from "@/components/services/ServiceJourneyPage";
import { serviceJourneys } from "@/lib/services/serviceJourneys";

export const metadata: Metadata = {
  title: "Arrival Airport Assistance | Ahlan",
  description:
    "Airport reception, passport and customs guidance, baggage reclaim assistance and escort to the passenger's driver or host.",
};

export default function ArrivalServicesPage() {
  return <ServiceJourneyPage journey={serviceJourneys.arrival} />;
}
