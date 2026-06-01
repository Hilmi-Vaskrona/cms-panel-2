"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Badge from "@/components/Badge";
import Modal from "@/components/Modal";
import { api } from "@/lib/api";
import type { Article, Category, PaginatedResponse } from "@/lib/types";
import { Plus, Pencil, Trash2, Calendar, Search } from "lucide-react";

export default function BeritaPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<Article | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [form, setForm] = useState({
    title: "",
    content: "",
    excerpt: "",
    status: "draft" as "draft" | "published",
    category_id: "",
    is_featured: false,
  });

  async function fetchData() {
    try {
      const [artData, catData] = await Promise.all([
        api.get<PaginatedResponse<Article>>("/blog/admin/articles?limit=50"),
        api.get<Category[]>("/blog/categories"),
      ]);
      setArticles(artData.items);
      setCategories(catData);
    } catch {
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchData(); }, []);

  function openAdd() {
    setEditItem(null);
    setForm({ title: "", content: "", excerpt: "", status: "draft", category_id: "", is_featured: false });
    setModalOpen(true);
  }

  function openEdit(item: Article) {
    setEditItem(item);
    setForm({
      title: item.title,
      content: item.content,
      excerpt: item.excerpt || "",
      status: item.status,
      category_id: item.category?.id || "",
      is_featured: item.is_featured,
    });
    setModalOpen(true);
  }

  async function handleSave() {
    try {
      const body = { ...form };
      if (editItem) {
        await api.patch(`/blog/admin/articles/${editItem.id}`, body);
      } else {
        await api.post("/blog/admin/articles", body);
      }
      setModalOpen(false);
      await fetchData();
    } catch {}
  }

  async function handleDelete(id: string) {
    try {
      await api.delete(`/blog/admin/articles/${id}`);
      await fetchData();
    } catch {}
  }

  const filtered = articles.filter((a) =>
    a.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <PageHeader
        title="Berita"
        description="Manage news and articles"
        action={<Button onClick={openAdd}><Plus size={16} /> New Article</Button>}
      />

      <Card className="mb-6">
        <div className="p-4 border-b border-border">
          <div className="relative max-w-xs">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border rounded-xl border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>
        </div>

        {loading ? (
          <div className="p-6 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="shimmer h-16 w-full rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-text-secondary">
            {searchQuery ? "No articles match your search." : "No articles yet."}
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filtered.map((item) => (
              <div key={item.id} className="p-5 group hover:bg-surface/30 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1.5">
                      <h3 className="font-semibold text-text-primary group-hover:text-primary transition-colors truncate">{item.title}</h3>
                      <Badge variant={item.status === "published" ? "success" : "warning"}>
                        {item.status}
                      </Badge>
                      {item.is_featured && <Badge variant="default">Featured</Badge>}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-text-secondary">
                      <span className="flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-text-muted" />
                        {item.author?.full_name || "Unknown"}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} />
                        {new Date(item.created_at).toLocaleDateString("id-ID")}
                      </span>
                      {item.category && (
                        <span>{item.category.name}</span>
                      )}
                      <span>{item.views} views</span>
                    </div>
                    {item.excerpt && (
                      <p className="text-sm text-text-secondary mt-2 line-clamp-2">{item.excerpt}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-1 ml-4 shrink-0">
                    <button onClick={() => openEdit(item)} className="p-2 hover:bg-primary-50 rounded-xl transition-colors">
                      <Pencil size={14} className="text-text-secondary" />
                    </button>
                    <button onClick={() => handleDelete(item.id)} className="p-2 hover:bg-danger-lighter rounded-xl transition-colors">
                      <Trash2 size={14} className="text-danger" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editItem ? "Edit Article" : "New Article"}>
        <div className="space-y-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Article title" />
          <Input label="Excerpt" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} placeholder="Brief description" />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-text-primary">Content</label>
            <textarea
              className="px-3 py-2.5 text-sm border rounded-xl border-border bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:shadow-md transition-all duration-200 min-h-[200px]"
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="Write your article content here..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-primary">Category</label>
              <select
                value={form.category_id}
                onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                className="px-3 py-2.5 text-sm border rounded-xl border-border bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              >
                <option value="">No category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-primary">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as "draft" | "published" })}
                className="px-3 py-2.5 text-sm border rounded-xl border-border bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-text-primary">
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
              className="rounded border-border text-primary focus:ring-primary/20"
            />
            Featured article
          </label>
          <div className="flex gap-2 justify-end pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editItem ? "Update" : "Publish"}</Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
