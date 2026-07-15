"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Button from "@/components/Button";
import { api, ApiError } from "@/lib/api";
import { resolveImageUrl } from "@/lib/utils";
import type { GalleryItem, UploadResponse } from "@/lib/types";
import { Trash2, Upload, ImageIcon, CheckCircle, XCircle, X, Loader } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

// ── Toast ────────────────────────────────────────────────────────────────────
type ToastType = "success" | "error";
interface Toast { id: number; type: ToastType; message: string; }

function ToastContainer({ toasts, onDismiss }: { toasts: Toast[]; onDismiss: (id: number) => void }) {
  if (toasts.length === 0) return null;
  return (
    <div className="fixed top-5 right-5 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-sm font-medium pointer-events-auto
            animate-[fade-in_0.25s_ease-out_forwards]
            ${t.type === "success"
              ? "bg-white border border-secondary/20 text-secondary-dark"
              : "bg-white border border-danger/20 text-danger-dark"}`}
        >
          {t.type === "success"
            ? <CheckCircle size={16} className="text-secondary shrink-0" />
            : <XCircle size={16} className="text-danger shrink-0" />}
          <span>{t.message}</span>
          <button onClick={() => onDismiss(t.id)} className="ml-1 opacity-60 hover:opacity-100 transition-opacity">
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

// ── Delete Confirm Modal ─────────────────────────────────────────────────────
function ConfirmModal({
  open, onClose, onConfirm, loading,
}: { open: boolean; onClose: () => void; onConfirm: () => void; loading: boolean }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-80 animate-[scale-in_0.2s_ease-out]">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-danger-lighter mx-auto mb-4">
          <Trash2 size={22} className="text-danger" />
        </div>
        <h3 className="text-center font-semibold text-text-primary mb-1">Hapus Gambar?</h3>
        <p className="text-center text-sm text-text-secondary mb-5">
          Gambar akan dihapus permanen dan tidak bisa dikembalikan.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-xl border border-border text-sm font-medium text-text-secondary hover:bg-surface transition-colors"
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 px-4 py-2.5 rounded-xl bg-danger text-white text-sm font-medium hover:bg-danger-dark transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading && <Loader size={14} className="animate-spin" />}
            {loading ? "Menghapus..." : "Hapus"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Image Placeholder ────────────────────────────────────────────────────────
function GalleryImage({ src, alt }: { src: string; alt: string }) {
  const [errored, setErrored] = useState(false);
  return errored ? (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-surface">
      <ImageIcon size={28} className="text-text-muted/40" />
      <span className="text-xs text-text-muted">Gambar tidak tersedia</span>
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      onError={() => setErrored(true)}
    />
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
let toastIdCounter = 0;

export default function GaleriPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);
  const { isAdmin } = useAuth();

  // ── toast helpers ──
  const showToast = useCallback((type: ToastType, message: string) => {
    const id = ++toastIdCounter;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4000);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ── fetch ──
  async function fetchData() {
    try {
      const data = await api.get<GalleryItem[]>("/gallery");
      setItems(data);
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "Gagal memuat galeri";
      showToast("error", msg);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchData(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ── upload ──
  async function handleUpload(file: File) {
    if (!file.type.startsWith("image/")) {
      showToast("error", "Hanya file gambar yang diizinkan (JPG, PNG, GIF, WebP).");
      return;
    }
    const MAX_MB = 5;
    if (file.size > MAX_MB * 1024 * 1024) {
      showToast("error", `Ukuran file maksimal ${MAX_MB}MB.`);
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      // Step 1: upload file ke storage
      const uploaded = await api.post<UploadResponse>("/uploads", formData);

      // Step 2: simpan referensi ke gallery
      await api.post<GalleryItem>("/gallery", { image_url: uploaded.path });

      showToast("success", "Gambar berhasil diupload!");
      await fetchData();
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "Upload gagal. Coba lagi.";
      showToast("error", msg);
    } finally {
      setUploading(false);
    }
  }

  // ── delete ──
  async function confirmDelete() {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await api.delete(`/gallery/${deleteId}`);
      showToast("success", "Gambar berhasil dihapus.");
      setItems((prev) => prev.filter((i) => i.id !== deleteId));
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : "Gagal menghapus gambar.";
      showToast("error", msg);
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  }

  // ── drag & drop ──
  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    if (!isAdmin || uploading) return;
    const file = e.dataTransfer.files?.[0];
    if (file) handleUpload(file);
  }

  return (
    <DashboardLayout>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      <ConfirmModal
        open={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={confirmDelete}
        loading={deleting}
      />

      <PageHeader
        title="Galeri"
        description={`${items.length} gambar tersimpan`}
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
                {uploading
                  ? <><Loader size={16} className="animate-spin" /> Mengupload...</>
                  : <><Upload size={16} /> Upload Gambar</>}
              </Button>
            </div>
          )
        }
      />

      {/* Drag & Drop Zone (hanya tampil untuk admin) */}
      {isAdmin && (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => !uploading && fileRef.current?.click()}
          className={`mb-6 border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-200
            ${dragOver
              ? "border-primary bg-primary-lighter scale-[1.01]"
              : "border-border bg-white hover:border-primary/50 hover:bg-primary-lighter/50"}`}
        >
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${dragOver ? "bg-primary text-white" : "bg-surface text-text-muted"}`}>
            <Upload size={22} />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-text-primary">
              {dragOver ? "Lepaskan untuk upload" : "Drag & drop gambar di sini"}
            </p>
            <p className="text-xs text-text-muted mt-0.5">atau klik untuk pilih file · JPG, PNG, GIF, WebP · Maks. 5MB</p>
          </div>
        </div>
      )}

      {/* Gallery Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <Card key={i} className="overflow-hidden">
              <div className="shimmer aspect-video" />
              <div className="p-3">
                <div className="shimmer h-3 w-24 rounded" />
              </div>
            </Card>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-2xl border border-border">
          <div className="w-16 h-16 rounded-2xl bg-surface flex items-center justify-center mx-auto mb-4">
            <ImageIcon size={32} className="text-text-muted/50" />
          </div>
          <p className="font-medium text-text-primary mb-1">Belum ada gambar</p>
          <p className="text-sm text-text-secondary">
            {isAdmin ? "Upload gambar pertama kamu menggunakan tombol di atas." : "Tidak ada gambar untuk ditampilkan."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 animate-stagger-fade-in">
          {items.map((item) => (
            <Card key={item.id} className="overflow-hidden group hover:shadow-lg transition-all duration-200 p-0">
              <div className="aspect-video bg-surface relative overflow-hidden">
                <GalleryImage
                  src={resolveImageUrl(item.image_url)}
                  alt={`Gallery ${item.id}`}
                />
                {isAdmin && (
                  <button
                    onClick={() => setDeleteId(item.id)}
                    title="Hapus gambar"
                    className="absolute z-10 top-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-danger hover:text-white shadow-sm text-danger"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
              <div className="px-3 py-2.5">
                <p className="text-xs text-text-muted">
                  {new Date(item.created_at).toLocaleDateString("id-ID", {
                    day: "numeric", month: "short", year: "numeric"
                  })}
                </p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
