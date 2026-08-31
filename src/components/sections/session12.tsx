import { useState } from "react";

export default function Session12() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ firstName, email });
  };

  return (
    <section className="relative w-full bg-black border-t border-white/[0.06] overflow-hidden">
      {/* Ambient gradients — pure Tailwind arbitrary values, no inline style */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 sm:-top-32 sm:-left-20 h-[520px] w-[880px] sm:h-[620px] sm:w-[1100px] opacity-90 bg-[radial-gradient(55%_85%_at_30%_35%,rgba(225,80,140,0.95)_0%,rgba(220,55,80,0.85)_22%,rgba(150,40,255,0.55)_45%,rgba(60,20,255,0.45)_58%,transparent_72%)] blur-[56px] [filter:blur(56px)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-[14%] h-[420px] w-[560px] opacity-70 hidden sm:block bg-[radial-gradient(70%_70%_at_50%_30%,rgba(255,90,90,0.9)_0%,rgba(255,60,40,0.6)_35%,transparent_70%)] [filter:blur(40px)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 right-[12%] h-[220px] w-[320px] opacity-60 hidden lg:block bg-[radial-gradient(70%_70%_at_50%_50%,rgba(35,40,255,0.9)_0%,transparent_70%)] [filter:blur(28px)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-10 pt-10 sm:pt-14 lg:pt-16 pb-8 sm:pb-10 lg:pb-12">
        <h2 className="font-['Inter'] font-normal text-white max-w-[560px] text-[clamp(34px,5vw,56px)] leading-[1.02] tracking-[-2.5px]">
          Signup for the
          <br />
          newsletter
        </h2>

        <div className="mt-10 sm:mt-14 lg:mt-16 border-t border-white/60">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 pt-6 sm:pt-7">
            <div className="flex items-end order-2 lg:order-1">
              <p className="font-['Inter'] font-normal text-white/80 text-[13px] sm:text-[14px] leading-none">
                Stay connected
              </p>
            </div>

            <form onSubmit={handleSubmit} className="order-1 lg:order-2 w-full">
              <div className="relative">
                <label htmlFor="newsletter-firstname" className="sr-only">
                  First name
                </label>
                <input
                  id="newsletter-firstname"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  autoComplete="given-name"
                  className="font-['Inter'] w-full bg-transparent border-0 border-b border-white/80 focus:border-white outline-none py-3.5 pr-2 text-white placeholder:text-white/55 text-[13px] sm:text-[14px] transition-colors"
                />
              </div>

              <div className="relative mt-3 sm:mt-4">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  required
                  autoComplete="email"
                  className="font-['Inter'] w-full bg-transparent border-0 border-b border-white/80 focus:border-white outline-none py-3.5 pr-10 text-white placeholder:text-white/55 text-[13px] sm:text-[14px] transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-white hover:text-white/80 transition-colors group"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform group-hover:translate-x-[2px]"
                  >
                    <path d="M5 12h14" />
                    <path d="M13 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
