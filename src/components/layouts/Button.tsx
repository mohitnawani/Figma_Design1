
interface ButtonProps {
  text: string
}

// Top
// 23px

// Right
// 22.78px

// Bottom
// 25px

// Left
// 23px



const Button = ({ text }: ButtonProps) => {
  return (
    <button
      className="inline-flex items-center justify-center
               w-[90.78px] h-[48px]
               pt-[23px] pr-[22.78px] pb-[25px] pl-[23px]
               rounded-[64px]
               bg-[#5B6CFF]
               shadow-[inset_1px_1px_1px_0px_#FFFFFF40]
               font-inter font-normal text-[6px] leading-none tracking-normal
               text-white text-center align-middle
               opacity-100"
    >
      {text}
    </button>
  )
}

export default Button