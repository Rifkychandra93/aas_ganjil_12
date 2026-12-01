import ScrollReveal from '../shared/ScrollReveal'

const highlights = [
  {
    tag: 'Tiket Digital',
    title: 'Kuota Kategori Transparan',
    description:
      'Sisa tiket untuk setiap kelas seperti Festival, Tribune, atau VIP diperbarui otomatis setiap transaksi selesai.',
    icon: 'M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z',
  },
  {
    tag: 'Pembayaran',
    title: 'Mendukung Pembayaran Lokal',
    description:
      'Selesaikan pesanan menggunakan QRIS, e-wallet, atau transfer bank dengan konfirmasi status pembayaran otomatis.',
    icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z',
  },
  {
    tag: 'Keamanan Gerbang',
    title: 'Anti Tiket Duplikat',
    description:
      'Sekali barcode dipindai oleh penjaga gerbang, tiket langsung ditandai terpakai sehingga tidak bisa disalahgunakan.',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  {
    tag: 'Akses Mudah',
    title: 'Tersimpan Rapi di Akun',
    description:
      'Tidak perlu mencetak kertas. Buka menu Tiket Saya kapan saja untuk menampilkan QR Code maupun Barcode.',
    icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-16 sm:py-24 bg-white border-y border-purple-100/60 overflow-hidden">
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-purple-200/30 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
        <ScrollReveal>
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7C3AED] bg-purple-100/70 px-3.5 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]"></span>
              Keunggulan Concertify
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mt-4 leading-tight">
              Dirancang dari Pemesanan hingga Gerbang Masuk
            </h2>
            <p className="text-sm sm:text-base text-gray-500 mt-3">
              Satu sistem terhubung antara penonton, penyelenggara acara, dan petugas verifikasi di lapangan.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5">
            <ScrollReveal direction="right" className="h-full">
              <div className="h-full bg-gradient-to-br from-[#6D28D9] via-[#7C3AED] to-[#a78bfa] text-white rounded-[2rem] p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden shadow-2xl shadow-purple-300/60">
                <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/10"></div>
                <div className="absolute -bottom-20 -left-12 w-60 h-60 rounded-full bg-white/10"></div>
                <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>

                <div className="relative space-y-3">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-widest bg-white/15 border border-white/25 px-3 py-1 rounded-full">
                    Digital Pass
                  </span>
                  <h3 className="text-2xl sm:text-[1.7rem] font-black tracking-tight leading-snug">
                    Satu Kode Unik untuk Masuk Venue Tanpa Antre Panjang
                  </h3>
                  <p className="text-sm text-purple-100 leading-relaxed">
                    Begitu pembayaran terkonfirmasi, sistem langsung menerbitkan kode tiket beserta QR dan Barcode siap pindai.
                  </p>
                </div>

                <div className="relative mt-9 bg-white text-gray-900 rounded-3xl p-5 shadow-2xl shadow-purple-900/20 hover:-rotate-1 hover:-translate-y-1 transition-transform duration-500">
                  <div className="absolute -left-3 top-[52%] w-6 h-6 rounded-full bg-[#7C3AED]"></div>
                  <div className="absolute -right-3 top-[52%] w-6 h-6 rounded-full bg-[#7C3AED]"></div>

                  <div className="flex items-center justify-between pb-4 border-b-2 border-dashed border-purple-100">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                        Concert Pass
                      </span>
                      <span className="text-sm font-black text-gray-900">VIP Festival — Gate A</span>
                    </div>
                    <span className="text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-200 px-2.5 py-1 rounded-full">
                      TERVERIFIKASI
                    </span>
                  </div>

                  <div className="pt-4 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase block">
                        Kode Tiket
                      </span>
                      <span className="font-mono text-sm font-black text-[#7C3AED] mt-0.5 block">
                        TIX-8942-LIVE
                      </span>
                    </div>
                    <div className="flex items-end gap-0.5 h-10 px-2.5 py-1.5 bg-purple-50 rounded-lg border border-purple-100">
                      <span className="w-0.5 h-full bg-[#6D28D9]"></span>
                      <span className="w-1 h-5 bg-[#6D28D9]"></span>
                      <span className="w-0.5 h-full bg-[#6D28D9]"></span>
                      <span className="w-0.5 h-4 bg-[#6D28D9]"></span>
                      <span className="w-1 h-full bg-[#6D28D9]"></span>
                      <span className="w-0.5 h-6 bg-[#6D28D9]"></span>
                      <span className="w-1 h-full bg-[#6D28D9]"></span>
                      <span className="w-0.5 h-5 bg-[#6D28D9]"></span>
                      <span className="w-0.5 h-full bg-[#6D28D9]"></span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {highlights.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 90} className="h-full">
                <div className="group h-full bg-[#F8F9FD] rounded-[1.75rem] p-6 border border-purple-100/70 hover:border-purple-200 hover:bg-white hover:shadow-xl hover:shadow-purple-100/70 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#a78bfa] text-white flex items-center justify-center shadow-lg shadow-purple-200 group-hover:rotate-6 transition-transform duration-300">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={item.icon} />
                        </svg>
                      </span>
                      <span className="text-[11px] font-bold text-[#7C3AED] bg-purple-100/70 px-3 py-1 rounded-full">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-gray-900 mt-5">{item.title}</h3>
                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="mt-5 h-1 w-10 group-hover:w-20 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#c084fc] transition-all duration-500"></div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}