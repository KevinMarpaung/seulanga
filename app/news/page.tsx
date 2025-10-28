"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar, User, ArrowRight } from "lucide-react";
import Link from "next/link";

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  published: boolean;
}

export default function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    const savedNews = localStorage.getItem("company-news");
    if (savedNews) {
      const parsedNews = JSON.parse(savedNews);
      setNews(parsedNews.filter((item: NewsItem) => item.published));
    } else {
      const defaultNews: NewsItem[] = [
        {
          id: "1",
          title:
            " Pelepasan Anak Kerja Prakter Sekaligus Mempresentasikan Sistem Di Hadapan Bapak Direktur Dan Jajarannya",
          excerpt:
            "PT. One Seulanga Nusantara menggelar acara pelepasan mahasiswa magang sekaligus penyerahan plakat dan sertifikat pada Rabu (24/09/2025) di ruang meeting Kopi Liqa.",
          content:
            "  PT. One Seulanga Nusantara menggelar acara pelepasan mahasiswa magang sekaligus penyerahan plakat dan sertifikat pada Rabu (24/09/2025) di ruang meeting Kopi Liqa. Acara ini menjadi momen penutup kegiatan magang mahasiswa dari Universitas Samudra yang telah berlangsung selama satu bulan.Dalam kesempatan tersebut, pihak perusahaan menyerahkan sertifikat magang kepada para mahasiswa sebagai bentuk pengakuan atas kerja keras dan kinerja mereka selama berada di lingkungan perusahaan. Selain itu, mahasiswa juga menyerahkan plakat kenang-kenangan kepada pihak PT. One Seulanga Nusantara sebagai tanda terima kasih atas bimbingan dan kesempatan yang telah diberikan.Acara diakhiri dengan sesi foto bersama antara mahasiswa magang dan seluruh jajaran perusahaan sebagai simbol kenangan dan silaturahmi yang terjalin baik selama kegiatan berlangsung.Dengan berakhirnya kegiatan ini, diharapkan hubungan baik antara PT. One Seulanga Nusantara dan Universitas Samudra dapat terus terjalin melalui kerja sama di bidang pendidikan dan pelatihan mahasiswa.",
          author: "Admin",
          date: "2025-10-20",
          category: "Inovasi",
          published: true,
        },
        {
          id: "2",
          title: "Ekspansi Layanan Cleaning Service ke Seluruh Jawa",
          excerpt:
            "Layanan cleaning service profesional kini tersedia di seluruh pulau Jawa dengan standar internasional.",
          content:
            "One Seulanga Nusantara mengumumkan ekspansi layanan cleaning service ke seluruh pulau aceh. Langkah strategis ini diambil untuk memenuhi permintaan yang terus meningkat akan layanan kebersihan profesional di berbagai sektor industri.\n\nLayanan cleaning service kami menggunakan teknologi terdepan dan produk ramah lingkungan yang telah tersertifikasi internasional. Tim profesional kami telah dilatih dengan standar ISO dan siap memberikan layanan terbaik untuk gedung perkantoran, fasilitas industri, dan area komersial.\n\nDengan ekspansi ini, kami berkomitmen untuk menjadi penyedia layanan cleaning service terdepan di Indonesia, dengan fokus pada kualitas, keandalan, dan kepuasan pelanggan.",
          author: "Admin",
          date: "2025-08-10",
          category: "Layanan",
          published: true,
        },
      ];
      localStorage.setItem("company-news", JSON.stringify(defaultNews));
      setNews(defaultNews.filter((item) => item.published));
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <Building2 className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  One Seulanga Nusantara
                </h1>
                <p className="text-sm text-gray-600">Innovation & Excellence</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link
                href="/"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                Beranda
              </Link>
              <Link
                href="/about"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                Tentang Kami
              </Link>
              <Link
                href="/company"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                Struktur
              </Link>

              <Link href="/news" className="text-primary font-medium">
                Berita
              </Link>
              <Link
                href="/admin"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                Admin
              </Link>
              <Button className="bg-primary hover:bg-primary/90">
                Hubungi Kami
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <section className="py-16 bg-[url('/gedung2.jpg')] bg-cover">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Berita & Update
          </h1>
          <p className="text-xl text-white max-w-2xl mx-auto">
            Ikuti perkembangan terbaru dan pencapaian One Seulanga Nusantara
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {news.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg">
                Belum ada berita yang dipublikasikan.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news.map((item) => (
                <Card
                  key={item.id}
                  className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge className="bg-blue-100 text-blue-800">
                        {item.category}
                      </Badge>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(item.date).toLocaleDateString("id-ID")}
                      </div>
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 mb-4">
                      {item.excerpt}
                    </CardDescription>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <User className="h-4 w-4 mr-1" />
                        {item.author}
                      </div>
                      <Link href={`/news/${item.id}`}>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-blue-600 hover:text-blue-700"
                        >
                          Baca Selengkapnya
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
