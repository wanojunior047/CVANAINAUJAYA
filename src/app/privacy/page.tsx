'use client';

import { useState } from 'react';
import { Menu, X, ArrowLeft, Home, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function PrivacyPolicy() {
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
              <Link href="/terms" className="text-gray-700 hover:text-blue-600 transition-colors">Terms & Conditions</Link>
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
              <Link href="/terms" className="block px-3 py-2 text-gray-700 hover:text-blue-600">Terms & Conditions</Link>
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
              <Shield className="h-10 w-10 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Privacy Policy
              </span>
            </h1>
            <p className="text-gray-600 text-lg">
              Kebijakan Privasi <span className="font-semibold text-blue-700">CV ANAI NAU JAYA</span>
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">1. Pendahuluan</h2>
              <p className="text-gray-600 leading-relaxed">
                Selamat datang di <span className="font-semibold text-blue-700">CV ANAI NAU JAYA</span>. Kami sangat memahami pentingnya privasi dan keamanan data pribadi Anda. 
                Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, melindungi, dan membagikan informasi pribadi Anda 
                ketika Anda menggunakan layanan kami.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">2. Informasi yang Kami Kumpulkan</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">2.1 Informasi Pribadi</h3>
                  <p className="text-gray-600">Kami dapat mengumpulkan informasi pribadi seperti:</p>
                  <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                    <li>Nama lengkap</li>
                    <li>Alamat email</li>
                    <li>Nomor telepon</li>
                    <li>Alamat lengkap</li>
                    <li>Informasi perusahaan (jika berlaku)</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">2.2 Informasi Teknis</h3>
                  <p className="text-gray-600">Informasi teknis yang kami kumpulkan meliputi:</p>
                  <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
                    <li>Alamat IP</li>
                    <li>Jenis browser</li>
                    <li>Sistem operasi</li>
                    <li>Data penggunaan website</li>
                    <li>Cookies dan teknologi serupa</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">3. Penggunaan Informasi</h2>
              <p className="text-gray-600 mb-4">Kami menggunakan informasi yang kami kumpulkan untuk:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Menyediakan dan meningkatkan layanan kami</li>
                <li>Merespons pertanyaan dan permintaan Anda</li>
                <li>Mengirimkan informasi tentang layanan kami</li>
                <li>Memproses transaksi bisnis</li>
                <li>Melakukan analisis untuk meningkatkan pengalaman pengguna</li>
                <li>Mematuhi kewajiban hukum dan peraturan</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">4. Perlindungan Data</h2>
              <p className="text-gray-600 leading-relaxed">
                <span className="font-semibold text-blue-700">CV ANAI NAU JAYA</span> berkomitmen untuk melindungi data pribadi Anda dengan:
              </p>
              <ul className="list-disc list-inside text-gray-600 mt-4 space-y-2">
                <li>Enkripsi data yang aman</li>
                <li>Akses terbatas ke informasi pribadi</li>
                <li>Prosedur keamanan fisik dan teknis</li>
                <li>Pelatihan reguler staf tentang perlindungan data</li>
                <li>Audit keamanan berkala</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">5. Berbagi Informasi</h2>
              <p className="text-gray-600 mb-4">Kami tidak akan menjual, menyewakan, atau membagikan informasi pribadi Anda kepada pihak ketiga, kecuali:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Dengan persetujuan Anda yang jelas</li>
                <li>Untuk memenuhi persyaratan hukum</li>
                <li>Untuk melindungi hak, properti, atau keselamatan kami atau pihak lain</li>
                <li>Dengan mitra bisnis tepercaya yang membantu kami menyediakan layanan</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">6. Cookies</h2>
              <p className="text-gray-600 leading-relaxed">
                Website kami menggunakan cookies untuk meningkatkan pengalaman pengguna. Cookies adalah file kecil yang disimpan di browser Anda. 
                Anda dapat mengatur browser untuk menolak cookies, namun ini dapat mempengaruhi fungsionalitas website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">7. Hak Anda</h2>
              <p className="text-gray-600 mb-4">Sebagai pengguna, Anda memiliki hak untuk:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Mengakses informasi pribadi Anda</li>
                <li>Memperbaiki informasi yang tidak akurat</li>
                <li>Menghapus informasi pribadi Anda</li>
                <li>Menolak pemrosesan data tertentu</li>
                <li>Meminta portabilitas data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">8. Penyimpanan Data</h2>
              <p className="text-gray-600 leading-relaxed">
                Informasi pribadi Anda akan disimpan selama diperlukan untuk tujuan yang dijelaskan dalam kebijakan ini, 
                kecuali periode penyimpanan yang lebih lama diperlukan atau diizinkan oleh hukum.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">9. Perubahan Kebijakan</h2>
              <p className="text-gray-600 leading-relaxed">
                Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan akan diposting di halaman ini 
                dengan tanggal "Terakhir diperbarui" yang direvisi. Kami mendorong Anda untuk secara berkala meninjau kebijakan ini.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">10. Kontak Kami</h2>
              <p className="text-gray-600 mb-4">
                Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau praktik privasi kami, silakan hubungi kami:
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
                  <span className="font-semibold">Email:</span> privacy@anainaujaya.co.id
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