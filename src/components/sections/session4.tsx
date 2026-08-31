import agenaImg from "../../assets/agena.png";
import producerImg from "../../assets/producer.png";
import brandImg from "../../assets/brand.png";
import stageImg from "../../assets/stage.png";
import greenImg from "../../assets/green.png";

export default function Session4() {
  return (
    <section id="features" className="w-full bg-black border-t border-white/[0.06] overflow-hidden scroll-mt-[56px]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-6 lg:px-10 py-8 sm:py-6 md:py-8 lg:py-8">
        <p className="font-['Inter'] font-normal not-italic align-middle break-words text-white text-[clamp(14px,3.05vw,44px)] leading-[0.93] tracking-[-0.045em]">
          Powered by
        </p>
        <div className="mt-1 sm:mt-2 md:mt-3 w-full">
          <h2 className="font-['Inter'] font-normal not-italic align-middle break-words break-all text-white w-full max-w-full text-[clamp(42px,16.4vw,236px)] leading-[0.893] tracking-[-0.042em]">
            Welcome
          </h2>
          <h2 className="font-['Inter'] font-normal not-italic align-middle break-words break-all text-white w-full max-w-full text-right text-[clamp(42px,16.4vw,236px)] leading-[0.893] tracking-[-0.042em]">
            Studio
          </h2>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-6 lg:px-10 pb-8 sm:pb-10 lg:pb-6">
        <div className="relative overflow-hidden p-3 sm:p-4 lg:p-5 xl:p-6 bg-[linear-gradient(41deg,#96B7CD_27%,#E68D83_100%)]">
          <div className="absolute inset-0 ring-1 ring-black/10 pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row gap-6 lg:gap-8 items-start lg:items-center">
            <div className="lg:w-[30%] xl:w-[26%] shrink-0 pt-1 lg:pt-2 px-1 sm:px-2 lg:px-2">
              <h3 className="font-['Inter'] text-[#121213] text-[14px] sm:text-[15px] lg:text-[16px] font-medium leading-tight">
                Drag-n-drop Agenda Builder
              </h3>
              <p className="font-['Inter'] mt-2.5 text-[#121213]/70 text-[12px] sm:text-[12.5px] leading-[1.6] max-w-[300px]">
                Quickly rearrange your webinar&apos;s sequence of actions and
                instantly generate an agenda that auto-updates as you move
                actions around.
              </p>
              <div className="hidden lg:block h-[220px] xl:h-[260px]" />
            </div>

            <div className="flex-1 min-w-0 flex justify-center lg:justify-end  overflow-visible w-full">
              <div className="relative overflow-hidden rounded-[16px] bg-[#0e0e0f] shadow-[0_20px_60px_rgba(0,0,0,0.35)] w-full max-w-[837.34px] w-[min(100%,837.34375px)] aspect-[837.34375/492.796875] opacity-100">
                <img src={agenaImg} alt="Agenda Builder" className="w-full h-full object-cover object-top block rounded-[16px] absolute right-0 bottom-0" />
              </div>

              <img
                src={producerImg}
                alt="Producer"
                className="hidden lg:block absolute pointer-events-none select-none z-20 drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)] w-[185.5px] h-[147.5px] max-w-[185.5px] max-h-[147.5px] object-contain right-[4%] top-[38%] -translate-y-1/2 opacity-100"
              />
              <img
                src={producerImg}
                alt="Producer"
                className="hidden sm:block lg:hidden absolute pointer-events-none select-none z-20 drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)] w-[clamp(110px,18vw,185.5px)] h-auto right-[6%] top-[36%] -translate-y-1/2 opacity-100"
              />
              <img
                src={producerImg}
                alt="Producer"
                className="sm:hidden absolute pointer-events-none select-none z-20 drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)] w-[clamp(110px,32vw,185.5px)] h-auto left-1/2 bottom-[-14px] -translate-x-1/2 opacity-100"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-6 lg:px-10 pb-10 sm:pb-14 lg:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          <div className="bg-[#141414] border border-white/[0.07] overflow-hidden flex flex-col p-6 sm:p-7">
            <h4 className="font-['Inter'] font-normal not-italic align-middle text-white text-[clamp(17px,1.32vw,19px)] leading-[26px] tracking-[-0.2px]">
              Brand customization
            </h4>
            <p className="font-['Inter'] font-normal not-italic align-middle mt-2 text-white/60 text-[clamp(14px,1.1vw,16px)] leading-[20.8px] tracking-[0%]">
              Brand the entire experience including registration pages, emails,
              backdrops, logo placements, fonts, overlays, and photo booth
              templates.
            </p>
            <div className="mt-6 rounded-[12px] overflow-hidden bg-[#0a0a0a] border border-white/[0.06] mx-auto w-full w-[min(100%,444.8px)] h-[370.08px] max-w-[444.8px] opacity-100">
              <img src={brandImg} alt="Brand customization — #6E74FF logo.svg Photobooth" className="w-full h-full object-cover object-top block" />
            </div>
          </div>

          <div className="bg-[#141414] border border-white/[0.07] overflow-hidden flex flex-col p-6 sm:p-7">
            <h4 className="font-['Inter'] font-normal not-italic align-middle text-white text-[clamp(17px,1.32vw,19px)] leading-[26px] tracking-[-0.2px]">
              Stage Kit
            </h4>
            <p className="font-['Inter'] font-normal not-italic align-middle mt-2 text-white/60 text-[clamp(14px,1.1vw,16px)] leading-[20.8px] tracking-[0%]">
              Design branded overlays, lower thirds, and right-side gradients
              directly in the Welcome platform.
            </p>
            <div className="mt-6 rounded-[12px] overflow-hidden bg-[#0a0a0a] border border-white/[0.06] mx-auto w-full w-[min(100%,444.8px)] h-[370.08px] max-w-[444.8px] opacity-100">
              <img src={stageImg} alt="Stage Kit — overlays and gradients" className="w-full h-full object-cover object-top block" />
            </div>
          </div>

          <div className="bg-[#141414] border border-white/[0.07] overflow-hidden flex flex-col p-6 sm:p-7 md:col-span-2 lg:col-span-1">
            <h4 className="font-['Inter'] font-normal not-italic align-middle text-white text-[clamp(17px,1.32vw,19px)] leading-[26px] tracking-[-0.2px]">
              Green Room
            </h4>
            <p className="font-['Inter'] font-normal not-italic align-middle mt-2 text-white/60 text-[clamp(14px,1.1vw,16px)] leading-[20.8px] tracking-[0%]">
              Invite speakers to a private waiting room to meet and prep to go
              on stage.
            </p>
            <div className="mt-6 rounded-[12px] overflow-hidden bg-[#0a0a0a] border border-white/[0.06] mx-auto w-full w-[min(100%,444.8px)] h-[370.08px] max-w-[444.8px] opacity-100">
              <img src={greenImg} alt="Green Room — 8/12 speakers on stage" className="w-full h-full object-cover object-top block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
