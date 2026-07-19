export type ServiceJourneySlug = "departure" | "arrival" | "transit";

export type ServiceStep = {
  phase: string;
  title: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
};

export type ServiceJourney = {
  slug: ServiceJourneySlug;
  label: string;
  arabicLabel: string;
  headerTitle: string;
  headerAccent: string;
  headerDescription: string;
  overviewTitle: string;
  overviewDescription: string;
  route: [string, string, string];
  steps: ServiceStep[];
  included: string[];
  tailoredTitle: string;
  tailoredDescription: string;
  tailoredOptions: Array<{
    number: string;
    title: string;
    description: string;
  }>;
  availabilityNote: string;
  nextJourney: {
    slug: ServiceJourneySlug;
    label: string;
  };
};

export const serviceJourneys: Record<ServiceJourneySlug, ServiceJourney> = {
  departure: {
    slug: "departure",
    label: "Departure",
    arabicLabel: "المغادرة",
    headerTitle: "Departure services",
    headerAccent: "",
    headerDescription:
      "An Ahlan concierge meets you at the agreed terminal point and assists with check-in, baggage, travel documents, security, lounge access and boarding.",
    overviewTitle: "What happens from the terminal entrance to the gate",
    overviewDescription:
      "After confirming the meeting point and flight details, we guide each airport step in order. You know where to go, what is needed at the next checkpoint and when it is time to leave the lounge for boarding.",
    route: ["Terminal arrival", "Formalities & lounge", "Boarding gate"],
    steps: [
      {
        phase: "Meet & greet",
        title: "We meet you at the agreed terminal point",
        description:
          "Your Ahlan concierge is ready at the agreed meeting point, identifies your party and establishes one clear point of contact for the entire departure.",
        details: [
          "Personal guest identification and welcome",
          "Drop-off or chauffeur coordination",
          "Immediate review of flight and passenger details",
        ],
        image: "/journey/frame_130.webp",
        imageAlt:
          "An Ahlan concierge receiving a guest's black travel bag at the airport",
      },
      {
        phase: "Baggage & check-in",
        title: "We assist with check-in and baggage",
        description:
          "We guide you to the appropriate airline position, assist with check-in and keep baggage handling, boarding passes and available passenger requests together.",
        details: [
          "Airline check-in and baggage-drop assistance",
          "Boarding pass, seat and flight-detail confirmation",
          "Baggage support through the permitted handover point",
        ],
        image: "/journey/frame_220.webp",
        imageAlt:
          "A guest walking through Ahlan's private airport reception corridor",
      },
      {
        phase: "Travel documents",
        title: "We prepare documents for each checkpoint",
        description:
          "Your concierge helps organize passports and travel documents before each formal checkpoint, reducing avoidable interruptions along the way.",
        details: [
          "Passport and travel-document guidance",
          "Document sequence prepared for airport formalities",
          "Clear direction before each official checkpoint",
        ],
        image: "/journey/frame_340.webp",
        imageAlt:
          "An Ahlan receptionist carefully reviewing a guest's passport",
      },
      {
        phase: "Priority passage",
        title: "We guide security and immigration procedures",
        description:
          "We escort you through security and departure immigration, using Fast Track channels wherever airport permissions and availability allow.",
        details: [
          "Fast Track security and immigration where available",
          "Personal guidance at every queue and checkpoint",
          "Assistance with cabin baggage through screening",
        ],
        image: "/journey/frame_470.webp",
        imageAlt:
          "An Ahlan agent assisting a guest at a private airport security checkpoint",
      },
      {
        phase: "VIP lounge",
        title: "We take you to the VIP lounge",
        description:
          "Once formalities are complete, we settle you into the VIP lounge. While you rest or work, our team watches the flight and the clock.",
        details: [
          "VIP lounge access and comfortable seating",
          "Refreshments during the pre-flight wait",
          "Live flight monitoring and boarding notification",
        ],
        image: "/journey/frame_690.webp",
        imageAlt:
          "Coffee and a pastry overlooking an aircraft landing beyond the VIP lounge",
      },
      {
        phase: "Gate escort",
        title: "We collect you when boarding begins",
        description:
          "We collect you from the lounge at the right time, lead the route to your gate and remain alongside you until the final permitted handover point.",
        details: [
          "Timely lounge collection",
          "Personal escort to the departure gate",
          "Boarding guidance and final flight-status check",
        ],
        image: "/journey/frame_820.webp",
        imageAlt: "A guest boarding an aircraft at the end of the Ahlan journey",
      },
    ],
    included: [
      "Personalized Meet & Greet",
      "Check-in assistance",
      "Passport and travel-document assistance",
      "Fast Track where available",
      "Baggage assistance",
      "VIP lounge access",
      "Flight monitoring and boarding notifications",
      "Escort to the departure gate",
    ],
    tailoredTitle: "Tell us who is travelling",
    tailoredDescription:
      "Passenger age, group size, mobility needs, protocol requirements and onward transport all affect the plan. Share them in advance so we can prepare the right assistance.",
    tailoredOptions: [
      {
        number: "01",
        title: "Executive & protocol",
        description:
          "Airport coordination for executives, corporate groups, diplomats and official delegations.",
      },
      {
        number: "02",
        title: "Families & assisted travel",
        description:
          "A calmer route for families, children, elderly guests and passengers requiring mobility support.",
      },
      {
        number: "03",
        title: "Groups & private aviation",
        description:
          "Coordinated movement for groups, chauffeur connections, private jets and FBO requirements.",
      },
    ],
    availabilityNote:
      "Fast Track lanes, lounge entry, gate access and airside assistance remain subject to airport, airline and security permissions. We confirm the available service plan before travel.",
    nextJourney: { slug: "arrival", label: "Arrival services" },
  },
  arrival: {
    slug: "arrival",
    label: "Arrival",
    arabicLabel: "الوصول",
    headerTitle: "Arrival services",
    headerAccent: "",
    headerDescription:
      "An Ahlan concierge meets you at the earliest permitted point, guides immigration and customs, helps with baggage reclaim and escorts you to your driver or host.",
    overviewTitle: "From the meeting point to your driver",
    overviewDescription:
      "We monitor the arriving flight, confirm where the concierge can meet you and coordinate the route through the terminal. The service ends after a confirmed handover at the agreed pickup point.",
    route: ["Aircraft or terminal", "Formalities & baggage", "Onward transfer"],
    steps: [
      {
        phase: "Airport reception",
        title: "We meet you at the earliest permitted point",
        description:
          "We monitor the incoming flight and welcome you at the aircraft exit or inside the terminal where access permits, with an optional personalized name board.",
        details: [
          "Live arrival-flight monitoring",
          "Meet at aircraft exit or terminal where permitted",
          "Optional name-board reception",
        ],
        image: "/journey/frame_740.webp",
        imageAlt:
          "An Ahlan concierge welcoming and directing a guest through a premium airport corridor",
      },
      {
        phase: "Immigration",
        title: "We guide you through passport control",
        description:
          "Your concierge prepares you for immigration, directs the correct route and uses priority channels wherever the airport makes them available.",
        details: [
          "Fast Track immigration where available",
          "Passport and arrival-document guidance",
          "Personal escort between formal checkpoints",
        ],
        image: "/journey/frame_340.webp",
        imageAlt:
          "A concierge checking travel documents at the Ahlan reception desk",
      },
      {
        phase: "Baggage reclaim",
        title: "We help at baggage reclaim",
        description:
          "At baggage reclaim, we identify the correct belt, assist with collection and coordinate porter support when required and available.",
        details: [
          "Baggage-belt guidance and reclaim assistance",
          "Porter coordination when available",
          "Support for special or priority luggage",
        ],
        image: "/journey/frame_130.webp",
        imageAlt:
          "An Ahlan concierge securely taking care of a guest's travel bag",
      },
      {
        phase: "Customs & formalities",
        title: "We guide customs and terminal procedures",
        description:
          "We keep the route through customs and terminal procedures easy to follow, staying with you until all arrival formalities are complete.",
        details: [
          "Customs-route guidance",
          "Escort through required airport procedures",
          "Ongoing coordination with the receiving party",
        ],
        image: "/journey/frame_470.webp",
        imageAlt:
          "An Ahlan agent guiding a guest through a controlled airport checkpoint",
      },
      {
        phase: "Refresh & regroup",
        title: "We arrange a waiting area when needed",
        description:
          "When onward arrangements require time, we can guide you to a comfortable waiting area with refreshments while the next movement is confirmed.",
        details: [
          "Comfortable waiting-area coordination",
          "Refreshments where included and available",
          "Continued contact with chauffeur or host",
        ],
        image: "/journey/frame_600.webp",
        imageAlt:
          "Refreshments being served in Ahlan's calm VIP lounge",
      },
      {
        phase: "Onward handover",
        title: "We escort you to your driver or host",
        description:
          "We escort you to the agreed pickup point and complete a clear handover to your chauffeur, hotel transfer, host or designated receiver.",
        details: [
          "Escort to chauffeur or designated pickup point",
          "Hotel and executive-transfer coordination",
          "Confirmed handover before the concierge departs",
        ],
        image: "/journey/frame_20.webp",
        imageAlt:
          "A black Ahlan executive car waiting outside a modern airport terminal",
      },
    ],
    included: [
      "Personalized airport reception",
      "Optional name board",
      "Aircraft-exit or terminal meet where permitted",
      "Fast Track where available",
      "Immigration and customs guidance",
      "Baggage reclaim assistance",
      "Waiting area and refreshments where available",
      "Escort to chauffeur or pickup point",
    ],
    tailoredTitle: "Tell us what happens after landing",
    tailoredDescription:
      "Tell us whether the passenger is meeting family, a hotel driver, an executive chauffeur or an official delegation. We will prepare the pickup and handover accordingly.",
    tailoredOptions: [
      {
        number: "01",
        title: "Chauffeur connections",
        description:
          "A coordinated handover to limousine, hotel transport or a designated private driver.",
      },
      {
        number: "02",
        title: "Family & mobility support",
        description:
          "Patient, practical assistance for children, elderly travellers and passengers with reduced mobility.",
      },
      {
        number: "03",
        title: "Diplomatic & group reception",
        description:
          "Structured reception plans for protocol guests, corporate teams and larger travelling parties.",
      },
    ],
    availabilityNote:
      "Meeting position, Fast Track access, porter support and waiting facilities vary by airport and flight. Airside reception is provided only where airport and security permissions allow.",
    nextJourney: { slug: "transit", label: "Transit services" },
  },
  transit: {
    slug: "transit",
    label: "Transit",
    arabicLabel: "العبور",
    headerTitle: "Transit services",
    headerAccent: "",
    headerDescription:
      "An Ahlan concierge meets the arriving flight, checks the next gate and boarding time, guides the permitted transfer route and escorts you to the next departure.",
    overviewTitle: "We manage the route to your next flight",
    overviewDescription:
      "We verify the live connection details as soon as you arrive. For a short connection we move directly through the required procedures; for a longer layover we arrange lounge time and return for boarding.",
    route: ["Arrival gate", "Transfer or lounge", "Connecting flight"],
    steps: [
      {
        phase: "Meet & assess",
        title: "We meet you when the first flight arrives",
        description:
          "Your concierge meets you at the earliest permitted point and immediately confirms the next flight, gate, boarding time and current operating conditions.",
        details: [
          "Meet & Assist for the arriving flight",
          "Live connection and gate verification",
          "A clear transfer plan explained immediately",
        ],
        image: "/journey/frame_740.webp",
        imageAlt:
          "An Ahlan concierge directing a guest through an airport transfer corridor",
      },
      {
        phase: "Connection guidance",
        title: "We confirm the next gate and transfer route",
        description:
          "We guide the required transfer procedures and documents, keeping the passenger on the correct path through a terminal change or controlled checkpoint.",
        details: [
          "Connection-document and boarding-pass guidance",
          "Direction through transfer formalities",
          "Support when gates or flight details change",
        ],
        image: "/journey/frame_340.webp",
        imageAlt:
          "An Ahlan representative reviewing a passenger's connection documents",
      },
      {
        phase: "Fast transfer",
        title: "We guide the fastest permitted transfer",
        description:
          "For shorter connections, we coordinate the fastest available permitted movement between terminals, checkpoints and departure areas.",
        details: [
          "Fast transfer between terminals or gates",
          "Priority-channel guidance where available",
          "Continuous monitoring of remaining connection time",
        ],
        image: "/journey/frame_470.webp",
        imageAlt:
          "A guest moving through an airport checkpoint with an Ahlan agent",
      },
      {
        phase: "Layover lounge",
        title: "We take you to the lounge on longer layovers",
        description:
          "For longer layovers, we settle you into the lounge while continuing to monitor the next flight and the ideal time to leave for boarding.",
        details: [
          "Lounge access during the layover",
          "Refreshments and a comfortable place to rest",
          "Flight monitoring while you wait",
        ],
        image: "/journey/frame_690.webp",
        imageAlt:
          "A quiet airport lounge view with coffee, pastry and an aircraft outside",
      },
      {
        phase: "Boarding handover",
        title: "We escort you to the connecting gate",
        description:
          "We notify you, collect you from the lounge if needed and escort you toward the connecting gate for a calm final handover.",
        details: [
          "Boarding notification and lounge collection",
          "Escort to the connecting departure gate",
          "Final confirmation before boarding",
        ],
        image: "/journey/frame_820.webp",
        imageAlt:
          "A passenger completing the airport journey by boarding the next aircraft",
      },
    ],
    included: [
      "Meet & Assist for connecting flights",
      "Live connection monitoring",
      "Transfer between terminals or gates",
      "Connection-document guidance",
      "Priority assistance where available",
      "Lounge access during layovers",
      "Boarding notifications",
      "Escort toward the connecting gate",
    ],
    tailoredTitle: "Tell us how much connection time you have",
    tailoredDescription:
      "Connection time, terminal changes, passenger mobility and visa requirements determine the route. We review them before travel and adjust for live flight changes.",
    tailoredOptions: [
      {
        number: "01",
        title: "Short connections",
        description:
          "A direct, time-conscious route focused on formalities, gate changes and the fastest permitted transfer.",
      },
      {
        number: "02",
        title: "Long layovers",
        description:
          "Lounge coordination, refreshments and active flight monitoring while the passenger rests or works.",
      },
      {
        number: "03",
        title: "Complex itineraries",
        description:
          "Added guidance for families, groups, mobility requirements, terminal changes and multi-sector travel.",
      },
    ],
    availabilityNote:
      "Transfer routes, minimum connection handling, lounge entry and priority access depend on airport, airline, visa and security requirements. Ahlan cannot override official boarding cutoffs or border decisions.",
    nextJourney: { slug: "departure", label: "Departure services" },
  },
};
