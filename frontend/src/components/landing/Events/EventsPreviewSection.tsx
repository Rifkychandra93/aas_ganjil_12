import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../../utils/api'
import ScrollReveal from '../shared/ScrollReveal'

interface BackendCategory {
  price: number
}

interface BackendEvent {
  id: string
  title: string
  location: string
  eventDate?: string
  date?: string
  poster?: string | null
  imageUrl?: string | null
  status?: string
  artist?: {
    id: string
    name: string
    photo?: string | null
    description?: string | null
  }
  ticketTypes?: BackendCategory[]
  ticketCategories?: BackendCategory[]
}

interface DisplayEvent {
  id: string
  title: string
  location: string
  artistName: string
  day: string
  month: string
  formattedDate: string
  minPrice: number
  imageUrl: string
  status: string
}

interface DisplayArtist {
  id: string
  name: string
  genre: string
  photo: string
}

const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=900&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=900&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=900&auto=format&fit=crop&q=80',
]

const FALLBACK_EVENTS: DisplayEvent[] = [
  {
    id: 'preview-1',
    title: 'Neon Soundscape Festival',
    location: 'Jakarta',
    artistName: 'Lineup Nusantara',
    day: '20',
    month: 'DES',
    formattedDate: '20 Desember 2026 • 19:00 WIB',
    minPrice: 350000,
    imageUrl: FALLBACK_IMAGES[0],
    status: 'OPEN',
  },
  {
    id: 'preview-2',
    title: 'Midnight Echo Live Tour',
    location: 'Bandung',
    artistName: 'Headliner Spesial',
    day: '15',
    month: 'JAN',
    formattedDate: '15 Januari 2027 • 19:30 WIB',
    minPrice: 275000,
    imageUrl: FALLBACK_IMAGES[1],
    status: 'OPEN',
  },
  {
    id: 'preview-3',
    title: 'Senja Akustik Arena',
    location: 'Surabaya',
    artistName: 'Guest Star Pilihan',
    day: '10',
    month: 'FEB',
    formattedDate: '10 Februari 2027 • 18:30 WIB',
    minPrice: 220000,
    imageUrl: FALLBACK_IMAGES[2],
    status: 'OPEN',
  },
]

const resolveImage = (url?: string | null) => {
  if (!url) return ''
  if (url.startsWith('http') || url.startsWith('/uploads')) return url
  return ''
}

