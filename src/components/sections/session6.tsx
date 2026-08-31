import createImg from "../../assets/Create.jpg";
import engageImg from "../../assets/engage.png";
import analyzeImg from "../../assets/analyze.png";
import arrowImg from "../../assets/arrow.png";
import BubbleBar from "../layouts/bubblebar";

export default function Session6() {
  return (
    <section className="w-full bg-white border-t border-black/5">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-6 lg:px-10 py-6 sm:py-8 lg:py-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-6">
          <h2 className="font-['Inter'] font-normal text-black leading-[0.9] tracking-[-0.04em] shrink-0">
            <span className="block text-[clamp(42px,6vw,72px)] lg:text-[128px] leading-[0.9] tracking-[-0.04em]">
              How it
            </span>
            <span className="block text-[clamp(42px,6vw,72px)] lg:text-[128px] leading-[0.9] tracking-[-0.04em]">
              works
            </span>
          </h2>

          <div className="lg:max-w-[560px] lg:pt-2">
            <p className="font-['Inter'] font-normal text-black/70 text-[12px] sm:text-[13px] lg:text-[24px] lg:leading-[31.2px] lg:tracking-[0%] max-w-[360px] lg:max-w-[520px]">
              Manage your experience from start to finish, from integrations to
              registration and from interactive stage elements to post-event data,
              it&apos;s all here.
            </p>
            <a
              href="#"
              className="font-['Inter'] mt-4 lg:mt-6 inline-flex items-center justify-center bg-[#5B6CFF] text-white font-medium hover:bg-[#4a5af0] transition-colors rounded-[64px] w-[129.578125px] h-[48px] text-[14px] lg:text-[14px]"
              style={{ paddingTop: '23px', paddingRight: '22.58px', paddingBottom: '25px', paddingLeft: '21px' }}
            >
              Learn more
            </a>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 border-t border-black/10 pt-8 sm:pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-3 xl:col-span-3">
              <p className="font-['Inter'] text-black font-normal text-[15px] sm:text-[16px] leading-none tracking-[-0.01em]">
                Step 1
              </p>
              <h3 className="font-['Inter'] font-normal mt-2 flex items-center gap-4 text-black leading-none text-[clamp(36px,5vw,64px)] tracking-[-0.04em]">
                Create
                <img src={arrowImg} alt="arrow" className="w-[32px] h-[32px] sm:w-[42px] sm:h-[42px] lg:w-[52px] lg:h-[52px] object-contain shrink-0 -translate-y-1" />
              </h3>
              <p className="font-['Inter'] mt-4 text-black text-[13px] sm:text-[14px] lg:text-[15px] leading-[1.6] max-w-[320px] lg:max-w-[340px]">
                Welcome Studio gives you all the tools you need to create and host
                virtual experiences that look awesome and put your brand centerstage.
              </p>
            </div>
            <div className="lg:col-span-9 xl:col-span-9">
              <BubbleBar src={createImg} alt="Create step" />
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 border-t border-black/10 pt-8 sm:pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-3 xl:col-span-3">
              <p className="font-['Inter'] text-black font-normal text-[15px] sm:text-[16px] leading-none tracking-[-0.01em]">
                Step 2
              </p>
              <h3 className="font-['Inter'] font-normal mt-2 flex items-center gap-4 text-black leading-none text-[clamp(36px,5vw,64px)] tracking-[-0.04em]">
                Engage
                <img src={arrowImg} alt="arrow" className="w-[32px] h-[32px] sm:w-[42px] sm:h-[42px] lg:w-[52px] lg:h-[52px] object-contain shrink-0 -translate-y-1" />
              </h3>
              <p className="font-['Inter'] mt-4 text-black text-[13px] sm:text-[14px] lg:text-[15px] leading-[1.6] max-w-[320px] lg:max-w-[340px]">
                Cut through the yawns, grab your audience&apos;s attention, and turn
                passive attendees into active participants.
              </p>
            </div>
            <div className="lg:col-span-9 xl:col-span-9">
              <BubbleBar src={engageImg} alt="Engage step" />
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 border-t border-black/10 pt-8 sm:pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-3 xl:col-span-3">
              <p className="font-['Inter'] text-black font-normal text-[15px] sm:text-[16px] leading-none tracking-[-0.01em]">
                Step 3
              </p>
              <h3 className="font-['Inter'] font-normal mt-2 flex items-center gap-4 text-black leading-none text-[clamp(36px,5vw,64px)] tracking-[-0.04em]">
                Analyze
                <img src={arrowImg} alt="arrow" className="w-[32px] h-[32px] sm:w-[42px] sm:h-[42px] lg:w-[52px] lg:h-[52px] object-contain shrink-0 -translate-y-1" />
              </h3>
              <p className="font-['Inter'] mt-4 text-black text-[13px] sm:text-[14px] lg:text-[15px] leading-[1.6] max-w-[320px] lg:max-w-[340px]">
                Track the success of your events with deep insights and analytics
                measured across the entire attendee experience.
              </p>
            </div>
            <div className="lg:col-span-9 xl:col-span-9">
              <BubbleBar src={analyzeImg} alt="Analyze step" className="w-full h-[264px] max-w-[1038.4px] mx-auto bg-[#f5f5f5] border border-black/5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
