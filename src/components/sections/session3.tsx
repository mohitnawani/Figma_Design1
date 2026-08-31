import phoneInHandImg from "../../assets/phone_in_hand.jpg";

export default function Session3() {
  return (
    <section id="about" className="w-full bg-black border-t border-b border-white/[0.06] scroll-mt-[56px]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-10 py-16 sm:py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-center">
          <div className="order-1">
            <p className="font-['Inter'] font-normal text-white text-3xl sm:text-4xl lg:text-[56px] leading-tight lg:leading-[66px] tracking-tight max-w-[582px] tracking-[-2px]">
              &quot;Makes other platforms<br />
              look like the 1990s&quot;
            </p>

            <p className="font-['Inter'] mt-4 text-white/60 text-[13px] leading-4">
              — Nate Skinner, CMO at Onfido
            </p>

            <a href="#" className="font-['Inter'] mt-5 inline-flex items-center gap-2 text-[13px] font-medium">
              <span className="text-white border-b border-white/30 pb-0.5 hover:border-white transition-colors">
                Read customer stories
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-white text-[11px] tracking-wide">
                <span className="w-3 h-3 rounded-full bg-white flex items-center justify-center text-[7px] text-black">●</span>
                Onfido →
              </span>
            </a>
          </div>

          <div className="order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px] aspect-square overflow-hidden rounded-2xl">
              <img
                src={phoneInHandImg}
                alt="Makes other platforms look like the 1990s - Nate Skinner testimonial"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
