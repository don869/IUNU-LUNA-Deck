import NGMA from "./NGMA";
import { cronosSlides } from "@/components/slides/luna/lunaSlides";

export default function Cronos() {
  return (
    <NGMA
      slides={cronosSlides}
      deckKey="cronos"
      deckTitle="IUNU LUNA · What It Does"
      pdfFilename="IUNU-LUNA-What-It-Does.pdf"
    />
  );
}
