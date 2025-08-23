import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Users, Crown, Shield, Briefcase } from "lucide-react";
import Link from "next/link";

export default function CompanyPage() {
  const leadership = [
    {
      name: "Budi Santoso",
      position: "Direktur Utama",
      icon: <Crown className="h-8 w-8" />,
      description:
        "Memimpin visi strategis perusahaan dan mengawasi seluruh operasional bisnis.",
      experience:
        "15+ tahun pengalaman di industri konstruksi dan infrastruktur",
    },
    {
      name: "Sari Wijaya",
      position: "Direktur Operasional",
      icon: <Shield className="h-8 w-8" />,
      description:
        "Bertanggung jawab atas operasional harian dan implementasi kebijakan perusahaan.",
      experience: "12+ tahun pengalaman dalam manajemen operasional",
    },
    {
      name: "Ahmad Rahman",
      position: "Direktur Keuangan",
      icon: <Briefcase className="h-8 w-8" />,
      description:
        "Mengelola aspek keuangan, perencanaan anggaran, dan strategi investasi perusahaan.",
      experience: "10+ tahun pengalaman di bidang keuangan korporat",
    },
  ];

  const departments = [
    {
      name: "Divisi Contractor",
      head: "Ir. Joko Widodo",
      members: 25,
      description: "Menangani proyek-proyek konstruksi dan infrastruktur",
    },
    {
      name: "Divisi Supplier",
      head: "Dra. Maya Sari",
      members: 18,
      description: "Mengelola pengadaan dan distribusi material",
    },
    {
      name: "Divisi Cleaning Service",
      head: "Andi Pratama",
      members: 35,
      description: "Menyediakan layanan kebersihan profesional",
    },
    {
      name: "Divisi Provider",
      head: "Dr. Lisa Permata",
      members: 22,
      description: "Memberikan solusi terintegrasi untuk klien",
    },
    {
      name: "Divisi HR & Admin",
      head: "Rini Kusuma",
      members: 12,
      description: "Mengelola sumber daya manusia dan administrasi",
    },
    {
      name: "Divisi Keuangan",
      head: "Bambang Sutrisno",
      members: 8,
      description: "Menangani aspek keuangan dan akuntansi",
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
              <Link href="/company" className="text-primary font-medium">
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

      <section className="py-20 bg-[url('/gedung.jpg')] bg-cover">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Struktur
            <span className="text-primary"> Organisasi</span>
          </h1>
          <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
            Tim profesional yang berpengalaman dan berdedikasi dengan struktur
            organisasi yang solid dan efektif untuk memberikan layanan terbaik
            kepada klien.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16"></div>

          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col items-center space-y-8">
              <Card className="w-64 text-center border-2 border-primary shadow-lg">
                <CardHeader className="pb-2">
                  <Crown className="h-8 w-8 mx-auto text-primary mb-2" />
                  <CardTitle className="text-lg">Komisaris Utama</CardTitle>
                </CardHeader>
              </Card>
              <div className="grid md:grid-cols-1 gap-8">
                <Card className="w-64 text-center border shadow-md">
                  <CardHeader className="pb-2">
                    <Briefcase className="h-6 w-6 mx-auto text-primary mb-2" />
                    <CardTitle className="text-base">Komisaris</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="w-64 text-center border shadow-md">
                  <CardHeader className="pb-2">
                    <Briefcase className="h-6 w-6 mx-auto text-primary mb-2" />
                    <CardTitle className="text-base">Direktur Utama</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="w-64 text-center border shadow-md">
                  <CardHeader className="pb-2">
                    <Briefcase className="h-6 w-6 mx-auto text-primary mb-2" />
                    <CardTitle className="text-base">Direktur </CardTitle>
                  </CardHeader>
                </Card>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card className="w-48 text-center border shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">MAN.KEUANGAN</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="w-48 text-center border shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">MAN.OPRASIONAL</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="w-48 text-center border shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">MAN.SDM</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="w-48 text-center border shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm"> SPV FINANCE</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="w-48 text-center border shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm"> SPV OPRASIONAL</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="w-48 text-center border shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">HRD</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="w-48 text-center border shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">STAFF FINANCE</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="w-48 text-center border shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">AHLI K3 UMUM</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="w-48 text-center border shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm"> STAFF</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="w-48 text-center border shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">STAFF</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="w-48 text-center border shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">AHLI K3 LISTRIK</CardTitle>
                  </CardHeader>
                </Card>
                <Card className="w-48 text-center border shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">DSTAFF </CardTitle>
                  </CardHeader>
                </Card>
              </div>
            </div>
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
            <p>&copy; 2025 PT. One Seulanga Nusantara. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
