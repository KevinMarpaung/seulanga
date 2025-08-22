import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  Target,
  Eye,
  Heart,
  Award,
  Users,
  Lightbulb,
} from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const values = [
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Inovasi",
      description:
        "Selalu mencari cara baru dan lebih baik dalam memberikan solusi terdepan untuk setiap tantangan bisnis.",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Integritas",
      description:
        "Berkomitmen pada kejujuran, transparansi, dan etika bisnis yang tinggi dalam setiap tindakan.",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Kualitas",
      description:
        "Mengutamakan standar kualitas tinggi dan keunggulan dalam setiap layanan yang kami berikan.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Kolaborasi",
      description:
        "Membangun kerjasama yang kuat dan saling menguntungkan dengan semua stakeholder.",
    },
  ];

  const achievements = [
    {
      number: "15+",
      label: "Tahun Pengalaman",
      description: "Melayani berbagai sektor industri",
    },
    {
      number: "500+",
      label: "Proyek Selesai",
      description: "Dengan tingkat kepuasan tinggi",
    },
    {
      number: "100+",
      label: "Klien Aktif",
      description: "Dari berbagai industri",
    },
    {
      number: "4",
      label: "Divisi Utama",
      description: "Layanan terintegrasi",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Building2 className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  PT. One Seulanga Nusantara
                </h1>
                <p className="text-sm text-gray-600">Innovation & Excellence</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link
                href="/"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                Beranda
              </Link>
              <Link href="/about" className="text-primary font-medium">
                Tentang Kami
              </Link>
              <Link
                href="/company"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                Struktur
              </Link>
              <Link
                href="/projects"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                Proyek
              </Link>
              <Link
                href="/news"
                className="text-gray-700 hover:text-primary transition-colors"
              >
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

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-sky-600 to-indigo-100">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            Tentang Perusahaan
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Tentang
            <span className="text-primary"> Kami</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            PT. One Seulanga Nusantara adalah perusahaan swasta yang
            mengedepankan inovasi dalam memberikan solusi terbaik untuk
            kebutuhan bisnis Anda.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Sejarah Perusahaan
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Didirikan dengan visi untuk menjadi perusahaan terdepan dalam
                memberikan solusi inovatif, PT. One Seulanga Nusantara telah
                berkembang menjadi mitra terpercaya bagi berbagai industri di
                Indonesia.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Dengan pengalaman lebih dari 15 tahun, kami telah membuktikan
                komitmen dalam memberikan layanan berkualitas tinggi melalui
                empat divisi utama: Contractor, Supplier, Cleaning Service, dan
                Provider.
              </p>
              <p className="text-lg text-gray-600">
                Kami percaya bahwa inovasi dan kualitas adalah kunci kesuksesan
                jangka panjang, dan hal ini tercermin dalam setiap proyek yang
                kami kerjakan.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <Card
                  key={index}
                  className="text-center border-0 shadow-md hover:shadow-lg transition-shadow"
                >
                  <CardHeader className="pb-2">
                    <CardTitle className="text-3xl font-bold text-primary">
                      {achievement.number}
                    </CardTitle>
                    <CardDescription className="font-semibold text-gray-900">
                      {achievement.label}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-gray-600">
                      {achievement.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Visi & Misi
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Komitmen kami untuk menjadi perusahaan terdepan yang memberikan
              nilai terbaik bagi semua stakeholder.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-6">
                <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full text-primary">
                  <Eye className="h-12 w-12" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Visi
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-lg text-gray-600 leading-relaxed">
                  Menjadi perusahaan terdepan di Indonesia yang memberikan
                  solusi inovatif dan berkelanjutan dalam bidang konstruksi,
                  supply chain, cleaning service, dan provider services dengan
                  standar kualitas internasional.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-6">
                <div className="mx-auto mb-4 p-4 bg-accent/10 rounded-full text-accent">
                  <Target className="h-12 w-12" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Misi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>
                      Memberikan layanan berkualitas tinggi dengan teknologi
                      terdepan
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>
                      Mengembangkan sumber daya manusia yang profesional dan
                      kompeten
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>
                      Membangun kemitraan strategis yang saling menguntungkan
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span>
                      Berkontribusi positif terhadap pembangunan ekonomi
                      nasional
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nilai-Nilai Perusahaan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Prinsip-prinsip fundamental yang menjadi fondasi dalam setiap
              keputusan dan tindakan kami.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center border-0 shadow-md hover:shadow-lg transition-all duration-300 group"
              >
                <CardHeader>
                  <div className="mx-auto mb-4 p-4 bg-primary/10 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    {value.icon}
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {value.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Layanan Kami
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Empat divisi utama yang saling terintegrasi untuk memberikan
              solusi komprehensif.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-primary text-xl font-bold">
                  CONTRACTOR
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Layanan konstruksi dan infrastruktur dengan standar kualitas
                  tinggi.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-primary text-xl font-bold">
                  SUPPLIER
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Pengadaan dan distribusi material berkualitas untuk berbagai
                  kebutuhan.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-primary text-xl font-bold">
                  CLEANING SERVICE
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Layanan kebersihan profesional untuk berbagai jenis fasilitas.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-primary text-xl font-bold">
                  PROVIDER
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Solusi terintegrasi dan konsultasi untuk kebutuhan bisnis
                  Anda.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Building2 className="h-6 w-6 text-primary" />
                <span className="font-bold">PT. One Seulanga Nusantara</span>
              </div>
              <p className="text-gray-400">
                Perusahaan inovatif yang memberikan solusi terbaik untuk
                kebutuhan bisnis Anda.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Layanan</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Contractor</li>
                <li>Supplier</li>
                <li>Cleaning Service</li>
                <li>Provider</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Perusahaan</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Beranda
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    Tentang Kami
                  </Link>
                </li>
                <li>
                  <Link
                    href="/company"
                    className="hover:text-white transition-colors"
                  >
                    Struktur
                  </Link>
                </li>
                <li>
                  <Link
                    href="/projects"
                    className="hover:text-white transition-colors"
                  >
                    Proyek
                  </Link>
                </li>
                <li>
                  <Link
                    href="/news"
                    className="hover:text-white transition-colors"
                  >
                    Berita
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Kontak</h3>
              <ul className="space-y-2 text-gray-400">
                <li>+62 123 456 7890</li>
                <li>info@oneseulanga.com</li>
                <li>Jakarta, Indonesia</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 PT. One Seulanga Nusantara. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
