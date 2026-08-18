import {
  P01Cover, P02Journey, P03Manual, P04Auto, P05Measures, P06Census,
  P07ModResearch, P08ResearchInstrument, P09Compartment,
  P10ModCommercial, P11CropSteering, P12Forecasting, P13Labour,
  P14AskLuna, P15FutureProof, P16Close,
} from "./PchSlides";

// IUNU LUNA · Automatic Crop Data at Scale.
// Prepared for ProefCentrum Hoogstraten (Yoeri).
// Arc: manual does not scale -> automatic at scale -> for research -> for growers -> future-proof.
export const pchSlides = [
  { component: P01Cover, label: "Cover" },
  { component: P02Journey, label: "The Journey" },
  { component: P03Manual, label: "Manual Does Not Scale" },
  { component: P04Auto, label: "Automatic, at Scale" },
  { component: P05Measures, label: "What LUNA Measures" },
  { component: P06Census, label: "Sample to Census" },

  { component: P07ModResearch, label: "For Research" },
  { component: P08ResearchInstrument, label: "A Research Instrument" },
  { component: P09Compartment, label: "See Every Row" },

  { component: P10ModCommercial, label: "At Commercial Scale" },
  { component: P11CropSteering, label: "Use Case · Crop Steering" },
  { component: P12Forecasting, label: "Use Case · Forecasting" },
  { component: P13Labour, label: "Use Case · Labour Quality" },

  { component: P14AskLuna, label: "Ask LUNA" },
  { component: P15FutureProof, label: "A Future-Proof System" },
  { component: P16Close, label: "Close" },
];
