import type { Metadata } from "next";

import { ServiceJourneyPage } from "@/components/services/ServiceJourneyPage";
import { serviceJourneys } from "@/lib/services/serviceJourneys";

export const metadata: Metadata = {
  title: "Transit Airport Assistance | Ahlan",
  description:
    "Help between connecting flights, including the transfer route, terminal procedures, lounge access and escort to the next gate.",
};

export default function TransitServicesPage() {
  return <ServiceJourneyPage journey={serviceJourneys.transit} />;
}
