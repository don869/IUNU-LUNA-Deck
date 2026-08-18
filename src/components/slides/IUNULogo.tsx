import { useBrand } from "@/lib/brand";

export default function IUNULogo({ size = 48, className = "", maxWidth }: { size?: number; className?: string; maxWidth?: number }) {
  const brand = useBrand();
  const isVb = brand.key === "vb";
  return (
    <img
      src={brand.logoUrl}
      alt={brand.name}
      className={className}
      style={{
        height: size,
        width: "auto",
        maxWidth: maxWidth || "none",
        objectFit: "contain",
        // VB logo has a white background – put it on a white pill so the teal/lime marks stay readable on dark slides
        ...(isVb
          ? {
              background: "#ffffff",
              padding: Math.round(size * 0.12),
              borderRadius: Math.round(size * 0.2),
            }
          : {}),
      }}
    />
  );
}
