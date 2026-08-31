import Navbar from "./Navbar";
import canvasImg from "../../assets/Header_canvas.png";
import bgmImg from "../../assets/Header_bgm.png";
import photoImg from "../../assets/photo.jpg";
import frontImg from "../../assets/Header_Front.png";

const Header = () => {
  return (
    <header className="relative w-full bg-black overflow-hidden">
      <Navbar />

      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12 flex flex-col items-center text-center pt-5 sm:pt-10 lg:pt-[40px] pb-4 sm:pb-6">
        <h1 className="font-inter font-normal relative z-20 text-white tracking-[-0.04em] leading-[0.95] text-[64px] sm:text-[80px] lg:text-[103px] lg:tracking-[-1px]">
          Captivate &amp; Convert
        </h1>

        <p className="relative z-20 mt-4 max-w-[580px] text-[16px] sm:text-[17px] leading-[1.6] text-white/70 font-normal">
          A webinar platform designed for marketers to host
          <br className="hidden sm:block" />
          jaw-dropping experiences that drive revenue.
        </p>

        <div className="relative z-20 mt-6 flex items-center gap-3">
          <a
            href="#"
            className="inline-flex items-center justify-center h-[36px] px-6 rounded-full bg-[#5B6CFF] text-white text-[15px] font-medium shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)] hover:bg-[#4a5af0] transition-colors"
          >
            Demo
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 h-[36px] px-5 pr-5 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur text-white text-[15px] font-medium hover:bg-white/10 transition-colors"
          >
            <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-white text-black">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
                <path d="M1.5 0.8L6.2 4L1.5 7.2V0.8Z" />
              </svg>
            </span>
            How it works
          </a>
        </div>

        {/*
          Container height is driven ONLY by the card (real content).
          canvas + bgm are `absolute` and centered on this container —
          being out of flow, their large size can no longer stretch the gap above.
        */}
        <div className="relative mt-5 sm:mt-6 lg:mt-7 w-full max-w-[1400px] flex justify-center z-10">
          {/* 1 - CANVAS - decorative, out of flow, centered on the card below */}
          <img
            src={canvasImg}
            alt=""
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0 w-[150%] max-w-none h-auto"
          />

          {/* 2 - BGM - decorative, out of flow, centered on the card below */}
          <img
            src={bgmImg}
            alt=""
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-[1] w-[104%] h-auto rounded-[20px]"
          />

          {/* platform shadow under the card */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-[6px] w-[70%] h-[22px] bg-black/70 rounded-[50%] blur-[10px] z-0" />

          {/* 3 & 4 - CARD - the ONLY element in normal flow, so it alone sets the container height */}
          <div className="relative w-[92%] rounded-[14px] sm:rounded-[20px] overflow-hidden border border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.75)] z-10">
            <div className="relative w-full grid grid-cols-1 grid-rows-1 place-items-center overflow-hidden bg-transparent">
              <img
                src={photoImg}
                alt="Speaker"
                className="col-start-1 row-start-1 w-[92%] h-auto rounded-[12px]"
              />
              <img
                src={frontImg}
                alt=""
                className="col-start-1 row-start-1 w-full h-auto pointer-events-none select-none"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;