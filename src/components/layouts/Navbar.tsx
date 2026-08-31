import welcome from '../../assets/welcome.png'
import BubbleBar from './bubblebar'

export default function Navbar() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-black border-b border-white/[0.08]">
      <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-12 h-[56px] flex items-center justify-between min-w-0">
        {/* Logo */}
        <a href="#" onClick={(e)=>{e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'})}} className="flex items-center gap-2 shrink-0">
          <img src={welcome} alt="Welcome" className="h-[35px] w-auto object-contain" />
        </a>

        {/* Center links - desktop */}
        <div className="hidden md:flex items-center gap-6 lg:gap-7 absolute left-1/2 -translate-x-1/2">
          <a href="#features" onClick={(e)=>{e.preventDefault(); scrollTo('features')}} className="font-['Inter'] font-normal text-[17px] leading-[18px] tracking-[0%] text-center align-middle text-white/60 hover:text-white transition-colors cursor-pointer">Features</a>
          <a href="#pricing" onClick={(e)=>{e.preventDefault(); scrollTo('pricing')}} className="font-['Inter'] font-normal text-[17px] leading-[18px] tracking-[0%] text-center align-middle text-white/60 hover:text-white transition-colors cursor-pointer">Pricing</a>
          <a href="#events" onClick={(e)=>{e.preventDefault(); scrollTo('events')}} className="font-['Inter'] font-normal text-[17px] leading-[18px] tracking-[0%] text-center align-middle text-white/60 hover:text-white transition-colors cursor-pointer">Events</a>
          <a href="#about" onClick={(e)=>{e.preventDefault(); scrollTo('about')}} className="font-['Inter'] font-normal text-[17px] leading-[18px] tracking-[0%] text-center align-middle text-white/60 hover:text-white transition-colors cursor-pointer">About</a>
          <a href="#blog" onClick={(e)=>{e.preventDefault(); scrollTo('blog')}} className="font-['Inter'] font-normal text-[17px] leading-[18px] tracking-[0%] text-center align-middle text-white/60 hover:text-white transition-colors cursor-pointer">Blog</a>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3 sm:gap-5">
          <a href="#support" onClick={(e)=>{e.preventDefault(); scrollTo('support')}} className="hidden sm:block font-['Inter'] font-normal text-[17px] leading-[18px] tracking-[0%] text-center align-middle text-white/60 hover:text-white transition-colors cursor-pointer">Support</a>
          <a href="#login" onClick={(e)=>{e.preventDefault(); scrollTo('login')}} className="hidden sm:block font-['Inter'] font-normal text-[17px] leading-[18px] tracking-[0%] text-center align-middle text-white/60 hover:text-white transition-colors cursor-pointer">Login</a>

          <BubbleBar text="Demo" />
          {/* mobile menu icon */}
          <button className="md:hidden inline-flex items-center justify-center w-8 h-8 text-white/70 hover:text-white transition-colors" onClick={()=> scrollTo('features')} aria-label="Menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </div>
      </div>
    </nav>
  )
}
