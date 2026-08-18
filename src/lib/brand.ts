import iunuLogo from "@/assets/iunu-logo-white.png";
import vbLogoAsset from "@/assets/vb-logo-v2.jpeg.asset.json";

export type BrandKey = "iunu" | "vb";

export interface Brand {
  key: BrandKey;
  name: string;
  logoUrl: string;
  ceoLine: string;
  ceoShort: string;
  urlLabel: string;
  eventLabel: string;
  eventShort: string;
}

const BRANDS: Record<BrandKey, Brand> = {
  iunu: {
    key: "iunu",
    name: "IUNU",
    logoUrl: iunuLogo,
    ceoLine: "Adam Greenberg, CEO of IUNU",
    ceoShort: "Adam Greenberg · CEO, IUNU",
    urlLabel: "ai.iunu.com",
    eventLabel: "NGMA Annual Conference",
    eventShort: "NGMA 2026",
  },
  vb: {
    key: "vb",
    name: "VB",
    logoUrl: vbLogoAsset.url,
    ceoLine: "Edward Verbakel, CEO of VB",
    ceoShort: "Edward Verbakel · CEO, VB",
    urlLabel: "vb-greenhouses.com",
    eventLabel: "China Visit",
    eventShort: "China Visit",
  },
};

export function useBrand(): Brand {
  if (typeof window !== "undefined" && window.location.pathname.toLowerCase().startsWith("/vb")) {
    return BRANDS.vb;
  }
  return BRANDS.iunu;
}
