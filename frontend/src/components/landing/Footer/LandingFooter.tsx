import { type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { smoothScrollTo } from '../shared/smoothScroll'

const MENU_LINKS = [
  { label: 'Beranda', id: 'hero' },
  { label: 'Konser', id: 'events' },
  { label: 'Keunggulan', id: 'features' },
  { label: 'Cara Pesan', id: 'how-it-works' },
]

export default function LandingFooter() {
  const handleScroll = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    smoothScrollTo(id, 88)
  }

  return (
    <footer className="relative bg-gradient-to-b from-[#F5F0FF] to-[#EDE4FF] border-t border-purple-100 overflow-hidden">
      <div className="absolute -top-20 right-10 w-72 h-72 rounded-full bg-purple-300/20 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-6 space-y-4 max-w-md">
            <a
              href="#hero"
              onClick={(e) => handleScroll(e, 'hero')}
              className="inline-flex items-center gap-2.5 group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#6D28D9] to-[#a78bfa] flex items-center justify-center text-white shadow-md shadow-purple-300/60 group-hover:rotate-6 transition-transform">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 4a2 2 0 00-2 2v3.5a1.5 1.5 0 010 3V16a2 2 0 002 2h16a2 2 0 002-2v-3.5a1.5 1.5 0 010-3V6a2 2 0 00-2-2H4zm8 3a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1V8a1 1 0 011-1z" />
                </svg>
              </div>
              <span className="text-xl font-black tracking-tight text-gray-900">Concertify</span>
            </a>
            <p className="text-sm text-gray-500 leading-relaxed">
              Platform pemesanan dan validasi tiket konser digital untuk penonton dan penyelenggara di Indonesia.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {['QRIS', 'E-Wallet', 'Transfer Bank'].map((m) => (
                <span
                  key={m}
                  className="text-[11px] font-bold text-[#7C3AED] bg-white border border-purple-100 px-3 py-1 rounded-full"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#7C3AED] mb-4">Navigasi</p>
            <ul className="space-y-2.5 text-sm font-semibold text-gray-600">
              {MENU_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleScroll(e, item.id)}
                    className="hover:text-[#7C3AED] hover:translate-x-1 inline-block transition-all"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#7C3AED] mb-4">Akun</p>
            <div className="flex flex-col items-start gap-3">
              <Link
                to="/login"
                className="text-sm font-semibold text-gray-600 hover:text-[#7C3AED] transition-colors"
              >
                Masuk
              </Link>
              <Link
                to="/register"
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] hover:from-[#6D28D9] hover:to-[#7C3AED] text-white text-sm font-bold shadow-md shadow-purple-300/60 transition-all hover:-translate-y-0.5"
              >
                Daftar Sekarang
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-purple-200/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Concertify. Seluruh hak cipta dilindungi.</p>
          <p>Tiket Konser Digital &amp; Validasi Gerbang</p>
        </div>
      </div>
    </footer>
  )
}