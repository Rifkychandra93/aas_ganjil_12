import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../utils/api'

interface GuardStats {
  totalTicketsScanned: number
  totalOrdersScanned: number
  todayScanned: number
  totalEventsScanned: number
  totalTicketTypes: number
}

interface TicketTypeStat {
  name: string
  count: number
  percentage: number
}

interface EventStat {
  eventId: string
  title: string
  location: string
  eventDate: string
  totalScanned: number
  ticketTypes: Array<{ name: string; count: number }>
}

interface RecentScan {
  ticketCode: string
  customerName: string
  eventTitle: string
  categoryName: string
  quantity: number
  scannedAt: string
}

export default function DashboardContent() {
  const [stats, setStats] = useState<GuardStats>({
    totalTicketsScanned: 0,
    totalOrdersScanned: 0,
    todayScanned: 0,
    totalEventsScanned: 0,
    totalTicketTypes: 0,
  })
  const [ticketTypeStats, setTicketTypeStats] = useState<TicketTypeStat[]>([])
  const [eventStats, setEventStats] = useState<EventStat[]>([])
  const [recentScans, setRecentScans] = useState<RecentScan[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/guard/dashboard')
        const data = res.data?.data
        if (data) {
          if (data.stats) setStats(data.stats)
          if (data.ticketTypeStats) setTicketTypeStats(data.ticketTypeStats)
          if (data.eventStats) setEventStats(data.eventStats)
          if (data.recentScans) setRecentScans(data.recentScans)
        }
      } catch (error) {
        console.error('Gagal mengambil data dashboard penjaga', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchDashboard()
  }, [])

  const categoryColors = ['#7C3AED', '#9333EA', '#C084FC', '#A855F7', '#DDD6FE']
  const donutRadius = 52
  const donutCircumference = 2 * Math.PI * donutRadius
  let accumulatedPercent = 0

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) return '-'
    return d.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  const formatDateTime = (dateStr: string) => {
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) return '-'
    return d.toLocaleString('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Statistik validasi tiket berdasarkan jenis tiket dan event yang telah Anda scan
          </p>
        </div>
        <Link
          to="/penjaga/scanner"
          className="inline-flex items-center justify-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-purple-200 transition-all cursor-pointer self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
          </svg>
          <span>Mulai Scan Barcode</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Tiket Di-scan</span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-[#7C3AED] flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
              </svg>
            </div>
          </div>
          <h3 className="text-3xl font-black text-gray-900 mt-2">
            {isLoading ? '...' : stats.totalTicketsScanned.toLocaleString('id-ID')}
          </h3>
          <p className="text-xs text-emerald-600 font-semibold mt-1">
            {stats.totalOrdersScanned} transaksi tiket tervalidasi
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Scan Hari Ini</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h3 className="text-3xl font-black text-gray-900 mt-2">
            {isLoading ? '...' : stats.todayScanned.toLocaleString('id-ID')}
          </h3>
          <p className="text-xs text-gray-400 mt-1">Tiket berhasil divalidasi hari ini</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Cakupan Scan</span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-[#7C3AED] flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <h3 className="text-3xl font-black text-gray-900 mt-2">
            {isLoading ? '...' : `${stats.totalEventsScanned} Event`}
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Mencakup {stats.totalTicketTypes} jenis kategori tiket
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="font-bold text-gray-900 text-lg">Jenis Tiket Di-scan</h2>
            <p className="text-xs text-gray-400 mt-0.5">Distribusi kategori tiket yang sudah masuk</p>
          </div>

          {isLoading ? (
            <div className="py-16 text-center text-sm text-gray-400">Memuat statistik jenis tiket...</div>
          ) : ticketTypeStats.length === 0 ? (
            <div className="py-14 text-center">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-purple-50 text-[#7C3AED] flex items-center justify-center mb-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-gray-700">Belum ada tiket di-scan</p>
              <p className="text-xs text-gray-400 mt-1">Mulai scan barcode untuk melihat jenis tiket</p>
            </div>
          ) : (
            <div className="mt-5 space-y-5">
              <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
                <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
                  <circle cx="70" cy="70" r={donutRadius} fill="none" stroke="#F1F5F9" strokeWidth="16" />
                  {ticketTypeStats.map((cat, idx) => {
                    const color = categoryColors[idx % categoryColors.length]
                    const ratio = stats.totalTicketsScanned > 0 ? cat.count / stats.totalTicketsScanned : 0
                    const dashArray = `${ratio * donutCircumference} ${donutCircumference}`
                    const dashOffset = -(accumulatedPercent * donutCircumference)
                    accumulatedPercent += ratio

                    return (
                      <circle
                        key={cat.name}
                        cx="70"
                        cy="70"
                        r={donutRadius}
                        fill="none"
                        stroke={color}
                        strokeWidth="16"
                        strokeDasharray={dashArray}
                        strokeDashoffset={dashOffset}
                        strokeLinecap="round"
                      />
                    )
                  })}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-xl font-black text-gray-900">{stats.totalTicketsScanned}</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Tiket</span>
                </div>
              </div>

              <div className="space-y-3">
                {ticketTypeStats.map((cat, idx) => {
                  const color = categoryColors[idx % categoryColors.length]
                  return (
                    <div key={cat.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: color }}
                          ></span>
                          <span className="font-bold text-gray-800 truncate">{cat.name}</span>
                        </div>
                        <span className="font-bold text-gray-600 shrink-0">
                          {cat.count} tiket ({cat.percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${cat.percentage}%`, backgroundColor: color }}
                        ></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-bold text-gray-900 text-lg">Statistik Tiket per Event</h2>
              <p className="text-xs text-gray-400 mt-0.5">Daftar event dan rincian jenis tiket yang sudah Anda scan</p>
            </div>
            <span className="text-xs font-bold bg-purple-50 text-[#7C3AED] px-3 py-1.5 rounded-full">
              {eventStats.length} Event
            </span>
          </div>

          {isLoading ? (
            <div className="py-16 text-center text-sm text-gray-400">Memuat data event...</div>
          ) : eventStats.length === 0 ? (
            <div className="py-14 text-center border-2 border-dashed border-gray-100 rounded-2xl">
              <p className="text-sm font-semibold text-gray-700">Belum ada event tercatat</p>
              <p className="text-xs text-gray-400 mt-1">Tiket yang valid saat scan akan otomatis dikelompokkan per event</p>
            </div>
          ) : (
            <div className="space-y-4">
              {eventStats.map((ev) => (
                <div
                  key={ev.eventId}
                  className="p-4 rounded-2xl bg-[#F8F9FD] border border-gray-100 hover:border-purple-200 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-extrabold text-gray-900 text-sm sm:text-base truncate">
                        {ev.title}
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {ev.location} • {formatDate(ev.eventDate)}
                      </p>
                    </div>
                    <div className="shrink-0 inline-flex items-center gap-1.5 bg-white border border-purple-100 px-3.5 py-1.5 rounded-xl shadow-2xs self-start sm:self-auto">
                      <span className="text-sm font-black text-[#7C3AED]">{ev.totalScanned}</span>
                      <span className="text-xs font-semibold text-gray-500">Tiket</span>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-gray-200/70 flex flex-wrap gap-2">
                    {ev.ticketTypes.map((tt) => (
                      <span
                        key={tt.name}
                        className="inline-flex items-center gap-1.5 bg-white text-gray-700 border border-gray-200 px-2.5 py-1 rounded-lg text-xs font-semibold"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]"></span>
                        <span>{tt.name}:</span>
                        <strong className="text-[#7C3AED]">{tt.count}</strong>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-900 text-lg">Riwayat Scan Terbaru</h2>
            <p className="text-xs text-gray-400 mt-0.5">15 tiket terakhir yang berhasil Anda validasi</p>
          </div>
        </div>

        {isLoading ? (
          <div className="p-8 text-center text-sm text-gray-400">Memuat riwayat scan...</div>
        ) : recentScans.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-400">
            Belum ada riwayat scan tiket.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8F9FD] text-[11px] font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                  <th className="py-3.5 px-6">Kode Tiket</th>
                  <th className="py-3.5 px-6">Pembeli</th>
                  <th className="py-3.5 px-6">Event</th>
                  <th className="py-3.5 px-6">Jenis Tiket</th>
                  <th className="py-3.5 px-6">Jumlah</th>
                  <th className="py-3.5 px-6">Waktu Scan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {recentScans.map((scan) => (
                  <tr key={scan.ticketCode} className="hover:bg-purple-50/30 transition-colors">
                    <td className="py-3.5 px-6 font-mono font-bold text-gray-900 text-xs">
                      {scan.ticketCode}
                    </td>
                    <td className="py-3.5 px-6 font-semibold text-gray-800">
                      {scan.customerName}
                    </td>
                    <td className="py-3.5 px-6 text-gray-600">{scan.eventTitle}</td>
                    <td className="py-3.5 px-6">
                      <span className="inline-block bg-purple-100 text-[#7C3AED] font-bold text-xs px-2.5 py-1 rounded-full">
                        {scan.categoryName}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 font-bold text-gray-800">{scan.quantity}</td>
                    <td className="py-3.5 px-6 text-xs text-gray-500">
                      {formatDateTime(scan.scannedAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
