"use client";

import { useEffect, useState, useRef } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Button from "@/components/Button";
import { api } from "@/lib/api";
import { resolveImageUrl } from "@/lib/utils";
import type { GalleryItem, UploadResponse } from "@/lib/types";
import { Plus, Trash2, Upload, ImageIcon } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export default function GaleriPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const { isAdmin } = useAuth();

  async function fetchData() {
    try {
      const data = await api.get<GalleryItem[]>("/gallery");
      setItems(data);
    } catch {
      // Ignore
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchData(); }, []);

  async function handleUpload(file: File) {
    if (!file.type.startsWith("image/")) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const uploaded = await api.post<UploadResponse>("/uploads", formData);
      await api.post<GalleryItem>("/gallery", { image_url: uploaded.path });
      await fetchData();
    } catch {
      // Ignore
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      await api.delete(`/gallery/${id}`);
      await fetchData();
    } catch {}
  }

  return (
    <DashboardLayout>
      <PageHeader
        title="Galeri"
        description="Manage gallery images"
        action={
          isAdmin && (
            <div>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleUpload(file);
                  e.target.value = "";
                }}
              />
              <Button onClick={() => fileRef.current?.click()} disabled={uploading}>
                <Upload size={16} />
                {uploading ? "Uploading..." : "Upload Image"}
              </Button>
            </div>
          )
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="overflow-hidden">
              <div className="shimmer aspect-video" />
              <div className="p-4">
                <div className="shimmer h-4 w-32 rounded" />
              </div>
            </Card>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-20">
          <ImageIcon size={48} className="mx-auto text-text-muted/50 mb-4" />
          <p className="text-text-secondary">No images yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <Card key={item.id} className="overflow-hidden group hover:shadow-lg transition-all duration-200">
              <div className="aspect-video bg-surface relative overflow-hidden">
                <img
                  src={resolveImageUrl(item.image_url)}
                  alt="Gallery"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "";
                    (e.target as HTMLImageElement).classList.add("hidden");
                  }}
                />
                {isAdmin && (
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="absolute z-10 top-2 right-2 p-2 bg-white/80 backdrop-blur-sm rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-white shadow-sm"
                  >
                    <Trash2 size={14} className="text-danger" />
                  </button>
                )}
              </div>
              <div className="p-4">
                <p className="text-xs text-text-secondary">
                  {new Date(item.created_at).toLocaleDateString("id-ID")}
                </p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
