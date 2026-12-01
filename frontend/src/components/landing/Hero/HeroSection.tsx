import { useEffect, useState, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import api from '../../../utils/api'
import ScrollReveal from '../shared/ScrollReveal'
import { smoothScrollTo } from '../shared/smoothScroll'

interface SpotlightEvent {
  id: string
  title: string
  location: string
  eventDate: string
  artistName: string
  minPrice: number
}

const DEFAULT_SPOTLIGHT: SpotlightEvent = {
  id: 'featured',
  title: 'Malam Musik Terbesar',
  location: 'Stadion Utama GBK, Jakarta',
  eventDate: '2026-12-20T19:00:00.000Z',
  artistName: 'Lineup Spesial 2026',
  minPrice: 350000,
}

const TRUST_ITEMS = [
  {
    label: 'Tiket Resmi Terverifikasi',
    detail: 'Langsung dari penyelenggara',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  {
    label: 'QR & Barcode Unik',
    detail: 'Aman dari pemalsuan',
    icon: 'M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z',
  },
  {
    label: 'Pembayaran Instan',
    detail: 'QRIS, E-Wallet & Transfer',
    icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z',
  },
  {
    label: 'Check-In Cepat',
    detail: 'Pindai langsung di gerbang',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
]

export default function HeroSection() {
  const [spotlight, setSpotlight] = useState<SpotlightEvent>(DEFAULT_SPOTLIGHT)

  useEffect(() => {
    const fetchSpotlight = async () => {
      try {
        const res = await api.get('/events')
        const raw = Array.isArray(res.data) ? res.data : res.data?.data
        if (Array.isArray(raw) && raw.length > 0) {
          const evt = raw[0]
          const cats = evt.ticketTypes || evt.ticketCategories || []
          const prices = cats
            .map((c: { price: number }) => Number(c.price))
            .filter((p: number) => !isNaN(p) && p > 0)
          setSpotlight({
            id: evt.id,
            title: evt.title || DEFAULT_SPOTLIGHT.title,
            location: evt.location || DEFAULT_SPOTLIGHT.location,
            eventDate: evt.eventDate || evt.date || DEFAULT_SPOTLIGHT.eventDate,
            artistName: evt.artist?.name || 'Live Concert',
            minPrice: prices.length > 0 ? Math.min(...prices) : 0,
          })
        }
      } catch {
        setSpotlight(DEFAULT_SPOTLIGHT)
      }
    }
    fetchSpotlight()
  }, [])

  const handleExplore = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    smoothScrollTo('events', 88)
  }

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) return 'Segera Hadir'
    return d.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <section
      id="hero"
      className="relative pt-28 sm:pt-32 pb-12 overflow-hidden bg-gradient-to-b from-white via-[#F5F0FF] to-[#F8F9FD]"
    >
      <style>{`
        @keyframes concertifyFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes concertifyFloatSlow {
          0%, 100% { transform: translateY(0px) rotate(-5deg); }
          50% { transform: translateY(-8px) rotate(-3deg); }
        }
      `}</style>

      <div className="absolute -top-32 -left-24 w-[26rem] h-[26rem] rounded-full bg-purple-300/30 blur-3xl"></div>
      <div className="absolute top-40 -right-24 w-[24rem] h-[24rem] rounded-full bg-fuchsia-200/40 blur-3xl"></div>
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(#c4b5fd_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,#000,transparent_75%)]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-6 space-y-7">
            <ScrollReveal delay={0}>
              <span className="inline-flex items-center gap-2 bg-white border border-purple-100 text-[#7C3AED] font-bold text-xs tracking-wider px-4 py-2 rounded-full shadow-sm shadow-purple-100">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inline-flex w-full h-full rounded-full bg-[#a78bfa] opacity-75 animate-ping"></span>
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-[#7C3AED]"></span>
                </span>
                Tiket Konser Resmi Indonesia
              </span>
            </ScrollReveal>

            <ScrollReveal delay={90}>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-black leading-[1.05] tracking-tight text-gray-900">
                Amankan Kursimu,
                <br />
                <span className="bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#c084fc] bg-clip-text text-transparent">
                  Nikmati Panggungnya.
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={180}>
              <p className="text-gray-500 text-sm sm:text-base max-w-lg leading-relaxed">
                Dari festival musik stadion sampai intimate showcase. Pilih kategori, bayar dalam
                hitungan detik, dan masuk ke venue cukup dengan pindai e-ticket.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={260}>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#events"
                  onClick={handleExplore}
                  className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] hover:from-[#6D28D9] hover:to-[#7C3AED] text-white px-7 py-3.5 rounded-full text-sm font-bold transition-all shadow-lg shadow-purple-300/70 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Lihat Konser Tersedia</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 9l-7 7-7-7" />
                  </svg>
                </a>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 bg-white hover:bg-purple-50 border border-purple-100 hover:border-purple-200 text-[#7C3AED] px-6 py-3.5 rounded-full text-sm font-bold transition-all shadow-sm"
                >
                  <span>Masuk Akun</span>
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={340}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs font-semibold text-gray-500">
                {['E-ticket instan', 'Tanpa cetak kertas', 'Validasi di gerbang'].map((t) => (
                  <span key={t} className="inline-flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-[#7C3AED]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {t}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6">
            <ScrollReveal direction="left" delay={150}>
              <div className="relative h-[490px] sm:h-[540px]">
                <div className="absolute top-0 right-0 w-[84%] h-[66%] sm:h-[72%] rounded-[2.25rem] overflow-hidden shadow-2xl shadow-purple-300/60 ring-4 ring-white">
                  <img
                    src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&auto=format&fit=crop&q=80"
                    alt="Suasana Konser Concertify"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#7C3AED]/35 via-transparent to-[#c084fc]/10"></div>
                </div>

                <div
                  className="hidden sm:block absolute left-0 top-[46%] w-[38%] h-[30%] rounded-3xl overflow-hidden border-4 border-white shadow-xl shadow-purple-200"
                  style={{ animation: 'concertifyFloatSlow 7s ease-in-out infinite' }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=700&auto=format&fit=crop&q=80"
                    alt="Penampilan Panggung"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#7C3AED]/25 to-transparent"></div>
                </div>

                <div
                  className="absolute top-8 left-0 sm:-left-2 bg-white rounded-2xl px-4 py-3 shadow-xl shadow-purple-200/80 border border-purple-100 flex items-center gap-3"
                  style={{ animation: 'concertifyFloat 6s ease-in-out infinite' }}
                >
                  <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-black text-gray-900">Tiket Terverifikasi</p>
                    <p className="text-[11px] text-gray-400">Siap dipindai di gerbang</p>
                  </div>
                </div>

                <div className="absolute bottom-0 right-0 sm:-right-3 w-[92%] sm:w-[68%] bg-white/95 backdrop-blur-xl border border-purple-100 rounded-3xl p-5 shadow-2xl shadow-purple-300/50">
                  <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-dashed border-purple-200">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#7C3AED]">
                      Panggung Terdekat
                    </span>
                    <span className="text-[11px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      Dibuka
                    </span>
                  </div>

                  <div className="py-4 space-y-1.5">
                    <p className="text-xs font-semibold text-[#7C3AED]">{spotlight.artistName}</p>
                    <h2 className="text-xl font-black tracking-tight leading-snug text-gray-900 line-clamp-2">
                      {spotlight.title}
                    </h2>
                    <div className="pt-1.5 space-y-1.5 text-xs text-gray-500">
                      <p className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-[#7C3AED] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="font-medium text-gray-700">{formatDate(spotlight.eventDate)}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-[#7C3AED] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="font-medium text-gray-700 line-clamp-1">{spotlight.location}</span>
                      </p>
                    </div>
                  </div>

                  <div className="pt-3.5 border-t border-purple-100 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[11px] text-gray-400 block">Mulai dari</span>
                      <span className="text-lg font-black text-gray-900">
                        {spotlight.minPrice > 0
                          ? `Rp${spotlight.minPrice.toLocaleString('id-ID')}`
                          : 'Segera Hadir'}
                      </span>
                    </div>
                    <Link
                      to="/login"
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] hover:from-[#6D28D9] hover:to-[#7C3AED] text-white font-extrabold text-xs transition-all shadow-md shadow-purple-200 shrink-0"
                    >
                      Pesan Tiket
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <ScrollReveal delay={150}>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {TRUST_ITEMS.map((item) => (
              <div
                key={item.label}
                className="bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3.5 border border-purple-100/70 shadow-sm shadow-purple-100/60 hover:shadow-lg hover:shadow-purple-100 hover:-translate-y-0.5 transition-all flex items-center gap-3"
              >
                <span className="w-10 h-10 rounded-xl bg-purple-50 text-[#7C3AED] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-gray-900 truncate">{item.label}</p>
                  <p className="text-[11px] text-gray-400 truncate">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}