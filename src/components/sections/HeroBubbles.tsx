import BubbleBar from "../layouts/bubblebar";

import topImg from "../../assets/top.png";
import stageImg from "../../assets/middle_left.png";
import divImg from "../../assets/div.png";
import chatImg from "../../assets/chat.png";
import engageImg from "../../assets/engage.png";
import analyzeImg from "../../assets/analyze.png";
import createImg from "../../assets/Create.jpg";
import brandImg from "../../assets/brand.png";

const row1 = [
  { src: topImg, alt: "Poll - How are you feeling today?" },
  { src: stageImg, alt: "Stage 1:30" },
  { src: engageImg, alt: "Analytics dashboard 78" },
  { src: brandImg, alt: "Brand poll" },
];

const row2 = [
  { src: chatImg, alt: "Chat" },
  { src: createImg, alt: "Poll with speaker" },
  { src: analyzeImg, alt: "Stage analyze" },
  { src: divImg, alt: "Video quality" },
  { src: topImg, alt: "Poll duplicate" },
];

export default function HeroBubbles() {
  return (
    <section className="w-full bg-white overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12 pt-10 sm:pt-14 lg:pt-20 pb-6 sm:pb-8">
        <div className="flex flex-col items-center text-center">
          <h1 className="font-['Inter'] font-medium text-black leading-[0.9] tracking-[-0.05em]">
            <span className="block text-[clamp(44px,8vw,84px)] tracking-[-0.05em]">
              Experience
            </span>
            <span className="block text-[clamp(44px,8vw,84px)] tracking-[-0.05em]">
              Welcome
            </span>
          </h1>
          <p className="font-['Inter'] mt-4 max-w-[560px] text-black/60 text-[13px] sm:text-[14px] leading-[1.6]">
            A webinar platform designed for marketers to host jaw-
            <br className="hidden sm:block" />
            dropping experiences that drive revenue.
          </p>
          <BubbleBar text="Demo" href="#" className="mt-5" />
        </div>
      </div>

      <div className="w-full pb-6 sm:pb-8 lg:pb-10 space-y-4 sm:space-y-5">
        <div className="flex gap-3 sm:gap-4 lg:gap-5 overflow-hidden -mx-6 sm:-mx-10 lg:-mx-12 justify-center">
          {row1.map((item, i) => (
            <div
              key={`r1-${i}`}
              className="shrink-0 w-[240px] sm:w-[340px] lg:w-[380px] xl:w-[420px] h-[98px] sm:h-[138px] lg:h-[158px]"
            >
              <BubbleBar
                src={item.src}
                alt={item.alt}
                className="w-full h-full bg-white shadow-sm"
                imgClassName="w-full h-full object-cover object-center block"
              />
            </div>
          ))}
        </div>

        <div className="flex gap-3 sm:gap-4 lg:gap-5 overflow-hidden -mx-6 sm:-mx-10 lg:-mx-12 justify-center">
          {row2.slice(0, 4).map((item, i) => (
            <div
              key={`r2-${i}`}
              className="shrink-0 w-[220px] sm:w-[320px] lg:w-[360px] xl:w-[400px] h-[96px] sm:h-[132px] lg:h-[152px]"
            >
              <BubbleBar
                src={item.src}
                alt={item.alt}
                className="w-full h-full bg-white shadow-sm"
                imgClassName="w-full h-full object-cover object-center block"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
