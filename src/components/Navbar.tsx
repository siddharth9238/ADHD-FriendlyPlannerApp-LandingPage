import { useState } from 'react'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="absolute top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center justify-center">
        <div className="relative flex items-center gap-3 rounded-full bg-white px-6 py-2 shadow-lg">
          <span className="text-lg font-bold tracking-tight text-black">Drift.</span>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center justify-center w-10 h-10 text-black transition-all duration-300"
            aria-label="Toggle menu"
          >
            <div className="relative w-5 h-5">
              <span
                className={`absolute left-0 right-0 m-auto h-0.5 bg-black transition-all duration-300 ${
                  menuOpen ? 'rotate-45 -translate-y-0' : '-translate-y-[-5px]'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.77, 0, 0.175, 1)' }}
              />
              <span
                className={`absolute left-0 right-0 m-auto h-0.5 bg-black transition-all duration-300 ${
                  menuOpen ? '-rotate-45 translate-y-0' : 'translate-y-[5px]'
                }`}
                style={{ transitionTimingFunction: 'cubic-bezier(0.77, 0, 0.175, 1)' }}
              />
            </div>
          </button>
        </div>

        <div
          className={`absolute top-full mt-2 bg-white rounded-2xl shadow-xl transition-all duration-300 ease-out ${
            menuOpen
              ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 scale-95 -translate-y-4 pointer-events-none'
          }`}
        >
          <div className="py-2 px-3">
            <a
              href="#features"
              className="block text-black text-sm font-medium py-2 px-3 rounded-xl hover:bg-black/10 transition-colors"
            >
              Features
            </a>
            <a
              href="#drift-ai"
              className="block text-black text-sm font-medium py-2 px-3 rounded-xl hover:bg-black/10 transition-colors"
            >
              Drift AI
            </a>
            <a
              href="#faq"
              className="block text-black text-sm font-medium py-2 px-3 rounded-xl hover:bg-black/10 transition-colors"
            >
              FAQ
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}