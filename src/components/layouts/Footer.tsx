import welcome from "../../assets/welcome.png";
import archLogo from "../../assets/Vector@2x.png";

export default function Footer() {
  const logoSrc = archLogo;

  return (
    <footer className="w-full bg-black border-t border-white/[0.06]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-20">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 py-10 lg:py-14">
          <div className="shrink-0 lg:w-[260px] flex items-start">
            <img
              src={logoSrc}
              alt="Welcome"
              className="h-[72px] sm:h-[84px] lg:h-[88px] w-auto object-contain brightness-0 invert"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = welcome;
              }}
            />
          </div>

          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10 lg:gap-16">
            <div>
              <p className="font-['Inter'] font-normal text-white/50 text-[11px] sm:text-[12px] tracking-wide">
                Product
              </p>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href="#" className="font-['Inter'] font-normal text-white text-[14px] sm:text-[15px] leading-none hover:text-white/70 transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="font-['Inter'] font-normal text-white text-[14px] sm:text-[15px] leading-none hover:text-white/70 transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="font-['Inter'] font-normal text-white text-[14px] sm:text-[15px] leading-none hover:text-white/70 transition-colors">
                    Book a demo
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-['Inter'] font-normal text-white/50 text-[11px] sm:text-[12px] tracking-wide">
                Explore
              </p>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href="#" className="font-['Inter'] font-normal text-white text-[14px] sm:text-[15px] leading-none hover:text-white/70 transition-colors">
                    Events
                  </a>
                </li>
                <li>
                  <a href="#" className="font-['Inter'] font-normal text-white text-[14px] sm:text-[15px] leading-none hover:text-white/70 transition-colors">
                    Blog
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-['Inter'] font-normal text-white/50 text-[11px] sm:text-[12px] tracking-wide">
                Company
              </p>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href="#" className="font-['Inter'] font-normal text-white text-[14px] sm:text-[15px] leading-none hover:text-white/70 transition-colors">
                    About us
                  </a>
                </li>
                <li>
                  <a href="#" className="font-['Inter'] font-normal text-white text-[14px] sm:text-[15px] leading-none hover:text-white/70 transition-colors">
                    Contact us
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full border-t border-white/[0.08]">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-20 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] sm:text-[12px] text-white/40 font-['Inter']">
            <span>© 2022 Welcome. All right reserved.</span>
            <a href="#" className="hover:text-white/70 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white/70 transition-colors">
              Terms of Service
            </a>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-white/50">
            <a href="#" aria-label="YouTube" className="hover:text-white transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
                <path d="M23 12s0-3.5-.45-5.2a1.5 1.5 0 00-1.06-1.06C19.8 5.3 12 5.3 12 5.3s-7.8 0-9.49.44A1.5 1.5 0 00 1.45 6.8C1 8.5 1 12 1 12s0 3.5.45 5.2a1.5 1.5 0 001.06 1.06C4.2 18.7 12 18.7 12 18.7s7.8 0 9.49-.44a1.5 1.5 0 001.06-1.06C23 15.5 23 12 23 12zm-13.2 3.2V8.8L16 12l-6.2 3.2z" />
              </svg>
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-white transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="w-[16px] h-[16px]">
                <path d="M23 6.1a10 10 0 01-2.83.78A4.93 4.93 0 0022.34 4.3a10 10 0 01-3.12 1.2A4.92 4.92 0 0016.02 4c-2.72 0-4.92 2.21-4.92 4.93 0 .39.04.77.13 1.13A13.96 13.96 0 013 5.67a4.93 4.93 0 001.52 6.57 4.92 4.92 0 01-2.23-.62v.06c0 2.38 1.7 4.37 3.95 4.82a5 5 0 01-2.22.08c.63 1.98 2.47 3.42 4.64 3.46A9.88 9.88 0 011 20.12 13.95 13.95 0 008.55 22.5c7.55 0 11.68-6.26 11.68-11.68l-.01-.53A8.35 8.35 0 0023 6.1z" />
              </svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-white transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="w-[16px] h-[16px]">
                <path d="M20.45 20.45h-3.55V14.4c0-1.44-.52-2.42-1.81-2.42-1 0-1.59.67-1.85 1.32-.1.23-.12.55-.12.88v5.27H9.56s.05-8.55 0-9.44h3.55v1.34c.47-.73 1.32-1.77 3.2-1.77 2.34 0 4.09 1.53 4.09 4.81v5.06zM5.34 7.43a2.06 2.06 0 11 0-4.12 2.06 2.06 0 010 4.12zm1.77 13.02H3.56V11h3.55v9.45zM22.23 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
