import salesforceImg from "../../assets/salesforce.png";
import hubspotImg from "../../assets/hubsoit-logo.png";
import laptopCanvasImg from "../../assets/laptop_canvas.jpg";
import officeLogo from "../../assets/office_logo.png";
import pillPurpleBars from "../../assets/bottom_left_up.png";

export default function Session7() {
  return (
    <section className="w-full bg-[#f5f5f6] border-t border-black/5 overflow-hidden">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-6 lg:px-10 py-6 sm:py-8 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          <div className="lg:col-span-5 xl:col-span-5 order-1">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-[360px] mx-auto lg:mx-0">
              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="bg-white rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.08)] flex items-center justify-center text-center border border-black/5 w-[160px] h-[224px] max-w-full aspect-[160/224]">
                  <span className="font-['Inter'] text-black/60 text-[11px] leading-tight">
                    Custom
                    <br />
                    Integration
                  </span>
                </div>

                <div className="bg-white rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.08)] flex items-center justify-center border-2 border-[#5B6CFF] relative overflow-hidden w-[160px] h-[224px] max-w-full aspect-[160/224]">
                  <img src={pillPurpleBars} alt="Integration" className="w-[48px] h-auto object-contain" />
                  <span className="font-['Inter'] absolute -bottom-1 bg-[#5B6CFF] text-white text-[9px] px-2 py-0.5 rounded-full">
                    160 × 224
                  </span>
                </div>

                <div className="bg-white rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.08)] flex items-center justify-center border border-black/5 w-[160px] h-[224px] max-w-full aspect-[160/224]">
                  <img src={salesforceImg} alt="salesforce" className="w-[84px] h-auto object-contain" />
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:gap-4 pt-6 sm:pt-8">
                <div className="bg-white rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.08)] flex items-center justify-center border border-black/5 w-[160px] h-[224px] max-w-full aspect-[160/224]">
                  <span className="font-['Inter'] text-[#5a5a7a] text-[13px] font-medium">
                    pardot
                  </span>
                </div>

                <div className="bg-white rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.08)] flex items-center justify-center border border-black/5 w-[160px] h-[224px] max-w-full aspect-[160/224]">
                  <img src={hubspotImg} alt="HubSpot" className="w-[48px] h-auto object-contain" />
                </div>

                <div className="bg-white rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.08)] flex items-center justify-center text-center border border-black/5 opacity-90 w-[160px] h-[224px] max-w-full aspect-[160/224]">
                  <span className="font-['Inter'] text-black/60 text-[11px] leading-tight">
                    Custom
                    <br />
                    Integration
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 xl:col-span-7 order-2 lg:pl-4">
            <h2 className="font-['Inter'] font-normal text-black leading-[0.9] tracking-[-0.04em]">
              <span className="block text-[clamp(36px,6vw,72px)] lg:text-[120px] lg:leading-[128px] lg:tracking-[-5px] leading-[0.9]">
                Integrate
              </span>
              <span className="flex items-center gap-3 sm:gap-4 mt-2 sm:mt-3">
                <span className="inline-flex items-center justify-center shrink-0 overflow-hidden bg-[#6b5cff] rounded-[64px] w-[clamp(120px,16vw,220px)] lg:w-[208px] h-[clamp(56px,7vw,88px)] lg:h-[116px] p-[6px]">
                  <img
                    src={laptopCanvasImg}
                    alt="Dashboard"
                    className="w-full h-full object-cover rounded-[64px]"
                  />
                  <img src={officeLogo} alt="" className="hidden w-6 h-6" />
                </span>
                <span className="text-[clamp(36px,6vw,72px)] lg:text-[120px] lg:leading-[128px] lg:tracking-[-5px] leading-[0.9]">your data</span>
              </span>
            </h2>

            <p className="font-['Inter'] font-normal mt-6 text-black/60 text-[12px] sm:text-[13px] lg:text-[20px] lg:leading-[26px] lg:tracking-[0%] max-w-[360px] lg:max-w-[520px]">
              Leverage your existing marketing platforms and sync the data
              seamlessly
            </p>
          </div>
        </div>
      </div>

    </section>
  );
}
