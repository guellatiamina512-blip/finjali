import { Image } from "@/components/ui/image";
import { ChevronDown } from "lucide-react";
import { HERO_IMAGE, HERO_VIDEO } from "@/lib/menuSeed";
import { useLang } from "@/lib/i18n";

export default function Hero({ image = HERO_IMAGE, logo = "", onBrowse }) {
  const { t } = useLang();

  return (
    <section className="relative isolate overflow-hidden bg-neutral-950">
      <div className="absolute inset-0">
        <Image src={image} alt="La table Finjali" className="h-full w-full object-cover" />
        <video
          src={HERO_VIDEO}
          poster={image}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="hero-zoom absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/25 to-black/75" />
        <div className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.55)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[82vh] w-full max-w-3xl flex-col items-center justify-between px-6 pb-14 pt-16 sm:min-h-[88vh]">
        <div className="flex flex-1 flex-col items-center justify-center">
          <div className="fade-up flex h-[138px] w-[138px] flex-col items-center justify-center overflow-hidden rounded-full border border-white/35 bg-black/25 backdrop-blur-sm sm:h-[168px] sm:w-[168px]">
            {logo ? (
              <Image
                src={logo}
                alt="Finjali"
                fittingType="fit"
                className="h-full w-full object-contain p-3"
              />
            ) : (
              <>
                <span className="font-display text-[38px] font-light italic leading-none text-[#f6efe7] sm:text-[46px]">
                  F
                </span>
                <span className="arabic mt-1.5 text-[19px] leading-none text-[#f6efe7] sm:text-[22px]">
                  فنجالي
                </span>
              </>
            )}
          </div>
        </div>

        <div className="fade-up flex flex-col items-center" style={{ animationDelay: "180ms" }}>
          <h1 className="pl-[0.34em] font-display text-[24px] font-light uppercase tracking-[0.34em] text-[#f8f2ea] sm:text-[30px]">
            Finjali
          </h1>
          <p className="arabic mt-3 text-center text-[13px] text-white/75">{t.heroLine}</p>
          <p className="mt-1.5 text-center text-[9.5px] uppercase tracking-[0.3em] text-white/50">
            {t.tagline}
          </p>
          <button
            type="button"
            onClick={onBrowse}
            className="mt-7 flex flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.26em] text-white/75 transition hover:text-white"
          >
            {t.menu}
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}