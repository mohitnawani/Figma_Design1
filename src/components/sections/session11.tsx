import joinUsImg from "../../assets/join us.jpg";

export default function Session11() {
  return (
    <section id="pricing" className="w-full bg-black border-t border-white/[0.06] overflow-hidden scroll-mt-[56px]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-6 lg:px-10 py-8 sm:py-6 lg:py-14">
        <div className="flex items-start sm:items-center justify-between gap-4">
          <h2 className="font-['Inter'] font-normal text-white leading-none tracking-[-0.04em] text-[clamp(38px,6vw,72px)]">
            Join us
          </h2>
          <a
            href="#"
            className="font-['Inter'] shrink-0 inline-flex items-center justify-center h-[28px] sm:h-[32px] px-4 sm:px-5 rounded-full border border-white/15 bg-white/[0.04] text-white text-[11px] sm:text-[12px] font-medium hover:bg-white/10 transition-colors"
          >
            All events
          </a>
        </div>

        <div className="mt-6 sm:mt-8 border-t border-white/20 pt-0">
          <div className="border border-white/10 rounded-tl-none rounded-tr-[20px] sm:rounded-tr-[24px] rounded-bl-[16px] rounded-br-[16px] sm:rounded-br-[20px] overflow-hidden bg-[#0a0a0a] border-t-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center order-2 lg:order-1">
                <span className="font-['Inter'] inline-flex items-center self-start px-3 py-1 rounded-full border border-white/15 bg-white/[0.04] text-white/60 text-[10px] leading-none">
                  December 21, 2022
                </span>

                <h3 className="font-['Inter'] font-normal mt-4 text-white leading-[1.05] tracking-[-0.03em] text-[clamp(22px,3vw,32px)]">
                  Attention-Grabbing Marketing in a
                  <br />
                  Noisy Market
                </h3>

                <a
                  href="#"
                  className="font-['Inter'] mt-6 inline-flex items-center justify-center self-start h-[32px] px-5 rounded-full bg-[#5B6CFF] text-white text-[12px] font-medium hover:bg-[#4a5af0] transition-colors shadow-[0_4px_16px_rgba(91,108,255,0.25)]"
                >
                  Register
                </a>
              </div>

              <div className="relative order-1 lg:order-2 bg-black lg:bg-[#0a0a0a] p-2 sm:p-3 lg:p-0 flex items-center justify-center lg:justify-end">
                <div className="relative w-full max-w-[520px] aspect-[1.15/0.95] sm:aspect-[1.3/0.9] overflow-hidden rounded-t-full lg:rounded-t-[220px] rounded-b-[16px] lg:rounded-bl-none lg:rounded-br-[20px] bg-[#0e3a3e]">
                  <img
                    src={joinUsImg}
                    alt="Join us - Attention-Grabbing Marketing in a Noisy Market with Alex Kelly and Jena Andres"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
