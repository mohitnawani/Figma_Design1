export default function Session9() {
  return (
    <section className="w-full bg-black border-t border-white/[0.06] overflow-hidden">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-6 lg:px-10 py-6 sm:py-8 lg:py-8">
        <div className="w-full max-w-[1100px] mx-auto">
          <div className="flex flex-col items-start">
            <div className="flex items-baseline gap-3 sm:gap-4 flex-wrap">
              <span className="font-['Inter'] font-normal text-white/70 text-[clamp(12px,1.4vw,18px)] leading-[1] tracking-[-0.02em] align-middle">
                One platform
              </span>
              <span className="font-['Inter'] font-normal text-white leading-none tracking-[-0.05em] text-[clamp(36px,6.5vw,84px)] leading-[0.9]">
                Endless
              </span>
            </div>
            <span className="font-['Inter'] font-normal text-white leading-none tracking-[-0.05em] sm:ml-[18%] lg:ml-[22%] text-[clamp(36px,6.5vw,84px)] leading-[0.9]">
              Oportunities
            </span>
          </div>
        </div>

        <div className="mt-10 sm:mt-14 border-t border-white/[0.07]" />

        <div className="mt-6 grid grid-cols-2 gap-x-8 sm:gap-x-16 gap-y-3 sm:gap-y-4 max-w-[720px] mx-auto text-center">
          <div className="space-y-3 sm:space-y-4">
            <a href="#" className="font-['Inter'] block text-white/60 hover:text-white text-[12px] sm:text-[13px] transition-colors">
              Webinars
            </a>
            <a href="#" className="font-['Inter'] block text-white/60 hover:text-white text-[12px] sm:text-[13px] transition-colors">
              Product Demos
            </a>
            <a href="#" className="font-['Inter'] block text-white/60 hover:text-white text-[12px] sm:text-[13px] transition-colors">
              Community Events
            </a>
            <a href="#" className="font-['Inter'] block text-white/60 hover:text-white text-[12px] sm:text-[13px] transition-colors">
              AMAs
            </a>
            <a href="#" className="font-['Inter'] block text-white/60 hover:text-white text-[12px] sm:text-[13px] transition-colors">
              Multi-track
            </a>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <a href="#" className="font-['Inter'] block text-white/60 hover:text-white text-[12px] sm:text-[13px] transition-colors">
              Company Meetings
            </a>
            <a href="#" className="font-['Inter'] block text-white/60 hover:text-white text-[12px] sm:text-[13px] transition-colors">
              Customer Training
            </a>
            <a href="#" className="font-['Inter'] block text-white/60 hover:text-white text-[12px] sm:text-[13px] transition-colors">
              Fireside Chat
            </a>
            <a href="#" className="font-['Inter'] block text-white/60 hover:text-white text-[12px] sm:text-[13px] transition-colors">
              Kick-offs
            </a>
            <a href="#" className="font-['Inter'] block text-white/60 hover:text-white text-[12px] sm:text-[13px] transition-colors">
              Workshops
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