export default function EventsPreviewSection() {
  const [events, setEvents] = useState<DisplayEvent[]>(FALLBACK_EVENTS)
  const [artists, setArtists] = useState<DisplayArtist[]>([])
  const [activeLocation, setActiveLocation] = useState('Semua')

  useEffect(() => {
    const fetchAll = async () => {
      const [evRes, artRes] = await Promise.allSettled([
        api.get('/events'),
        api.get('/artists'),
      ])

      if (evRes.status === 'fulfilled') {
        const raw = Array.isArray(evRes.value.data)
          ? evRes.value.data
          : evRes.value.data?.data
        if (Array.isArray(raw) && raw.length > 0) {
          const mapped: DisplayEvent[] = raw.map((evt: BackendEvent, idx: number) => {
            const cats = evt.ticketCategories || evt.ticketTypes || []
            const prices = cats
              .map((c) => Number(c.price))
              .filter((p) => !isNaN(p) && p > 0)
            const rawDate = evt.eventDate || evt.date || ''
            const d = new Date(rawDate)
            const validDate = !isNaN(d.getTime())

            return {
              id: evt.id,
              title: evt.title,
              location: evt.location || 'Indonesia',
              artistName: evt.artist?.name || 'Live Performance',
              day: validDate ? String(d.getDate()) : '--',
              month: validDate
                ? d.toLocaleDateString('id-ID', { month: 'short' }).toUpperCase()
                : 'TBA',
              formattedDate: validDate
                ? `${d.toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })} • ${d.toLocaleTimeString('id-ID', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })} WIB`
                : 'Segera Hadir',
              minPrice: prices.length > 0 ? Math.min(...prices) : 0,
              imageUrl:
                resolveImage(evt.imageUrl || evt.poster) ||
                FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length],
              status: evt.status || 'OPEN',
            }
          })
          setEvents(mapped)
        }
      }

      if (artRes.status === 'fulfilled') {
        const rawArt = Array.isArray(artRes.value.data)
          ? artRes.value.data
          : artRes.value.data?.data
        if (Array.isArray(rawArt) && rawArt.length > 0) {
          setArtists(
            rawArt.slice(0, 8).map((a: { id: string; name: string; description?: string; photo?: string }) => ({
              id: a.id,
              name: a.name,
              genre: a.description || 'Musisi',
              photo: resolveImage(a.photo),
            }))
          )
        }
      }
    }

    fetchAll()
  }, [])

  const locations = ['Semua', ...Array.from(new Set(events.map((e) => e.location)))]
  const visibleEvents = (
    activeLocation === 'Semua'
      ? events
      : events.filter((e) => e.location === activeLocation)
  ).slice(0, 6)

  return (
    <section id="events" className="relative py-16 sm:py-24 bg-[#F8F9FD] overflow-hidden">
      <div className="absolute top-10 right-0 w-80 h-80 rounded-full bg-purple-200/30 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7C3AED] bg-purple-100/70 px-3.5 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]"></span>
                Jadwal Konser
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mt-3">
                Konser Mendatang
              </h2>
              <p className="text-sm text-gray-500 mt-2 max-w-md">
                Pilih lokasi acara dan amankan kategori tiket sebelum kuota habis.
              </p>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {locations.map((loc) => {
                const isSelected = activeLocation === loc
                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setActiveLocation(loc)}
                    className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6] text-white shadow-md shadow-purple-300/60'
                        : 'bg-white text-gray-600 border border-purple-100 hover:border-purple-300 hover:text-[#7C3AED]'
                    }`}
                  >
                    {loc}
                  </button>
                )
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleEvents.map((ev, idx) => (
            <ScrollReveal key={ev.id} delay={idx * 90} className="h-full">
              <div className="group bg-white rounded-[1.75rem] border border-purple-100/70 shadow-sm shadow-purple-100/50 hover:shadow-2xl hover:shadow-purple-200/70 hover:border-purple-200 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col h-full">
                <div className="relative h-56 bg-purple-100 overflow-hidden">
                  <img
                    src={ev.imageUrl}
                    alt={ev.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#7C3AED]/30 via-transparent to-transparent"></div>

                  <div className="absolute top-4 left-4 bg-white rounded-2xl px-3.5 py-2 text-center shadow-lg shadow-purple-900/10 min-w-[54px]">
                    <span className="block text-lg font-black text-gray-900 leading-none">
                      {ev.day}
                    </span>
                    <span className="block text-[10px] font-bold text-[#7C3AED] tracking-wider mt-1">
                      {ev.month}
                    </span>
                  </div>

                  <span
                    className={`absolute top-4 right-4 inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-full bg-white shadow-md ${
                      ev.status === 'OPEN' ? 'text-emerald-600' : 'text-gray-600'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        ev.status === 'OPEN' ? 'bg-emerald-500' : 'bg-gray-400'
                      }`}
                    ></span>
                    {ev.status === 'OPEN' ? 'Tersedia' : ev.status}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-bold text-[#7C3AED]">{ev.artistName}</p>
                      <h3 className="text-xl font-black tracking-tight text-gray-900 line-clamp-1 mt-1 group-hover:text-[#7C3AED] transition-colors">
                        {ev.title}
                      </h3>
                    </div>

                    <div className="space-y-2 text-xs text-gray-500">
                      <p className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
                          <svg className="w-4 h-4 text-[#7C3AED]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </span>
                        <span className="font-medium text-gray-700">{ev.formattedDate}</span>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
                          <svg className="w-4 h-4 text-[#7C3AED]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </span>
                        <span className="font-medium text-gray-700 line-clamp-1">{ev.location}</span>
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-dashed border-purple-200 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] text-gray-400 block">Harga mulai</span>
                      <span className="text-lg font-black text-gray-900">
                        {ev.minPrice > 0
                          ? `Rp${ev.minPrice.toLocaleString('id-ID')}`
                          : 'Segera Hadir'}
                      </span>
                    </div>
                    <Link
                      to="/login"
                      className="px-5 py-2.5 rounded-xl bg-purple-50 hover:bg-gradient-to-r hover:from-[#7C3AED] hover:to-[#8B5CF6] text-[#7C3AED] hover:text-white font-bold text-xs transition-all hover:shadow-md hover:shadow-purple-300/60"
                    >
                      Beli Tiket
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {artists.length > 0 && (
          <ScrollReveal delay={120}>
            <div className="mt-16 bg-white rounded-[2rem] p-6 sm:p-9 border border-purple-100/70 shadow-sm shadow-purple-100/60">
              <div className="flex items-center justify-between gap-4 mb-7">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#7C3AED]">
                    Penampil Pilihan
                  </span>
                  <h3 className="text-2xl font-black text-gray-900 mt-1">Artis di Concertify</h3>
                </div>
                <Link
                  to="/login"
                  className="text-xs font-bold text-[#7C3AED] hover:text-[#6D28D9] bg-purple-50 hover:bg-purple-100 px-4 py-2 rounded-full transition-colors"
                >
                  Lihat semua &rarr;
                </Link>
              </div>
              <div className="flex gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {artists.map((artist) => (
                  <Link
                    key={artist.id}
                    to="/login"
                    className="shrink-0 w-24 sm:w-28 flex flex-col items-center text-center group"
                  >
                    <div className="p-[3px] rounded-full bg-gradient-to-tr from-[#7C3AED] via-[#a78bfa] to-[#f0abfc] group-hover:scale-105 transition-transform duration-300">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-purple-50 border-[3px] border-white flex items-center justify-center">
                        {artist.photo ? (
                          <img
                            src={artist.photo}
                            alt={artist.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-xl font-black text-[#7C3AED]">
                            {artist.name[0]?.toUpperCase()}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-xs font-bold text-gray-900 mt-3 line-clamp-1 group-hover:text-[#7C3AED] transition-colors">
                      {artist.name}
                    </p>
                    <p className="text-[11px] text-gray-400 line-clamp-1">{artist.genre}</p>
                  </Link>
                ))}
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  )
}