export default function Session1() {
  return (
    <section className="w-full bg-black border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-8 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-start">
          <div className="relative w-full max-w-[420px]">
            <h2 className="font-['Inter'] font-normal text-white text-[clamp(32px,4vw,52px)] leading-[clamp(36px,4.5vw,58px)] tracking-[-2px] max-w-full opacity-100">
              World-class teams
              <br />
              are upgrading to
              <br />
              Welcome
            </h2>
            <p className="font-['Inter'] font-normal text-white/70 text-[clamp(14px,1.2vw,17px)] leading-[1.35] tracking-[0%] max-w-full opacity-100 mt-[clamp(16px,2.5vw,36px)]">
              Companies are ditching legacy platforms for the ability to deliver an engaging experience at every level.
            </p>

            <div className="mt-8">
              <div className="flex items-baseline gap-1.5">
                <span className="text-[#00D26A] text-[16px] leading-none">↗</span>
                <span className="font-['Inter'] font-semibold text-white text-[21px] leading-[23px]">
                  66% attendance rate
                </span>
              </div>
              <p className="font-['Inter'] font-normal mt-1 text-white/40 text-[12px] leading-[14px] tracking-[0.02em]">
                Avg attendance for Welcome customers
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-x-10 gap-y-7 items-center">
              <div className="flex items-center gap-2 text-white/60">
                <span className="text-[22px] font-bold tracking-tight">A</span>
                <span className="text-[18px] font-medium tracking-wide opacity-60">Adobe</span>
              </div>
              <div className="text-white/50 text-[18px] tracking-wide font-medium">Checkr</div>

              <div className="flex items-center gap-1.5 text-white/60">
                <span className="w-4 h-4 rounded-[3px] border border-white/30 flex items-center justify-center text-[8px]">□</span>
                <span className="text-[18px] font-medium">Square</span>
              </div>
              <div className="text-white/50 text-[18px] flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-full border border-white/20 flex items-center justify-center text-[7px]">◎</span>
                twilio
              </div>

              <div className="text-white/50 text-[14px] font-medium tracking-tight">1Password</div>
              <div className="text-white/50 text-[13px] tracking-[0.12em] font-semibold">BROADCOM</div>

              <div className="text-white/60 text-[16px] font-black tracking-wide">NBA</div>
              <div className="text-white/50 text-[15px] font-medium italic">Séndoso</div>

              <div className="flex items-center gap-2 text-white/60">
                <span className="text-[18px] font-bold">A</span>
                <span className="text-[18px] opacity-60">Adobe</span>
              </div>
              <div className="flex items-center gap-1 text-white/50 text-[18px] font-bold tracking-wide">
                <span className="w-4 h-3 border border-white/30 rounded-[2px] flex items-center justify-center text-[7px]">✉</span>
                Brex
              </div>

              <div className="text-white/60">
                <div className="text-[18px] font-black tracking-widest leading-none">MOTIVE</div>
                <div className="text-[8px] tracking-[0.15em] opacity-50 leading-none mt-0.5">formerly KeepTruckin</div>
              </div>
              <div className="text-white/50 text-[18px] font-semibold tracking-[0.18em]">UNIVISION</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
