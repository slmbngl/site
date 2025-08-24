import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export default function Home() {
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
          <a href="/" className="text-orange-500 font-medium">
            ANA SAYFA
          </a>
          <a href="/iletisim" className="text-gray-600 hover:text-orange-500">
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

      {/* Hero Section */}
      <section className="flex items-center justify-between px-6 py-12 max-w-7xl mx-auto">
        <div className="flex-1 max-w-lg">
          <h1 className="text-5xl font-bold mb-6">
            <span className="text-orange-500">Furkan Spot</span>
            <br />
            <span className="text-gray-900">2.el Eşya</span>
            <br />
            <span className="text-gray-900">alım satım merkezi</span>
          </h1>
          <p className="text-gray-600 mb-8 leading-relaxed">
            İkinci el eşyalar için en uygun fiyatlarla,
            <br />
            hızlı ve güvenli çözümler sunuyoruz.
            <br />
            Mobilyadan beyaz eşyaya, tüm ihtiyaçlarınızda yanınızdayız.
          </p>
          <a href="/iletisim" className="inline-block">
            <Button className="bg-gray-900 hover:bg-orange-500 text-white px-8 py-8 text-lg font-medium">
              BİZİMLE İLETİŞİME GEÇİN
            </Button>
          </a>
        </div>
        <div className="flex-1 flex justify-end">
          <div className="relative">
            <Image
              src="/washing.png"
              alt="LG Çamaşır Makinesi"
              width={300}
              height={400}
              className="rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-12">
            {/* Left Side - Why Furkan Spot */}
            <div className="flex-1">
              <div className="bg-gray-200 p-8 rounded-lg">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Neden
                  <br />
                  Furkan Spot
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  <strong>Tüm Eşyalar Değerinde Alınır</strong>
                  <br />
                  Beyaz eşya, mobilya, elektronik
                  <br />
                  veya ofis eşyası fark etmez —<br />
                  her ürüne gerçek değerinde
                  <br />
                  tekif veririz.
                </p>
              </div>
            </div>

            {/* Right Side - Features Grid */}
            <div className="flex-1 grid grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="text-4xl font-bold text-orange-500">1</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Zamandan Tasarruf Edin</h3>
                  <p className="text-sm text-gray-600">
                    Tüm hizmetlerimiz, kayıtlı sermaye, fotoğraf çekimlerinde uğraşmadan satış yapın. Sadece fotoğraf
                    göndersin, tekif alın.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-4xl font-bold text-orange-500">2</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Gizliliğinizi Koruyun</h3>
                  <p className="text-sm text-gray-600">
                    Kişisel hesap bilgilerinizden, kişisel bilgileriniz paylaşılmadan satış yapın. Tamamen güvenli ve
                    doğrudan işlem.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-4xl font-bold text-orange-500">3</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Anında Fiyat Teklifi</h3>
                  <p className="text-sm text-gray-600">
                    Fiyatlarımız için hızlı geri dönüş alırsınız. Vaktiniz yok, pazarlık istemiyorsanız.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-4xl font-bold text-orange-500">4</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Adresiniz Alım ve Nakliye Ödeme</h3>
                  <p className="text-sm text-gray-600">
                    Fiyatlar adresinizden alınır. Ödemenizi anında nakit verilir. Taşıma derdi yok, beklemek yok.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="w-16 h-1 bg-orange-500 mx-auto mb-4"></div>
            <h2 className="text-3xl font-bold text-gray-900">Blog</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="overflow-hidden">
              <div className="aspect-video bg-gray-200">
                <Image
                  src="/furniture-showroom.png"
                  alt="Ataşehir 2. El Eşya Alım Satım Rehberi"
                  width={300}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">Ataşehir 2. El Eşya Alım Satım Rehberi</h3>
                <p className="text-sm text-gray-500 mb-3">AĞUSTOS 2, 2023</p>
                <p className="text-sm text-gray-600">
                  Ataşehir'de yaşıyor ve artık kullanmadığınız ev eşyalarını satmak mı istiyorsunuz? İşte detaylı Furkan
                  Spot satım alım rehberi. Ataşehir 2...
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <div className="aspect-video bg-gray-200">
                <Image
                  src="/placeholder-10ryq.png"
                  alt="İkinci El Beyaz Eşya Alım Satımı"
                  width={300}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">
                  İkinci El Beyaz Eşya Alım Satımı: Uygun Fiyat, Hızlı Hizmet
                </h3>
                <p className="text-sm text-gray-500 mb-3">HAZIRAN 16, 2023</p>
                <p className="text-sm text-gray-600">
                  İstanbul'da İkinci El Beyaz Eşya Alım Satımı için Doğru Adres: İstanbul'da ikinci el beyaz eşya alım
                  satımı ve da eşyası...
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <div className="aspect-video bg-gray-200">
                <Image
                  src="/modern-living-room.png"
                  alt="İkinci el TV üniteleri"
                  width={300}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">İkinci el TV üniteleri TV Üniteleri Şık ve fonksiyonel</h3>
                <p className="text-sm text-gray-500 mb-3">HAZIRAN 14, 2023</p>
                <p className="text-sm text-gray-600">
                  İkinci el TV üniteleri alıyorsunuz, kalite, şıklık ve uygun fiyat bir arada arıyorsunuz? Yılların
                  tecrübesi ile Furkan Spot'tan alın da ikinci el...
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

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

      {/* Floating Contact Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="group relative">
          {/* Main floating button */}
          <button className="w-14 h-14 bg-orange-500 hover:bg-orange-600 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </button>

          {/* Expanded contact menu */}
          <div className="absolute bottom-16 right-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            <div className="bg-white rounded-lg shadow-xl p-2 min-w-[280px] space-y-2">
              {/* Call Us */}
              <a
                href="tel:+905363953641"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Bizi Arayın</span>
              </a>

              {/* Follow Us */}
              <a
                href="https://instagram.com/furkanspot"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.057-1.644.069-4.85.07-3.204 0-3.584-.012-4.849-.07-4.358-.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Bizi Takip Edin</span>
              </a>

              {/* Map Location */}
              <a
                href="https://www.google.com/maps/place/Furkan+Spot+2.el+Mobilya+Beyaz+E%C5%9Fya/@40.950892,29.113291,18z/data=!4m6!3m5!1s0x14cac6f30f7b1d05:0x8347305fff7ae6fa!8m2!3d40.9508917!4d29.1132911!16s%2Fg%2F11c6dzryhf?hl=tr&entry=ttu&g_ep=EgoyMDI1MDgxMy4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Haritada Furkan Spot</span>
              </a>

              {/* WhatsApp - Recep */}
              <a
                href="https://wa.me/905379799323?text=Merhaba, ikinci el eşya alım satımı hakkında bilgi almak istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Whatsapp İletişim - Recep Sönmez</span>
              </a>

              {/* WhatsApp - Osman */}
              <a
                href="https://wa.me/905363953941?text=Merhaba, ikinci el eşya alım satımı hakkında bilgi almak istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">Whatsapp İletişim - Osman Sönmez</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
