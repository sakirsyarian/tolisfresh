import WaitlistForm from '@/components/WaitlistForm'

function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="py-14 md:py-20">
      <div className="container">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">{title}</h2>
        <div className="text-slate-700 space-y-3 leading-relaxed">
          {children}
        </div>
      </div>
    </section>
  )
}

export default function Page() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-b from-emerald-50 to-white">
        <div className="container py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Otomasi 80% Chat WhatsApp, Tanpa Hire CS</h1>
              <p className="mt-4 text-lg text-slate-700">Hemat 4–6 jam/hari, respon &lt; 1 menit, tetap 100% dalam kendali kamu. Cocok untuk Fashion, Skincare, dan F&B.</p>
              <ul className="mt-6 space-y-2 text-slate-700">
                <li>• Fokus ke sales, biar bot bantu jawab pertanyaan berulang</li>
                <li>• Human-in-the-loop: chat penting tetap ke kamu/CS</li>
                <li>• Terjangkau: mulai &lt; Rp 500k/bulan</li>
              </ul>
              <div className="mt-8">
                <WaitlistForm />
              </div>
              <p className="mt-2 text-xs text-slate-500">Kami sedang menguji minat. Gabung waitlist untuk akses awal + harga early-bird.</p>
            </div>
            <div className="md:pl-8">
              <div className="rounded-2xl border border-slate-200 p-6 bg-white shadow-sm">
                <h3 className="font-semibold text-slate-800 mb-2">Apa yang kamu dapat:</h3>
                <ul className="space-y-2 text-slate-700 text-sm">
                  <li>• Template jawaban cepat untuk pertanyaan umum</li>
                  <li>• Auto-tag dan rekap chat harian</li>
                  <li>• Panel kontrol: aktif/mati, eskalasi ke CS</li>
                  <li>• Laporan ROI: waktu hemat & peluang closing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section title="Masalah yang sering terjadi">
        <ul className="list-disc pl-6">
          <li>Chat numpuk, balasnya telat. Pelanggan keburu pindah.</li>
          <li>CS kewalahan di jam sibuk, padahal pertanyaan banyak yang sama.</li>
          <li>Owner harus turun tangan tiap hari, makan waktu 4–6 jam.</li>
        </ul>
      </Section>

      <Section title="Solusi kami">
        <p>Bot WhatsApp yang paham konteks bisnismu, siap jawab pertanyaan berulang (katalog, harga, stok, ongkir, promo) dalam &lt;1 menit. Saat ada chat yang perlu manusia, sistem otomatis lempar ke kamu/CS.</p>
      </Section>

      <Section title="Fitur MVP">
        <ul className="list-disc pl-6">
          <li>Jawab pertanyaan umum 24/7</li>
          <li>Eskalasi ke CS dengan 1 klik</li>
          <li>Kontrol penuh: aktif/mati, batas topik</li>
          <li>Log dan rekap chat harian</li>
        </ul>
      </Section>

      <Section title="Kontrol & Monitoring">
        <ul className="list-disc pl-6">
          <li>Semua chat terekam, bisa direview kapan saja</li>
          <li>Setelan mudah: jam aktif, kata kunci, alur</li>
          <li>Mode aman: bot hanya jawab yang kamu izinkan</li>
        </ul>
      </Section>

      <Section title="ROI yang kamu rasakan">
        <ul className="list-disc pl-6">
          <li>Hemat 4–6 jam per hari</li>
          <li>Respon &lt; 1 menit, peluang closing naik</li>
          <li>Tanpa hire tambahan (&lt; Rp 500k/bulan)</li>
        </ul>
      </Section>

      <Section title="Untuk siapa?">
        <p>UMKM Fashion, Skincare, dan F&B yang punya 30–300 chat per hari.</p>
      </Section>

      <Section title="Cara kerja singkat">
        <ol className="list-decimal pl-6">
          <li>Daftar waitlist</li>
          <li>Tim kami akan kurasi 10 bisnis untuk uji coba gratis</li>
          <li>Setel template QnA + alur eskalasi</li>
          <li>Jalankan 2 minggu, ukur hasilnya</li>
        </ol>
      </Section>

      <Section title="Harga (teaser)">
        <p>Mulai &lt; Rp 500k/bulan saat rilis. Ada harga early-bird untuk 50 pendaftar pertama.</p>
      </Section>

      <Section title="Testimoni (segera)">
        <p>Akan kami tampilkan setelah pilot batch pertama.</p>
      </Section>

      <Section title="FAQ">
        <div>
          <p className="font-semibold">Apakah bot akan ambil alih semua chat?</p>
          <p>Tidak. Kami desain human-in-the-loop. Chat penting tetap ke kamu/CS.</p>
        </div>
        <div>
          <p className="font-semibold">Perlu akun WhatsApp Business API?</p>
          <p>Tidak untuk MVP. Kami siapkan integrasi paling mudah.</p>
        </div>
        <div>
          <p className="font-semibold">Apakah aman?</p>
          <p>Data hanya untuk meningkatkan layanan. Kamu tetap punya kontrol penuh.</p>
        </div>
      </Section>

      <section className="py-16 bg-emerald-50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900">Siap hemat waktu dan tingkatkan omset?</h3>
            <p className="mt-3 text-slate-700">Gabung waitlist sekarang. Gratis dan tanpa komitmen.</p>
          </div>
          <div className="mt-8 max-w-3xl mx-auto">
            <WaitlistForm />
          </div>
        </div>
      </section>

      <footer className="py-8">
        <div className="container text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Otomasi WhatsApp untuk UMKM
        </div>
      </footer>
    </main>
  )
}
