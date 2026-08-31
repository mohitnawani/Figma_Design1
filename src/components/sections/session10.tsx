import creativeImg from "../../assets/creative.png";
import whyWebinarsImg from "../../assets/why webinars.jpg";
import pipelinesImg from "../../assets/pipelines.jpg";

export default function Session10() {
  return (
    <section id="blog" className="w-full bg-white border-t border-black/5 scroll-mt-[56px]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-6 lg:px-10 py-6 sm:py-8 lg:py-8">
        <h2 className="font-['Inter'] font-medium text-black text-center text-[clamp(22px,2.8vw,32px)] leading-[1] tracking-[-0.03em]">
          Recent articles
        </h2>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          <article className="group bg-white rounded-[16px] overflow-hidden flex flex-col">
            <div className="relative overflow-hidden rounded-[12px] bg-[#f5f5f5] aspect-[4/2.6]">
              <img src={creativeImg} alt="8 Creative Ways to Repurpose Your Webinar Content" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300" />
            </div>
            <div className="pt-4 flex flex-col flex-1">
              <p className="font-['Inter'] text-black/40 text-[10px] tracking-wide uppercase">
                Inspiration
              </p>
              <h3 className="font-['Inter'] font-medium mt-2 text-black leading-[1.35] line-clamp-3 text-[14px] tracking-[-0.01em]">
                8 Creative Ways to Repurpose Your Webinar Content
              </h3>
              <a href="#" className="font-['Inter'] mt-3 inline-flex text-[#5B6CFF] text-[12px] font-medium hover:underline underline-offset-2">
                Read
              </a>
            </div>
          </article>

          <article className="group bg-white rounded-[16px] overflow-hidden flex flex-col">
            <div className="relative overflow-hidden rounded-[12px] bg-[#f5f5f5] aspect-[4/2.6]">
              <img src={whyWebinarsImg} alt="Why Webinars Are the #1 Lead Generation Marketing Strategy" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300" />
            </div>
            <div className="pt-4 flex flex-col flex-1">
              <p className="font-['Inter'] text-black/40 text-[10px] tracking-wide uppercase">
                Inspiration
              </p>
              <h3 className="font-['Inter'] font-medium mt-2 text-black leading-[1.35] line-clamp-3 text-[14px] tracking-[-0.01em]">
                Why Webinars Are the #1 Lead Generation Marketing Strategy, You May Not Be Thinking About
              </h3>
              <a href="#" className="font-['Inter'] mt-3 inline-flex text-[#5B6CFF] text-[12px] font-medium hover:underline underline-offset-2">
                Read
              </a>
            </div>
          </article>

          <article className="group bg-white rounded-[16px] overflow-hidden flex flex-col">
            <div className="relative overflow-hidden rounded-[12px] bg-[#f5f5f5] aspect-[4/2.6]">
              <img src={pipelinesImg} alt="How to Drive Qualified Pipeline" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300" />
            </div>
            <div className="pt-4 flex flex-col flex-1">
              <p className="font-['Inter'] text-black/40 text-[10px] tracking-wide uppercase">
                Inspiration
              </p>
              <h3 className="font-['Inter'] font-medium mt-2 text-black leading-[1.35] line-clamp-3 text-[14px] tracking-[-0.01em]">
                How to Drive Qualified Pipeline and Enable Sales After Your Webinar Wraps
              </h3>
              <a href="#" className="font-['Inter'] mt-3 inline-flex text-[#5B6CFF] text-[12px] font-medium hover:underline underline-offset-2">
                Read
              </a>
            </div>
          </article>
        </div>

        <div className="mt-8 sm:mt-10 flex justify-center">
          <a
            href="#"
            className="font-['Inter'] inline-flex items-center justify-center h-[32px] px-5 rounded-full bg-[#5B6CFF] text-white text-[12px] font-medium hover:bg-[#4a5af0] transition-colors shadow-[0_2px_10px_rgba(91,108,255,0.25)]"
          >
            Read the blog
          </a>
        </div>
      </div>
    </section>
  );
}
