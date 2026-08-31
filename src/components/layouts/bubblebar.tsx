type BubbleBarProps = {
  text?: string;
  src?: string;
  alt?: string;
  href?: string;
  className?: string;
  imgClassName?: string;
};

const BubbleBar = ({ text, src, alt = "", href = "#", className = "", imgClassName = "w-full h-full object-cover object-center block" }: BubbleBarProps) => {
  if (src) {
    const imgWrapper = className || "w-full h-[264px] max-w-[1038.4px] mx-auto bg-[#f5f5f5]";
    return (
      <div className={`relative overflow-hidden rounded-full ${imgWrapper}`}>
        <img src={src} alt={alt} className={`${imgClassName} w-full h-full`} />
      </div>
    );
  }

  if (!text) return null;
  return (
    <a
      href={href}
      className={`bg-[#5B6CFF] text-white inline-flex items-center justify-center text-center align-middle opacity-100 w-[90.78125px] h-[48px] rounded-[64px] pt-[23px] pr-[22.78px] pb-[25px] pl-[23px] hover:bg-[#4a5af0] transition-colors font-['Inter'] font-normal not-italic text-[16px] leading-[0px] tracking-[0%] ${className}`}
    >
      {text}
    </a>
  );
};

export default BubbleBar;
