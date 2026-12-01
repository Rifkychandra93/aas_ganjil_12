import ScrollReveal from '../shared/ScrollReveal'

const steps = [
  {
    step: 'Tahap 1',
    title: 'Pilih Konser & Kelas Tiket',
    description:
      'Masuk ke akun Concertify, cari konser yang ingin ditonton, lalu tentukan kategori tiket serta jumlahnya.',
    icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
  },
  {
    step: 'Tahap 2',
    title: 'Checkout & Terima E-Ticket',
    description:
      'Selesaikan pembayaran sesuai metode pilihan. Tiket digital beserta QR Code dan Barcode langsung aktif di halaman Tiket Saya.',
    icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z',
  },
  {
    step: 'Tahap 3',
    title: 'Pindai di Pintu Masuk',
    description:
      'Setibanya di venue, tunjukkan e-ticket kepada penjaga untuk divalidasi dalam hitungan detik.',
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  },
]

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-16 sm:py-24 bg-[#F8F9FD] overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-purple-200/30 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-14">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7C3AED] bg-purple-100/70 px-3.5 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]"></span>
                Alur Pemesanan
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mt-4">
                Dari Layar Ponsel ke Depan Panggung
              </h2>
            </div>
            <p className="text-sm text-gray-500 max-w-md">
              Tiga langkah praktis yang memastikan kamu mendapatkan tiket resmi tanpa repot mencetak fisik.
            </p>
          </div>
        </ScrollReveal>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="hidden md:block absolute top-[3.6rem] left-[17%] right-[17%] border-t-2 border-dashed border-purple-300"></div>

          {steps.map((item, idx) => (
            <ScrollReveal key={item.step} delay={idx * 120} className="h-full">
              <div className="group relative bg-white rounded-[1.75rem] p-7 border border-purple-100/70 shadow-sm shadow-purple-100/50 hover:shadow-2xl hover:shadow-purple-200/70 hover:border-purple-200 hover:-translate-y-1.5 transition-all duration-300 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#a78bfa] text-white flex items-center justify-center shadow-lg shadow-purple-300/60 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={item.icon} />
                      </svg>
                    </span>
                    <span className="text-4xl font-black text-purple-100 group-hover:text-purple-200 transition-colors">
                      0{idx + 1}
                    </span>
                  </div>
                  <span className="inline-block mt-6 text-[11px] font-bold uppercase tracking-wider text-[#7C3AED] bg-purple-50 px-3 py-1 rounded-full">
                    {item.step}
                  </span>
                  <h3 className="text-xl font-extrabold text-gray-900 mt-3">{item.title}</h3>
                  <p className="text-sm text-gray-500 mt-2.5 leading-relaxed">{item.description}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-dashed border-purple-200 flex items-center justify-between text-xs font-semibold text-gray-400">
                  <span>Concertify Flow</span>
                  <span className="w-2 h-2 rounded-full bg-[#7C3AED]"></span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}