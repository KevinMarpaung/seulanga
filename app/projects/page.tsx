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
  Calendar,
  MapPin,
  Users,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: "Pembangunan Gedung Perkantoran Thamrin",
      category: "CONTRACTOR",
      client: "PT. Maju Bersama",
      location: "Jakarta Pusat",
      completedDate: "Desember 2023",
      description:
        "Proyek pembangunan gedung perkantoran 20 lantai dengan fasilitas modern dan teknologi green building.",
      image: "/placeholder-wbdtz.png",
      status: "completed",
    },
    {
      id: 2,
      title: "Pengadaan Material Konstruksi Jalan Tol",
      category: "SUPPLIER",
      client: "PT. Jasa Marga",
      location: "Bandung - Cirebon",
      completedDate: "Oktober 2023",
      description:
        "Pengadaan dan distribusi material konstruksi untuk pembangunan jalan tol sepanjang 85 km.",
      image: "/highway-construction-materials.png",
      status: "completed",
    },
    {
      id: 3,
      title: "Layanan Kebersihan Mall Central Park",
      category: "CLEANING SERVICE",
      client: "Central Park Management",
      location: "Jakarta Barat",
      completedDate: "Ongoing",
      description:
        "Layanan kebersihan komprehensif untuk mall dengan luas 150,000 m² termasuk area parkir dan fasilitas umum.",
      image: "/mall-cleaning-service.png",
      status: "ongoing",
    },
    {
      id: 4,
      title: "Sistem Manajemen Terintegrasi RS Siloam",
      category: "PROVIDER",
      client: "RS Siloam Hospitals",
      location: "Jakarta Selatan",
      completedDate: "September 2023",
      description:
        "Implementasi sistem manajemen terintegrasi untuk operasional rumah sakit termasuk IT infrastructure dan training.",
      image: "/hospital-management-system-interface.png",
      status: "completed",
    },
    {
      id: 5,
      title: "Renovasi Kantor Pusat Bank Mandiri",
      category: "CONTRACTOR",
      client: "Bank Mandiri",
      location: "Jakarta Pusat",
      completedDate: "Agustus 2023",
      description:
        "Renovasi total kantor pusat dengan konsep modern workspace dan implementasi teknologi terkini.",
      image: "/placeholder-x7mmq.png",
      status: "completed",
    },
    {
      id: 6,
      title: "Pengadaan Peralatan Medis RS Premier",
      category: "SUPPLIER",
      client: "RS Premier Bintaro",
      location: "Tangerang Selatan",
      completedDate: "November 2023",
      description:
        "Pengadaan peralatan medis canggih termasuk MRI, CT Scan, dan peralatan ICU untuk upgrade fasilitas rumah sakit.",
      image: "/hospital-medical-equipment.png",
      status: "completed",
    },
  ];

  const stats = [
    {
      label: "Proyek Selesai",
      value: "150+",
      icon: <CheckCircle className="h-6 w-6" />,
    },
    { label: "Klien Puas", value: "98%", icon: <Users className="h-6 w-6" /> },
    {
      label: "Tahun Pengalaman",
      value: "15+",
      icon: <Calendar className="h-6 w-6" />,
    },
    {
      label: "Total Nilai Proyek",
      value: "500M+",
      icon: <Building2 className="h-6 w-6" />,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Building2 className="h-8 w-8 text-blue-600" />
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
              <Link
                href="/company"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                Struktur
              </Link>
              <Link href="/projects" className="text-primary font-medium">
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
            Portfolio Proyek
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Proyek
            <span className=""> Terdahulu</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Rekam jejak keberhasilan kami dalam menyelesaikan berbagai proyek
            dengan standar kualitas tinggi dan kepuasan klien yang optimal.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full text-blue-600 w-fit">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Proyek Unggulan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Beberapa proyek terbaik yang telah kami selesaikan dengan hasil
              yang memuaskan dan sesuai dengan ekspektasi klien.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge
                      className={`${
                        project.category === "CONTRACTOR"
                          ? "bg-blue-600"
                          : project.category === "SUPPLIER"
                          ? "bg-green-600"
                          : project.category === "CLEANING SERVICE"
                          ? "bg-purple-600"
                          : "bg-orange-600"
                      } text-white`}
                    >
                      {project.category}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge
                      variant={
                        project.status === "completed" ? "default" : "secondary"
                      }
                    >
                      {project.status === "completed"
                        ? "Selesai"
                        : "Berlangsung"}
                    </Badge>
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </CardTitle>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{project.completedDate}</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">
                    {project.description}
                  </CardDescription>

                  <div className="mb-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-900">Klien:</span>
                      <p className="text-gray-600">{project.client}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Siap Memulai Proyek Bersama Kami?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan klien-klien kami yang telah merasakan kepuasan
            bekerja sama dengan PT. One Seulanga Nusantara.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Konsultasi Gratis
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              Download Portfolio
            </Button>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Building2 className="h-6 w-6 text-blue-400" />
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
