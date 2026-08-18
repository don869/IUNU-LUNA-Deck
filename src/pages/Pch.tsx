import NGMA from "./NGMA";
import { pchSlides } from "@/components/slides/pch/pchSlides";

// IUNU LUNA · AI-Driven Crop Management for Tomato Growers.
// Prepared for ProefCentrum Hoogstraten. Uses the default IUNU dark brand.
export default function Pch() {
  return (
    <NGMA
      slides={pchSlides}
      deckKey="pch"
      deckTitle="IUNU LUNA · AI Crop Management for Tomato"
      pdfFilename="IUNU-LUNA-Tomato-ProefCentrum-Hoogstraten.pdf"
    />
  );
}
