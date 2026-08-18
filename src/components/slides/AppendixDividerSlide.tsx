import SlideLayout from "./SlideLayout";
import IUNULogo from "./IUNULogo";

export default function AppendixDividerSlide() {
  return (
    <SlideLayout>
      <div className="flex flex-col items-center justify-center h-full">
        <IUNULogo size={48} className="text-slide-cream/30 mb-[40px]" />
        <p className="text-slide-amber text-[22px] tracking-[0.4em] uppercase font-display font-semibold mb-[16px]">
          Appendix
        </p>
        <h2 className="font-display font-bold text-[72px] text-slide-cream/80">
          Supporting Materials
        </h2>
        <div className="w-[120px] h-[2px] bg-slide-amber/30 mt-[32px]" />
      </div>
    </SlideLayout>
  );
}
