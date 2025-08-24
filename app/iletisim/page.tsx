import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function IletisimPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-white">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm"></div>
          </div>
          <div>
            <div className="text-orange-500 font-bold text-lg">FURKAN</div>
            <div className="text-gray-600 text-sm">SPOT EŞYA</div>
          </div>
        </div>
        <nav className="flex items-center gap-8">
          <a href="/" className="text-gray-600 hover:text-orange-500">
            ANA SAYFA
          </a>
          <a href="/iletisim" className="text-orange-500 font-medium">
            İLETİŞİM
          </a>
          <a href="/blog" className="text-gray-600 hover:text-orange-500">
            BLOG
          </a>
          <button className="p-2">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">İletişim Bilgileri</h1>
        </div>

        {/* Contact Info Section */}
        <div className="bg-gray-800 text-white p-8 rounded-lg mb-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Phone */}
            <div className="flex items-start space-x-3">
              <div className="text-orange-500 mt-1">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Telefon</h3>
                <p className="text-gray-300">0536 395 39 41</p>
                <p className="text-gray-300">0537 979 93 23</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start space-x-3">
              <div className="text-orange-500 mt-1">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Adres</h3>
                <p className="text-gray-300">Maltepe Cd. Yüksek Sk. Mehmet</p>
                <p className="text-gray-300">Doğan Apt. No : 1 - 1 Küçükyalı</p>
                <p className="text-gray-300">Maltepe İstanbul</p>
              </div>
            </div>

            {/* Working Hours */}
            <div className="flex items-start space-x-3">
              <div className="text-orange-500 mt-1">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M16.2,16.2L11,13V7H12.5V12.2L17,14.9L16.2,16.2Z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Çalışma Saatleri</h3>
                <p className="text-gray-300">Pazartesi - Pazar</p>
                <p className="text-gray-300">10:00 - 20:00</p>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex items-start space-x-3">
              <div className="text-orange-500 mt-1">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">7/24 Whatsapp</h3>
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="mt-8 pt-8 border-t border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="text-orange-500">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Eposta</h3>
                <p className="text-gray-300">info@ikincielesyaalsat.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form and Map Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">İletişim Formu</h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Adınız Soyadınız
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  E-posta adresiniz
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Telefon Numaranız
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Konu
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  İletiniz (tercihe bağlı)
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                ></textarea>
              </div>

              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-medium">
                Gönder
              </Button>
            </form>
          </div>

          {/* Map Section */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Haritada Biz</h2>
            <div className="rounded-lg overflow-hidden h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3014.123456789!2d29.123456!3d40.987654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zS8O8w6fDvGt5YWzEsSwgWcO8a3NlayBTay4gTm86MSwgMzQ4NDAgTWFsdGVwZS_EsHN0YW5idWw%3D!5e0!3m2!1str!2str!4v1692345678901!5m2!1str!2str"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Furkan Spot Eşya Konumu"
              ></iframe>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Gallery */}
            <div className="md:col-span-2">
              <div className="grid grid-cols-3 gap-2 mb-6">
                <Image src="/elegant-wooden-cabinet.png" alt="Furniture" width={80} height={80} className="rounded" />
                <Image src="/comfortable-living-room-sofa.png" alt="Sofa" width={80} height={80} className="rounded" />
                <Image src="/cozy-bedroom.png" alt="Bed" width={80} height={80} className="rounded" />
                <Image src="/classic-wooden-wardrobe.png" alt="Wardrobe" width={80} height={80} className="rounded" />
                <Image src="/elegant-dining-table.png" alt="Table" width={80} height={80} className="rounded" />
                <Image src="/modern-kitchen-appliance.png" alt="Appliance" width={80} height={80} className="rounded" />
              </div>
            </div>

            {/* Company Info */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
                <div>
                  <div className="text-orange-500 font-bold">FURKAN</div>
                  <div className="text-gray-400 text-sm">SPOT EŞYA</div>
                </div>
              </div>
              <p className="text-sm text-gray-400 mb-4">
                Tüm Eşyalar Değerinde Alınır
                <br />
                Beyaz eşya, mobilya, elektronik veya ofis eşyası fark etmez her ürüne gerçek değerinde tekif veririz.
              </p>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-bold mb-4">Telefon Numaralarımız</h3>
              <div className="space-y-2 text-sm">
                <div>0536 395 36 41</div>
                <div>0537 879 51 23</div>
              </div>

              <h3 className="font-bold mt-6 mb-4">Adres Bilgilerimiz</h3>
              <p className="text-sm text-gray-400">
Küçükyalı, Yüksek Sk. No:1, 34840 Maltepe/İstanbul              </p>

              <h3 className="font-bold mt-6 mb-4">Eposta adresli sitemizde</h3>
              <p className="text-sm text-gray-400">info@furkanspoteşya.com</p>

              <p className="text-xs text-gray-500 mt-4">Bizimle iletişime geçmek takdir ettiğiniz.</p>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-sm text-gray-400">
              Copyright © 2023 - Furkan Spot İkinci El Eşya Alım Satım Hizmeti | Tüm Hakları Saklıdır.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
