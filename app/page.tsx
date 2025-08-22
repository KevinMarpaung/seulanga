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
  Users,
  Wrench,
  Package,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const services = [
    {
      icon: <Wrench className="h-8 w-8" />,
      title: "CONTRACTOR",
      description:
        "Layanan kontraktor profesional untuk berbagai proyek konstruksi dan infrastruktur dengan standar kualitas tinggi.",
    },
    {
      icon: <Package className="h-8 w-8" />,
      title: "SUPPLIER",
      description:
        "Penyedia material dan peralatan berkualitas untuk mendukung kebutuhan industri dan konstruksi.",
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: "CLEANING SERVICE",
      description:
        "Jasa kebersihan profesional untuk gedung perkantoran, industri, dan fasilitas komersial.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "PROVIDER",
      description:
        "Penyedia solusi terintegrasi untuk berbagai kebutuhan bisnis dan operasional perusahaan.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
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
              <Link href="/" className="text-primary font-medium">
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

      <section className="py-20 bg-gradient-to-br from-sky-600 to-indigo-100">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
            Perusahaan Inovatif Terdepan
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            PT. One Seulanga
            <span className="text-primary"> Nusantara</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Perusahaan swasta yang mengedepankan inovasi dalam memberikan
            layanan terbaik di bidang kontraktor, supplier, cleaning service,
            dan provider solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Jelajahi Layanan
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              Hubungi Kami
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Layanan Kami
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Kami menyediakan berbagai layanan profesional dengan standar
              kualitas tinggi dan komitmen terhadap inovasi.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md"
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-center">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-blue-100 text-blue-800">
                Tentang Kami
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Inovasi adalah Kunci Kesuksesan Kami
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                PT. One Seulanga Nusantara adalah perusahaan swasta yang
                berdedikasi untuk memberikan solusi inovatif dan berkualitas
                tinggi. Dengan pengalaman bertahun-tahun, kami telah menjadi
                mitra terpercaya dalam berbagai sektor industri.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-gray-700">
                    Komitmen terhadap kualitas dan inovasi
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-gray-700">
                    Tim profesional berpengalaman
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-gray-700">
                    Solusi terintegrasi untuk berbagai kebutuhan
                  </span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/placeholder-v3ljj.png"
                alt="PT. One Seulanga Nusantara Office"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Hubungi Kami
            </h2>
            <p className="text-lg text-gray-600">
              Siap membantu kebutuhan bisnis Anda dengan solusi terbaik
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-0 shadow-md">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full text-blue-600 w-fit">
                  <Phone className="h-6 w-6" />
                </div>
                <CardTitle>Telepon</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">+62 123 456 7890</p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-md">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full text-blue-600 w-fit">
                  <Mail className="h-6 w-6" />
                </div>
                <CardTitle>Email</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">info@oneseulanga.com</p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-md">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full text-blue-600 w-fit">
                  <MapPin className="h-6 w-6" />
                </div>
                <CardTitle>Alamat</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Jakarta, Indonesia</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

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
                <li>+0641 - 22502</li>
                <li>oneseulanganusantara@yahoo.com</li>
                <li>Aceh, Indonesia</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 One Seulanga Nusantara. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
