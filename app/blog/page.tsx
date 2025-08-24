"use client"

import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { useState } from "react"

const blogPosts = [
  {
    id: 1,
    title: "Ataşehir 2. El Eşya Alım Satım Rehberi",
    content: "Ataşehir'de yaşıyor ve artık kullanmadığınız ev eşyalarının elden çıkarmak mı istiyorsunuz? O zaman Furkan Spot tam size göre. Ataşehir 2. el eşya alım satımında dürüst, şeffaf ve profesyonel hizmet anlayışımızla hareket ediyoruz. Her sente hafta ulaşarak size zaman ve kazanç...",
    category: "2.EL EŞYA ALIM SATIM",
    image: "/furniture-showroom.png",
    author: "ADMİN",
    date: "AĞUSTOS 2, 2023",
    tags: ["ataşehir", "ikinci el", "eşya", "alım", "satım", "rehber"]
  },
  {
    id: 2,
    title: "İkinci El Beyaz Eşya Alım Satımı: Uygun Fiyat, Hızlı Hizmet",
    content: "İstanbul'da İkinci El Beyaz Eşya Alım Satımı için Doğru Adres İstanbul'da ikinci el beyaz eşya alım satımı almak ya da satmak istiyorsunuz? Kaliteli, güvenli ve uygun fiyatlı ürünlere zahmetsize ulaşmak için doğru yerdesiniz. Firmamız, özellikle Maltepe başta olmak üzere birçok ilçede...",
    category: "2.EL EŞYA ALIM SATIM",
    image: "/modern-kitchen-appliance.png",
    author: "ADMİN",
    date: "HAZİRAN 19, 2023",
    tags: ["beyaz eşya", "ikinci el", "alım", "satım", "istanbul", "maltepe"]
  },
  {
    id: 3,
    title: "İkinci el TV üniteleri TV Üniteleri Şık ve fonksiyonel",
    content: "İkinci el TV üniteleri alıyorsunuz; kalite, şıklık ve uygun fiyat bir arada arıyorsunuz? Yılların spot ve ikinci el eşya sektöründe güvenle hizmet veriyoruz. Bunun la birlikte televizyon üniteleri kategorisinde de kullanışlı ve estetik modeller sunuyoruz. Maltepe başta olmak üzere, İstanbul'un farklı...",
    category: "2.EL EŞYA ALIM SATIM",
    image: "/modern-living-room.png",
    author: "ADMİN",
    date: "HAZİRAN 17, 2023",
    tags: ["tv ünitesi", "televizyon", "mobilya", "şık", "fonksiyonel"]
  }
]

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredPosts, setFilteredPosts] = useState(blogPosts)

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    
    if (term.trim() === "") {
      setFilteredPosts(blogPosts)
    } else {
      const filtered = blogPosts.filter(post => 
        post.title.toLowerCase().includes(term.toLowerCase()) ||
        post.content.toLowerCase().includes(term.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(term.toLowerCase()))
      )
      setFilteredPosts(filtered)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-4 sm:px-6 py-4 bg-white">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm"></div>
          </div>
          <div>
            <div className="text-orange-500 font-bold text-lg">FURKAN</div>
            <div className="text-gray-600 text-sm">SPOT EŞYA</div>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="/" className="text-gray-600 hover:text-orange-500">
            ANA SAYFA
          </a>
          <a href="/iletisim" className="text-gray-600 hover:text-orange-500">
            İLETİŞİM
          </a>
          <a href="/blog" className="text-orange-500 font-medium">
            BLOG
          </a>
          <div className="relative">
            <input
              type="text"
              placeholder="Blog yazılarında ara..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-64 px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <svg 
              className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </nav>
        
        {/* Mobile menu button */}
        <button className="md:hidden p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </header>

      {/* Mobile Search */}
      <div className="md:hidden px-4 pb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Blog yazılarında ara..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
          <svg 
            className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {/* Page Title */}
      <div className="text-center py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Blog</h1>
        {searchTerm && (
          <p className="text-gray-600">
            "{searchTerm}" için {filteredPosts.length} sonuç bulundu
          </p>
        )}
      </div>

      {/* Blog Posts Section */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="bg-orange-100 px-4 py-2">
                    <span className="text-xs font-medium text-orange-600">{post.category}</span>
                  </div>
                  <div className="aspect-video bg-gray-200">
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={400}
                      height={250}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-gray-900 mb-4 text-lg leading-tight">{post.title}</h3>
                    <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                      {post.content}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{post.author}</span>
                      <span>{post.date}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.137 0-4.146.832-5.636 2.172M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <h3 className="text-xl font-medium text-gray-900 mb-2">Sonuç bulunamadı</h3>
              <p className="text-gray-600">
                "{searchTerm}" için blog yazısı bulunamadı. Farklı bir arama terimi deneyin.
              </p>
            </div>
          )}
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
                <div>0536 395 39 41</div>
                <div>0537 979 93 23</div>
              </div>

              <h3 className="font-bold mt-6 mb-4">Adres Bilgilerimiz</h3>
              <p className="text-sm text-gray-400">
Küçükyalı, Yüksek Sk. No:1, 34840 Maltepe/İstanbul              </p>

              <h3 className="font-bold mt-6 mb-4">Eposta adresi adresimiz</h3>
              <p className="text-sm text-gray-400">info@ikincielesyaalsat.com</p>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-sm text-gray-400">
              Copyright © 2025 - Furkan Spot İkinci El Eşya Alım Satım Hizmeti | TayaSoft
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
