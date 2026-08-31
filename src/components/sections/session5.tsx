import laptopImg from "../../assets/laptop.jpg";

export default function Session5() {
  return (
    <section className="w-full bg-[#f8f8f7] border-t border-black/5">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-6 lg:px-10 py-8 sm:py-10 lg:py-6 min-h-[540px] sm:min-h-[640px] lg:min-h-[773.56px] flex items-center overflow-hidden">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-8 xl:gap-12 items-center">
          <div className="order-1 min-w-0 overflow-hidden">
            <h2 className="font-['Inter'] font-normal text-black leading-[0.9] tracking-[-0.05em]">
              <span className="block text-[clamp(52px,8.5vw,132px)] leading-[0.9] tracking-[-0.05em]">
                Drive
              </span>
              <span className="flex items-center gap-3 sm:gap-4 mt-1 sm:mt-2 flex-wrap">
                <span className="inline-flex items-center justify-center shrink-0 overflow-hidden bg-[#efff8a] rounded-full w-[clamp(96px,11vw,184px)] h-[clamp(56px,6vw,96px)] p-[6px]">
                  <img
                    src={laptopImg}
                    alt="Laptop"
                    className="w-full h-full object-contain object-center rounded-full"
                  />
                </span>
                <span className="text-[clamp(52px,8.5vw,132px)] leading-[0.9] tracking-[-0.05em] min-w-0">
                  Revenue
                </span>
              </span>
            </h2>
          </div>

          <div className="order-2 min-w-0 lg:pl-4 xl:pl-8">
            <div className="max-w-[360px] ml-auto lg:ml-auto lg:max-w-[300px] xl:max-w-[340px] w-full">
              <div className="py-7 sm:py-8 border-b border-black/10">
                <p className="font-['Inter'] font-medium text-black leading-none text-[clamp(36px,4vw,56px)] tracking-[-0.03em]">
                  +87%
                </p>
                <p className="font-['Inter'] font-normal mt-2.5 text-black/70 text-[13px] sm:text-[15px] leading-[1.4]">
                  increased attendee engagement
                </p>
                <p className="font-['Inter'] text-black/40 text-[12px] sm:text-[13px] leading-none mt-1.5">
                  at Bitwise
                </p>
              </div>

              <div className="py-7 sm:py-8 border-b border-black/10">
                <p className="font-['Inter'] font-medium text-black leading-none text-[clamp(36px,4vw,56px)] tracking-[-0.03em]">
                  $1.7M
                </p>
                <p className="font-['Inter'] font-normal mt-2.5 text-black/70 text-[13px] sm:text-[15px] leading-[1.4]">
                  pipeline generated
                </p>
                <p className="font-['Inter'] text-black/40 text-[12px] sm:text-[13px] leading-none mt-1.5">
                  at Everbridge
                </p>
              </div>

              <div className="py-7 sm:py-8">
                <p className="font-['Inter'] font-medium text-black leading-none text-[clamp(36px,4vw,56px)] tracking-[-0.03em]">
                  58%
                </p>
                <p className="font-['Inter'] font-normal mt-2.5 text-black/70 text-[13px] sm:text-[15px] leading-[1.4]">
                  attendee conversion rate
                </p>
                <p className="font-['Inter'] text-black/40 text-[12px] sm:text-[13px] leading-none mt-1.5">
                  at Interfolio
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
