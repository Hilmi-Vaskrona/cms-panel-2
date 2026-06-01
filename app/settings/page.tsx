"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Input from "@/components/Input";
import Button from "@/components/Button";
import { api } from "@/lib/api";
import type { School } from "@/lib/types";

export default function SettingsPage() {
  const [school, setSchool] = useState<School | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    website: "",
    accreditation: "",
    principal_name: "",
    instagram_url: "",
    youtube_url: "",
    tiktok_url: "",
    facebook_url: "",
    map_embed: "",
    meta_title: "",
    meta_description: "",
  });

  useEffect(() => {
    api.get<School>("/school")
      .then((data) => {
        setSchool(data);
        setForm({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          address: data.address || "",
          website: data.website || "",
          accreditation: data.accreditation || "",
          principal_name: data.principal_name || "",
          instagram_url: data.instagram_url || "",
          youtube_url: data.youtube_url || "",
          tiktok_url: data.tiktok_url || "",
          facebook_url: data.facebook_url || "",
          map_embed: data.map_embed || "",
          meta_title: data.name || "",
          meta_description: data.description || "",
        });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function handleSave() {
    if (!school) return;
    setSaving(true);
    try {
      const updated = await api.patch<School>(`/school/${school.id}`, {
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        website: form.website,
        accreditation: form.accreditation,
        principal_name: form.principal_name,
        instagram_url: form.instagram_url,
        youtube_url: form.youtube_url,
        tiktok_url: form.tiktok_url,
        facebook_url: form.facebook_url,
        map_embed: form.map_embed,
        description: form.meta_description,
      });
      setSchool(updated);
    } catch {
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <PageHeader title="Settings" description="Manage global settings" />
        <div className="max-w-3xl space-y-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} title={i === 0 ? "General Settings" : i === 1 ? "Social Media" : "SEO Settings"} className="p-6">
              <div className="space-y-5">
                <div className="shimmer h-10 w-full rounded-xl" />
                <div className="shimmer h-10 w-full rounded-xl" />
              </div>
            </Card>
          ))}
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <PageHeader title="Settings" description="Manage school profile settings" />

      <div className="max-w-3xl space-y-6">
        <Card title="General Settings" className="p-6">
          <div className="space-y-5">
            <Input label="School Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <Input label="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Website" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
              <Input label="Accreditation" value={form.accreditation} onChange={(e) => setForm({ ...form, accreditation: e.target.value })} />
            </div>
            <Input label="Principal Name" value={form.principal_name} onChange={(e) => setForm({ ...form, principal_name: e.target.value })} />
          </div>
        </Card>

        <Card title="Social Media" className="p-6">
          <div className="space-y-5">
            <Input label="Instagram URL" value={form.instagram_url} onChange={(e) => setForm({ ...form, instagram_url: e.target.value })} placeholder="https://instagram.com/..." />
            <Input label="YouTube URL" value={form.youtube_url} onChange={(e) => setForm({ ...form, youtube_url: e.target.value })} placeholder="https://youtube.com/..." />
            <Input label="TikTok URL" value={form.tiktok_url} onChange={(e) => setForm({ ...form, tiktok_url: e.target.value })} placeholder="https://tiktok.com/..." />
            <Input label="Facebook URL" value={form.facebook_url} onChange={(e) => setForm({ ...form, facebook_url: e.target.value })} placeholder="https://facebook.com/..." />
          </div>
        </Card>

        <Card title="Map & SEO" className="p-6">
          <div className="space-y-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-primary">Google Maps Embed</label>
              <textarea
                className="px-3 py-2.5 text-sm border rounded-xl border-border bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:shadow-md transition-all duration-200 min-h-[80px]"
                value={form.map_embed}
                onChange={(e) => setForm({ ...form, map_embed: e.target.value })}
                placeholder="<iframe src=...></iframe>"
              />
            </div>
            <Input label="Meta Title" value={form.meta_title} onChange={(e) => setForm({ ...form, meta_title: e.target.value })} />
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-primary">Meta Description</label>
              <textarea
                className="px-3 py-2.5 text-sm border rounded-xl border-border bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:shadow-md transition-all duration-200 min-h-[80px]"
                value={form.meta_description}
                onChange={(e) => setForm({ ...form, meta_description: e.target.value })}
              />
            </div>
          </div>
        </Card>

        <div className="flex gap-3">
          <Button onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "Save All Settings"}
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
