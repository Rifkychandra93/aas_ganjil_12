import { useEffect, useState, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { smoothScrollTo } from '../shared/smoothScroll'

const NAV_LINKS = [
  { label: 'Beranda', id: 'hero' },
  { label: 'Konser', id: 'events' },
  { label: 'Keunggulan', id: 'features' },
  { label: 'Cara Pesan', id: 'how-it-works' },
]

export default function LandingNavbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setIsScrolled(y > 48)

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setProgress(maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0)

      let current = 'hero'
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= 160) {
          current = item.id
        }
      }
      setActiveSection(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setMobileOpen(false)
    setActiveSection(id)
    smoothScrollTo(id, isScrolled ? 88 : 96)
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex flex-col items-center pointer-events-none">
      <div
        className="absolute top-0 left-0 h-[3px] bg-gradient-to-r from-[#7C3AED] via-[#a78bfa] to-[#c084fc] transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      ></div>

      <div
        className={`pointer-events-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isScrolled
            ? 'mt-4 w-[calc(100%-1.5rem)] max-w-4xl rounded-full bg-white/85 text-gray-900 backdrop-blur-xl border border-purple-100 shadow-xl shadow-purple-200/60 px-3 sm:px-4 py-2'
            : 'mt-0 w-full max-w-full rounded-none bg-white/70 text-gray-900 backdrop-blur-md border-b border-purple-100/60 px-6 sm:px-10 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, 'hero')}
            className="flex items-center gap-2.5 group shrink-0 pl-1"
          >
            <div
              className={`bg-gradient-to-tr from-[#6D28D9] to-[#a78bfa] flex items-center justify-center text-white shadow-md shadow-purple-300/60 transition-all duration-500 group-hover:rotate-6 ${
                isScrolled ? 'w-8 h-8 rounded-full' : 'w-9 h-9 rounded-xl'
              }`}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 4a2 2 0 00-2 2v3.5a1.5 1.5 0 010 3V16a2 2 0 002 2h16a2 2 0 002-2v-3.5a1.5 1.5 0 010-3V6a2 2 0 00-2-2H4zm8 3a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1V8a1 1 0 011-1z" />
              </svg>
            </div>
            <span
              className={`font-black tracking-tight text-gray-900 group-hover:text-[#7C3AED] transition-all duration-300 ${
                isScrolled ? 'text-base' : 'text-lg'
              }`}
            >
              Concertify
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1 bg-purple-50/80 rounded-full p-1 border border-purple-100/70">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-300/60'
                      : 'text-gray-600 hover:text-[#7C3AED] hover:bg-white'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            <Link
              to="/login"
              className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold text-gray-700 hover:text-[#7C3AED] hover:bg-purple-50 transition-all"
            >
              Masuk
            </Link>
            <Link
              to="/register"
              className="px-5 py-1.5 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] hover:from-[#6D28D9] hover:to-[#7C3AED] shadow-md shadow-purple-300/60 hover:-translate-y-0.5 transition-all"
            >
              Daftar
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-[#7C3AED] bg-purple-50 hover:bg-purple-100 transition-colors cursor-pointer"
            aria-label="Buka navigasi"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mt-2.5 w-[calc(100%-1.5rem)] max-w-md rounded-3xl p-4 space-y-1.5 bg-white/95 text-gray-800 border border-purple-100 backdrop-blur-xl shadow-2xl shadow-purple-200/60">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`block px-4 py-2.5 rounded-2xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-200'
                    : 'text-gray-700 hover:bg-purple-50 hover:text-[#7C3AED]'
                }`}
              >
                {item.label}
              </a>
            )
          })}
          <div className="pt-2.5 mt-2 border-t border-purple-100 flex gap-2">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 rounded-xl text-sm font-bold bg-purple-50 text-[#7C3AED] hover:bg-purple-100 transition-colors"
            >
              Masuk
            </Link>
            <Link
              to="/register"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] hover:from-[#6D28D9] hover:to-[#7C3AED] transition-colors"
            >
              Daftar
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}