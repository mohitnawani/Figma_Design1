import { useRef } from "react";
import canvas1Img from "../../assets/Header_canvas.png";
import salesforcePng from "../../assets/salesforce.png";
import bitwisePng from "../../assets/Bitwies.png";
import drillPng from "../../assets/drill.png";

type Testimonial = {
  name: string;
  role: string;
  company: string;
  para: string;
  avatar: string;
  logo?: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Ally Masi",
    role: "Director of Industries Events Marketing",
    company: "Salesforce",
    para: "We chose Welcome because it’s intuitive, beautifully designed, and made for attendee interaction, making it the perfect way to uplevel our experiences. The Slack-like chat, on-stage Q&A, and polling has increased audience engagement.",
    avatar: "https://i.pravatar.cc/100?img=32",
    logo: "salesforce",
  },
  {
    name: "Talisha Brantley",
    role: "VP of Events",
    company: "Bitwise",
    para: "Before Welcome, I had to get a switcher, use Ecamm, OBS and always needed this or that to make it all work. Now, one or two people can run our virtual events easily without any special equipment. With just one platform, we can do everything we want.",
    avatar: "https://i.pravatar.cc/100?img=26",
    logo: "Bitwise",
  },
  {
    name: "Danny Dribble",
    role: "—",
    company: "dribbble",
    para: "The Welcome experience has been 10 out of 10. When our sponsors like Facebook are considering sponsoring our events, Welcome is our “secret weapon”.",
    avatar: "https://i.pravatar.cc/100?img=15",
    logo: "dribbble",
  },
  {
    name: "Nate Skinner",
    role: "CMO",
    company: "Onfido",
    para: "Makes other platforms look like the 1990s. Welcome is the most engaging event platform we've ever used.",
    avatar: "https://i.pravatar.cc/100?img=12",
    logo: "Onfido",
  },
];

export default function Session8() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = 380;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section className="w-full relative overflow-hidden">
      {/* Bg - canvasImg + top-left gradient like bottom-right so text appears */}
      <div className="absolute inset-0">
        <img src={canvas1Img} alt="" aria-hidden="true" className="w-full h-full object-cover object-center pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(55% 65% at 12% 22%, rgba(184,213,230,0.85) 0%, rgba(184,213,230,0.45) 35%, transparent 65%), radial-gradient(45% 55% at 85% 72%, rgba(233,169,197,0.55) 0%, transparent 60%), linear-gradient(to bottom, rgba(255,255,255,0.18) 0%, transparent 45%)',
          }}
        />
      </div>

      <div className="relative">
        {/* Header - Loved & trusted + arrows on right */}
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-6 lg:px-10 pt-10 sm:pt-14 lg:pt-16 pb-8 sm:pb-10 flex items-end justify-between gap-6">
          <h2 className="font-['Inter'] font-normal text-black responsive-heading text-[clamp(42px,7vw,84px)] lg:text-[148px] lg:leading-[132px] lg:tracking-[-5px]">
            Loved &
            <br />
            trusted
          </h2>
          <div className="flex items-center gap-4 pb-2 shrink-0">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center transition-colors text-[32px] sm:text-[36px] leading-none shadow-[0_4px_20px_rgba(0,0,0,0.15)] border border-black/10 backdrop-blur"
            >
              ←
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center transition-colors text-[32px] sm:text-[36px] leading-none shadow-[0_4px_20px_rgba(0,0,0,0.15)] border border-black/10 backdrop-blur"
            >
              →
            </button>
          </div>
        </div>

        {/* Scrollable cards - gap/margin between articles */}
        <div className="w-full border-t border-white/60">
          <div
            ref={scrollerRef}
            className="flex gap-4 sm:gap-5 lg:gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory scroll-smooth px-4 sm:px-6 md:px-6 lg:px-10 py-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {testimonials.map((t) => (
              <article
                key={t.name}
                className="snap-start shrink-0 w-[85vw] sm:w-[380px] lg:w-[614.390625px] xl:w-[614.390625px] relative flex flex-col min-h-[340px] sm:min-h-[380px] lg:min-h-[416.734375px] lg:h-[416.734375px] border-t-[1px] border-r-[1px] border-white/60 p-6 sm:p-7 lg:p-8 bg-transparent rounded-tr-[48px] overflow-hidden"
              >
                <p className="font-['Inter'] font-normal text-white text-[15px] sm:text-[18px] lg:text-[22px] lg:leading-[31.2px] lg:tracking-[0%] leading-[1.65] flex-1">
                  &quot;{t.para}&quot;
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-[64px] h-[64px] rounded-[64px] object-cover shrink-0 ring-1 ring-white/20" />
                  <div className="min-w-0">
                    <p className="font-['Inter'] text-white font-bold text-[16px] sm:text-[18px] lg:text-[22px] lg:leading-[31.2px] lg:tracking-[0%] leading-none">
                      {t.name}
                    </p>
                    <p className="font-['Inter'] font-normal text-white/70 text-[13px] sm:text-[15px] lg:text-[22px] lg:leading-[31.2px] lg:tracking-[0%] leading-tight mt-1.5">
                      {t.role}
                      <br />
                      {t.company}
                    </p>
                  </div>
                </div>

                <div className="mt-6 min-h-[40px] flex items-center">
                  {t.logo === "salesforce" ? (
                    <img src={salesforcePng} alt="salesforce" className="h-[36px] lg:h-[44px] w-auto object-contain" />
                  ) : t.logo === "Bitwise" ? (
                    <img src={bitwisePng} alt="Bitwise" className="h-[26px] lg:h-[32px] w-auto object-contain brightness-0 invert" />
                  ) : t.logo === "dribbble" ? (
                    <img src={drillPng} alt="dribbble" className="h-[28px] lg:h-[34px] w-auto object-contain brightness-0 invert" />
                  ) : (
                    <span className="text-white/70 text-[16px] lg:text-[22px]">{t.logo}</span>
                  )}
                </div>
              </article>
            ))}
            {/* peek next card like image */}
            <div className="shrink-0 w-6 sm:w-10 lg:w-16 border-t border-r border-white/30 bg-transparent rounded-tr-[24px]" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
