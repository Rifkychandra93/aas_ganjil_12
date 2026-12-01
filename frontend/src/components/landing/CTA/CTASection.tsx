import { Link } from 'react-router-dom'
import ScrollReveal from '../shared/ScrollReveal'

export default function CTASection() {
  return (
    <section className="py-16 sm:py-24 bg-white border-t border-purple-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <ScrollReveal direction="scale">
          <div className="relative rounded-[2.25rem] bg-gradient-to-br from-[#6D28D9] via-[#7C3AED] to-[#a78bfa] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl shadow-purple-300/60">
            <div className="absolute -top-20 -left-16 w-64 h-64 rounded-full bg-white/10"></div>
            <div className="absolute -bottom-24 left-1/3 w-72 h-72 rounded-full bg-white/10"></div>
            <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]"></div>

            <div className="relative lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-5 text-white">
              <span className="self-start text-xs font-bold uppercase tracking-widest bg-white/15 border border-white/25 px-3.5 py-1.5 rounded-full">
                Mulai Sekarang
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                Sudah Punya Rencana Nonton Konser Akhir Pekan Ini?
              </h2>
              <p className="text-sm sm:text-base text-purple-100 max-w-xl leading-relaxed">
                Buat akun Concertify dalam satu menit atau langsung masuk untuk melihat jadwal konser dan ketersediaan tiket terbaru.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/register"
                  className="px-7 py-3.5 rounded-full bg-white hover:bg-purple-50 text-[#6D28D9] font-extrabold text-sm shadow-xl shadow-purple-900/20 transition-all hover:-translate-y-0.5"
                >
                  Daftar Akun Baru
                </Link>
                <Link
                  to="/login"
                  className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/40 font-bold text-sm transition-all"
                >
                  Masuk Sekarang
                </Link>
              </div>
            </div>

            <div className="relative lg:col-span-5 p-6 sm:p-8 lg:p-10 flex items-center">
              <div className="relative w-full min-h-[300px] sm:min-h-[280px] rounded-[1.75rem] overflow-hidden ring-4 ring-white/40 shadow-2xl shadow-purple-900/25 rotate-0 lg:rotate-2 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1506157786151-b8491531f063?w=900&auto=format&fit=crop&q=80"
                  alt="Penonton Konser"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#6D28D9]/70 via-[#7C3AED]/15 to-transparent"></div>

                <div className="absolute top-4 left-4">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-widest bg-white text-[#7C3AED] px-3 py-1 rounded-full shadow-md">
                    Akses Penuh
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl">
                  <p className="text-base font-black tracking-tight text-gray-900">
                    Tiket Saya Selalu Siap Dibuka
                  </p>
                  <p className="text-xs text-gray-500 leading-relaxed mt-1">
                    Riwayat pesanan, status pembayaran, dan barcode masuk tersedia langsung di dashboard akunmu.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}