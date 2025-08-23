"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  LogOut,
  Calendar,
  User,
  Save,
} from "lucide-react";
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

export default function AdminDashboard() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "",
  });

  useEffect(() => {
    const loggedIn = localStorage.getItem("admin-logged-in");
    if (loggedIn !== "true") {
      window.location.href = "/admin";
      return;
    }
    setIsLoggedIn(true);

    const savedNews = localStorage.getItem("company-news");
    if (savedNews) {
      setNews(JSON.parse(savedNews));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("admin-logged-in");
    localStorage.removeItem("admin-email");
    window.location.href = "/admin";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newNews: NewsItem = {
      id: editingNews ? editingNews.id : Date.now().toString(),
      title: formData.title,
      excerpt: formData.excerpt,
      content: formData.content,
      category: formData.category,
      author: "Admin",
      date: editingNews
        ? editingNews.date
        : new Date().toISOString().split("T")[0],
      published: editingNews ? editingNews.published : false,
    };

    let updatedNews;
    if (editingNews) {
      updatedNews = news.map((item) =>
        item.id === editingNews.id ? newNews : item
      );
    } else {
      updatedNews = [newNews, ...news];
    }

    setNews(updatedNews);
    localStorage.setItem("company-news", JSON.stringify(updatedNews));

    setFormData({ title: "", excerpt: "", content: "", category: "" });
    setShowForm(false);
    setEditingNews(null);
  };

  const handleEdit = (newsItem: NewsItem) => {
    setEditingNews(newsItem);
    setFormData({
      title: newsItem.title,
      excerpt: newsItem.excerpt,
      content: newsItem.content,
      category: newsItem.category,
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus berita ini?")) {
      const updatedNews = news.filter((item) => item.id !== id);
      setNews(updatedNews);
      localStorage.setItem("company-news", JSON.stringify(updatedNews));
    }
  };

  const togglePublish = (id: string) => {
    const updatedNews = news.map((item) =>
      item.id === id ? { ...item, published: !item.published } : item
    );
    setNews(updatedNews);
    localStorage.setItem("company-news", JSON.stringify(updatedNews));
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <Building2 className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  PT. One Seulanga Nusantara
                </h1>
                <p className="text-sm text-gray-600">Admin Dashboard</p>
              </div>
            </Link>
            <div className="flex items-center space-x-4">
              <Link
                href="/news"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Lihat Website
              </Link>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Dashboard Admin
            </h1>
            <p className="text-gray-600">Kelola berita dan konten website</p>
          </div>
          <Button
            onClick={() => {
              setShowForm(true);
              setEditingNews(null);
              setFormData({
                title: "",
                excerpt: "",
                content: "",
                category: "",
              });
            }}
            className="bg-primary hover:bg-primary/90"
          >
            <Plus className="mr-2 h-4 w-4" />
            Tambah Berita
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total Berita
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {news.length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Dipublikasikan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {news.filter((item) => item.published).length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Draft
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                {news.filter((item) => !item.published).length}
              </div>
            </CardContent>
          </Card>
        </div>

        {showForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>
                {editingNews ? "Edit Berita" : "Tambah Berita Baru"}
              </CardTitle>
              <CardDescription>
                {editingNews
                  ? "Perbarui informasi berita"
                  : "Buat berita baru untuk dipublikasikan"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Judul Berita</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      placeholder="Masukkan judul berita"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Kategori</Label>
                    <Input
                      id="category"
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      placeholder="Contoh: Penghargaan, Layanan, Inovasi"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="excerpt">Ringkasan</Label>
                  <Textarea
                    id="excerpt"
                    value={formData.excerpt}
                    onChange={(e) =>
                      setFormData({ ...formData, excerpt: e.target.value })
                    }
                    placeholder="Ringkasan singkat berita (akan ditampilkan di halaman utama)"
                    rows={3}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content">Konten Lengkap</Label>
                  <Textarea
                    id="content"
                    value={formData.content}
                    onChange={(e) =>
                      setFormData({ ...formData, content: e.target.value })
                    }
                    placeholder="Tulis konten lengkap berita di sini..."
                    rows={8}
                    required
                  />
                </div>

                <div className="flex gap-4">
                  <Button
                    type="submit"
                    className="bg-primary hover:bg-primary/90"
                  >
                    <Save className="mr-2 h-4 w-4" />
                    {editingNews ? "Update Berita" : "Simpan Berita"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowForm(false);
                      setEditingNews(null);
                      setFormData({
                        title: "",
                        excerpt: "",
                        content: "",
                        category: "",
                      });
                    }}
                  >
                    Batal
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
        <Card>
          <CardHeader>
            <CardTitle>Daftar Berita</CardTitle>
            <CardDescription>
              Kelola semua berita yang telah dibuat
            </CardDescription>
          </CardHeader>
          <CardContent>
            {news.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-600">Belum ada berita yang dibuat.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {news.map((item) => (
                  <div key={item.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge
                            className={
                              item.published
                                ? "bg-green-100 text-green-800"
                                : "bg-orange-100 text-orange-800"
                            }
                          >
                            {item.published ? "Published" : "Draft"}
                          </Badge>
                          <Badge variant="outline">{item.category}</Badge>
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-2">
                          {item.excerpt}
                        </p>
                        <div className="flex items-center text-xs text-gray-500 gap-4">
                          <div className="flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {new Date(item.date).toLocaleDateString("id-ID")}
                          </div>
                          <div className="flex items-center">
                            <User className="h-3 w-3 mr-1" />
                            {item.author}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => togglePublish(item.id)}
                        >
                          {item.published ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(item)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(item.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
