import { Mail, Plus } from 'lucide-react'

const LogoSvg = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="40"
    height="40"
    viewBox="0 0 256 256"
    fill="none"
  >
    <path
      d="M 256 256 L 178 256 C 150.386 256 128 233.614 128 206 L 128 256 L 0 256 L 0 192 C 0 156.654 28.654 128 64 128 C 99.346 128 128 156.654 128 192 L 128 128 L 256 128 Z M 78 0 C 105.614 0 128 22.386 128 50 L 128 0 L 256 0 L 256 64 C 256 99.346 227.346 128 192 128 C 156.654 128 128 99.346 128 64 L 128 128 L 0 128 L 0 0 Z"
      fill="#321C04"
    />
  </svg>
)

export function AboutSection() {
  return (
    <section
      className="bg-[#F6E4CF] rounded-t-[25px] relative z-10 py-20 md:py-32 px-6"
      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
    >
      <div className="max-w-3xl mx-auto text-center mb-16">
        <p
          className="text-[#321C04] text-base md:text-lg text-center leading-relaxed max-w-lg mx-auto"
          style={{
            WebkitFontSmoothing: 'antialiased',
          }}
        >
          We craft tools that move with your rhythm, not over it. Designed for ease,
          presence, and flow.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-16">
        <button className="flex items-center gap-2 bg-[#321C04] text-[#FFF9F2] rounded-full px-5 py-2.5 font-medium tracking-wide uppercase">
          <div className="w-6 h-6 flex items-center justify-center bg-white rounded-full">
            <Mail size={16} color="#321C04" />
          </div>
          Say hello
        </button>
        <button className="flex items-center gap-2 bg-[#D9C4AA] text-[#321C04] rounded-full px-5 py-2.5 font-medium tracking-wide uppercase">
          <div className="w-6 h-6 flex items-center justify-center bg-white rounded-full">
            <Plus size={16} color="#321C04" />
          </div>
          Stay informed
        </button>
      </div>

      <div className="flex justify-center mb-12">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#D9C4AA]" />
          <div className="flex-1 h-[2px] bg-[#D9C4AA]" />
          <div className="w-2 h-2 rounded-full bg-[#D9C4AA]" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-8">
        <div className="flex items-center gap-3">
          <LogoSvg />
          <span className="text-xs uppercase tracking-widest font-semibold text-[#321C04] leading-none">
            <span className="block">Calm</span>
            <span className="block">Amplified</span>
          </span>
        </div>

        <p
          className="text-[#321C04] text-2xl sm:text-3xl md:text-4xl lg:text-[42px] leading-[1.3] font-normal max-w-2xl"
          style={{
            WebkitFontSmoothing: 'antialiased',
          }}
        >
          We make AI tools and assistants. But, most importantly, we help you remember what
          gentle productivity looks like when software moves with you, not over you. We create
          systems that carry the cognitive weight, so you can attend to what truly counts.
        </p>
      </div>
    </section>
  )
}