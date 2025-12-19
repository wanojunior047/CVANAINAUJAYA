'use client';

import { useState } from 'react';
import { Menu, X, ArrowLeft, Home, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function TermsAndConditions() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <img src="/logo.png" alt="CV ANAI NAU JAYA" className="h-12 w-auto mr-3" />
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  CV ANAI NAU JAYA
                </span>
                <span className="text-xs text-gray-500">Professional & Trusted</span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors flex items-center">
                <Home className="h-4 w-4 mr-2" />
                Beranda
              </Link>
              <Link href="/privacy" className="text-gray-700 hover:text-blue-600 transition-colors">Privacy Policy</Link>
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
                Hubungi Kami
              </Button>
            </div>

            <div className="md:hidden flex items-center">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link href="/" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Beranda</Link>
              <Link href="/privacy" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Privacy Policy</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText className="h-10 w-10 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Terms and Conditions
              </span>
            </h1>
            <p className="text-gray-600 text-lg">
              Syarat dan Ketentuan <span className="font-semibold text-blue-700">CV ANAI NAU JAYA</span>
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">1. Penerimaan Syarat dan Ketentuan</h2>
              <p className="text-gray-600 leading-relaxed">
                Selamat datang di <span className="font-semibold text-blue-700">CV ANAI NAU JAYA</span>. Dengan mengakses dan menggunakan layanan kami, 
                Anda setuju untuk terikat oleh Syarat dan Ketentuan ini. Jika Anda tidak setuju dengan bagian mana pun dari ketentuan ini, 
                Anda tidak boleh menggunakan layanan kami.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">2. Definisi</h2>
              <div className="space-y-3">
                <p className="text-gray-600">
                  <span className="font-semibold">"Perusahaan"</span> merujuk pada CV ANAI NAU JAYA, entitas bisnis yang terdaftar di Indonesia.
                </p>
                <p className="text-gray-600">
                  <span className="font-semibold">"Layanan"</span> merujuk pada semua produk, jasa, dan solusi yang ditawarkan oleh Perusahaan.
                </p>
                <p className="text-gray-600">
                  <span className="font-semibold">"Pengguna"</span> merujuk pada individu atau entitas yang menggunakan layanan kami.
                </p>
                <p className="text-gray-600">
                  <span className="font-semibold">"Website"</span> merujuk pada situs web resmi Perusahaan dan semua konten terkait.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">3. Penggunaan Layanan</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">3.1 Kelayakan</h3>
                  <p className="text-gray-600">
                    Untuk menggunakan layanan kami, Anda harus:</p>
                  <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                    <li>Berusia minimal 18 tahun atau memiliki persetujuan orang tua/wali</li>
                    <li>Memiliki kapasitas hukum untuk mengikat kontrak</li>
                    <li>Memberikan informasi yang akurat dan lengkap</li>
                    <li>Mematuhi semua hukum dan peraturan yang berlaku</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">3.2 Penggunaan yang Diizinkan</h3>
                  <p className="text-gray-600">Anda setuju untuk menggunakan layanan kami hanya untuk tujuan yang sah dan sesuai dengan hukum.</p>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">3.3 Penggunaan yang Dilarang</h3>
                  <p className="text-gray-600">Anda dilarang:</p>
                  <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                    <li>Menggunakan layanan untuk aktivitas ilegal</li>
                    <li>Mengganggu atau merusak sistem kami</li>
                    <li>Mencoba mendapatkan akses tidak sah ke sistem</li>
                    <li>Menyebarluaskan konten yang berbahaya atau melanggar hukum</li>
                    <li>Melanggar hak kekayaan intelektual pihak ketiga</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">4. Kebijakan Privasi</h2>
              <p className="text-gray-600 leading-relaxed">
                Penggunaan layanan kami juga diatur oleh Kebijakan Privasi kami. Dengan menggunakan layanan kami, 
                Anda setuju dengan pengumpulan, penggunaan, dan pembagian informasi Anda seperti yang dijelaskan dalam Kebijakan Privasi.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">5. Hak Kekayaan Intelektual</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Semua hak kekayaan intelektual dalam layanan kami, termasuk namun tidak terbatas pada:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Merek dagang dan logo <span className="font-semibold text-blue-700">CV ANAI NAU JAYA</span></li>
                <li>Konten website dan materi pemasaran</li>
                <li>Desain dan tampilan visual</li>
                <li>Perangkat lunak dan teknologi</li>
                <li>Dokumentasi dan materi pelatihan</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-4">
                adalah milik eksklusif <span className="font-semibold text-blue-700">CV ANAI NAU JAYA</span> atau pemberi lisensi kami dan dilindungi oleh hukum hak cipta, 
                merek dagang, dan hukum kekayaan intelektual lainnya.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">6. Pembayaran dan Biaya</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">6.1 Struktur Biaya</h3>
                  <p className="text-gray-600">
                    Biaya untuk layanan kami akan dijelaskan secara transparan sebelum Anda melakukan pembelian. 
                    Biaya dapat berupa:
                  </p>
                  <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                    <li>Biaya sekali pembayaran</li>
                    <li>Biaya berlangganan berkala</li>
                    <li>Biaya berdasarkan penggunaan</li>
                    <li>Biaya tambahan untuk layanan khusus</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">6.2 Metode Pembayaran</h3>
                  <p className="text-gray-600">
                    Kami menerima berbagai metode pembayaran yang akan diinformasikan pada saat transaksi.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">6.3 Kebijakan Pengembalian</h3>
                  <p className="text-gray-600">
                    Kebijakan pengembalian dana akan dijelaskan untuk setiap produk atau layanan tertentu. 
                    Beberapa layanan mungkin tidak memenuhi syarat untuk pengembalian dana.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">7. Kewajiban Pengguna</h2>
              <p className="text-gray-600 mb-4">Sebagai pengguna, Anda setuju untuk:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Memberikan informasi yang akurat dan terkini</li>
                <li>Menjaga kerahasiaan kredensial akun Anda</li>
                <li> Bertanggung jawab atas semua aktivitas di bawah akun Anda</li>
                <li>Segera memberitahu kami tentang penggunaan tidak sah</li>
                <li>Mematuhi semua persyaratan teknis dan keamanan</li>
                <li>Tidak memberikan informasi palsu atau menyesatkan</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">8. Kewajiban Perusahaan</h2>
              <p className="text-gray-600 mb-4">
                <span className="font-semibold text-blue-700">CV ANAI NAU JAYA</span> berkomitmen untuk:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Menyediakan layanan yang dijanjikan dengan standar profesional</li>
                <li>Memelihara keamanan dan keandalan sistem</li>
                <li>Memberikan dukungan pelanggan yang responsif</li>
                <li>Melindungi data pribadi Anda sesuai Kebijakan Privasi</li>
                <li>Memperbaiki masalah teknis secara tepat waktu</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">9. Pembatasan Tanggung Jawab</h2>
              <p className="text-gray-600 leading-relaxed">
                Sejauh diizinkan oleh hukum, <span className="font-semibold text-blue-700">CV ANAI NAU JAYA</span> tidak bertanggung jawab atas:
                kerugian tidak langsung, insidental, konsekuensial, atau hukuman yang timbul dari penggunaan layanan kami. 
                Tanggung jawab maksimal kami terbatas pada jumlah yang telah Anda bayarkan untuk layanan dalam periode 12 bulan terakhir.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">10. Terminasi</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">10.1 Terminasi oleh Pengguna</h3>
                  <p className="text-gray-600">
                    Anda dapat menghentikan penggunaan layanan kami kapan saja dengan mengikuti prosedur terminasi yang berlaku.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">10.2 Terminasi oleh Perusahaan</h3>
                  <p className="text-gray-600">
                    Kami dapat menghentikan atau menangguhkan akses Anda ke layanan jika:
                  </p>
                  <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                    <li>Anda melanggar Syarat dan Ketentuan ini</li>
                    <li>Penggunaan Anda membahayakan sistem kami</li>
                    <li>Diperlukan oleh hukum atau peraturan</li>
                    <li>Layanan tidak lagi tersedia atau layak secara komersial</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">11. Perubahan Syarat dan Ketentuan</h2>
              <p className="text-gray-600 leading-relaxed">
                Kami berhak untuk memodifikasi Syarat dan Ketentuan ini kapan saja. Perubahan akan efektif segera setelah diposting di website kami. 
                Penggunaan layanan yang berkelanjutan setelah perubahan merupakan penerimaan Anda terhadap syarat yang dimodifikasi.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">12. Hukum yang Berlaku</h2>
              <p className="text-gray-600 leading-relaxed">
                Syarat dan Ketentuan ini diatur oleh dan ditafsirkan sesuai dengan hukum Republik Indonesia. 
                Setiap sengketa akan diselesaikan melalui negosiasi baik hati, dan jika tidak dapat diselesaikan, 
                akan diajukan ke pengadilan yang berwenang di Jayapura, Papua.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">13. Kontak Kami</h2>
              <p className="text-gray-600 mb-4">
                Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan ini, silakan hubungi kami:
              </p>
              <div className="bg-blue-50 rounded-lg p-6 space-y-3">
                <p className="text-gray-700">
                  <span className="font-semibold">Perusahaan:</span> CV ANAI NAU JAYA
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">Alamat:</span> Jalan Pos Tujuh Kampung Sereh, Kel. Sentani Kota, 
                  Kec. Sentani, Kab. Jayapura, Prov. Papua, Kode Pos 99311
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">Telepon:</span> 0823-1059-8328
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">Email:</span> legal@anainaujaya.co.id
                </p>
              </div>
            </section>
          </div>

          {/* Back Button */}
          <div className="mt-12 text-center">
            <Link href="/">
              <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3">
                <ArrowLeft className="mr-2 h-5 w-5" />
                Kembali ke Beranda
              </Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-900 to-blue-950 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center mb-4">
                <img src="/logo.png" alt="CV ANAI NAU JAYA" className="h-10 w-auto mr-3" />
                <div>
                  <h3 className="text-xl font-bold">CV ANAI NAU JAYA</h3>
                  <p className="text-blue-200 text-sm">Professional & Trusted</p>
                </div>
              </div>
              <p className="text-blue-100 mb-4">
                Mitra terpercaya untuk solusi bisnis profesional Anda. Komitmen kami pada kualitas dan integritas.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link href="/" className="text-blue-100 hover:text-white transition-colors">Beranda</Link></li>
                <li><Link href="/#about" className="text-blue-100 hover:text-white transition-colors">Tentang Kami</Link></li>
                <li><Link href="/#services" className="text-blue-100 hover:text-white transition-colors">Layanan</Link></li>
                <li><Link href="/#contact" className="text-blue-100 hover:text-white transition-colors">Kontak</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><Link href="/privacy" className="text-blue-100 hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="text-blue-100 hover:text-white transition-colors">Terms & Conditions</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-blue-800 mt-8 pt-8 text-center">
            <p className="text-blue-200">
              © 2024 CV ANAI NAU JAYA. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}