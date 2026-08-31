import topImg from "../../assets/top.png";
import middleLeftImg from "../../assets/middle_left.png";
import middleRightImg from "../../assets/middle_right.jpg";
import startingImg from "../../assets/Starting.png";
import chatImg from "../../assets/chat.png";

export default function Session2() {
  return (
    <section id="events" className="w-full bg-white scroll-mt-[56px]">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12 py-8 lg:py-8">
        <div className="flex flex-col items-start text-left w-full overflow-hidden">
          <p className="font-['Inter'] font-normal text-black max-w-full text-[16px] sm:text-[30px] md:text-[36px] lg:text-[64px] leading-[1.2] lg:leading-[70.4px] tracking-[-2px] break-words">
            An unmatched attendee
          </p>
          <h2 className="font-['Inter'] font-normal text-black max-w-full text-[clamp(48px,11vw,168px)] lg:text-[220px] leading-[0.85] tracking-[-0.06em] lg:tracking-[-2px] break-words break-all">
            Experience
          </h2>
        </div>

        <div className="mt-10 flex flex-col gap-4">
          <div className="w-full overflow-hidden">
            <img src={topImg} alt="Interactive overlays - What's next" className="w-full h-auto block object-cover" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 overflow-hidden">
              <img src={middleLeftImg} alt="Interactive Polls" className="w-full h-auto block object-cover" />
            </div>
            <div className="lg:col-span-5 overflow-hidden h-full min-h-[520px] lg:min-h-[0] flex">
              <div className="relative w-full flex flex-col overflow-hidden bg-gradient-to-b from-[#0B0B0E] via-[#5A5D63] to-[#D6D6D6] p-5 sm:p-6">
                {/* Top text - Figma: 150 Hug x 26 Hug for label */}
                <div className="shrink-0">
                  <h3 className="font-['Inter'] font-medium text-white text-[14px] leading-[20px] tracking-[-0.2px]">HD Video Quality</h3>
                  <p className="font-['Inter'] font-normal text-white/75 text-[13px] sm:text-[14px] leading-[1.5] mt-1.5 max-w-[300px]">
                    Provide interactive experience for your viewers with crystal clear HD video streaming.
                  </p>
                </div>

                {/* Center Starting soon - using Starting.png as requested */}
                <div className="flex-1 flex items-center justify-center py-8 sm:py-6">
                  <img src={startingImg} alt="Starting soon" className="w-[78%] max-w-[280px] h-auto object-contain drop-shadow-sm" style={{ filter: "brightness(0) invert(1)" }} />
                </div>

                {/* Bottom Judy Thomas card - using middle_right png/jpg */}
                <div className="shrink-0">
                  <div className="relative bg-[#F5F5F3] rounded-[16px] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
                    <img src={middleRightImg} alt="Judy Thomas" className="w-full h-[170px] sm:h-[200px] lg:h-[190px] object-cover object-top block" />
                    <div className="absolute top-3 left-3 bg-white rounded-full px-3 py-1.5 border border-black/10 shadow-sm">
                      <span className="font-['Inter'] font-medium text-black text-[12px] leading-none">Judy Thomas</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
            <div className="overflow-hidden flex flex-col bg-[#0A1930] shadow-sm ring-1 ring-black/5">
              <div className="px-6 sm:px-7 py-7 pb-12 sm:pb-14 bg-[linear-gradient(135deg,#070B3A_0%,#1A2B6B_35%,#1A6B7A_75%,#5BE8D6_100%)]">
                <h4 className="font-['Inter'] text-white text-[15px] font-medium tracking-wide">Q&A</h4>
                <p className="font-['Inter'] text-white/90 text-[14px] sm:text-[15px] leading-[1.45] mt-2 max-w-[320px]">
                  Moderate audience questions, allow<br />upvoting, and bring attendees on-stage.
                </p>
              </div>
              {/* Bottom dark area - photo centered in middle on bottom side with side cut */}
              <div className="flex-1 bg-[#0A1930] px-3 sm:px-4 pb-4 pt-0 flex flex-col justify-center">
                <div className="flex flex-col -mt-8 relative z-10 w-[92%] mx-auto">
                  <div className="bg-[#B8FAF0] rounded-[12px] px-3 sm:px-4 py-3 flex items-center gap-3 shadow-[0_4px_20px_rgba(0,0,0,0.18)]">
                    <img src="https://i.pravatar.cc/100?img=15" alt="Tommo Jones" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-['Inter'] text-black text-[14px] sm:text-[15px] font-semibold leading-tight truncate">When is the release date?</p>
                      <p className="font-['Inter'] text-black/60 text-[12px] sm:text-[13px] leading-tight">asked by Tommo Jones</p>
                    </div>
                    <div className="flex flex-col items-center shrink-0 pl-2">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-black"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v5h9l2-5v-2h-4z" /><path d="M5 14a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2v-6H5z" /></svg>
                      <span className="font-['Inter'] text-black text-[12px] font-medium leading-none mt-1">3 votes</span>
                    </div>
                  </div>
                  {/* Stacked depth - little cut from side (inset) */}
                  <div className="bg-[#B8FAF0] h-[10px] mx-2 rounded-b-[12px] opacity-90" />
                  <div className="bg-[#B8FAF0]/60 h-[8px] mx-4 rounded-b-[10px]" />
                </div>
              </div>
            </div>
            <div className="overflow-hidden h-full">
              <img src={chatImg} alt="Chat" className="w-full h-full object-cover block" />
            </div>
          </div>

          <div className="flex justify-center mt-6">
            <a href="#" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/10 bg-white text-black text-[12px] font-medium shadow-sm hover:bg-black/5 transition-colors">
              See all features <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
