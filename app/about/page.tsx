"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Input from "@/components/Input";
import Button from "@/components/Button";
import { api } from "@/lib/api";
import type { School } from "@/lib/types";

export default function AboutPage() {
  const [school, setSchool] = useState<School | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: "", vision: "", mission: "", history: "" });

  useEffect(() => {
    api.get<School>("/school")
      .then((data) => {
        setSchool(data);
        setForm({
          title: data.name || "",
          vision: data.vision || "",
          mission: data.mission || "",
          history: data.history || "",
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
        name: form.title,
        vision: form.vision,
        mission: form.mission,
        history: form.history,
      });
      setSchool(updated);
      setForm({
        title: updated.name || "",
        vision: updated.vision || "",
        mission: updated.mission || "",
        history: updated.history || "",
      });
    } catch {
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <PageHeader title="About Section" description="Manage about page content" />
        <div className="max-w-3xl space-y-6">
          <Card title="About Content" className="p-6">
            <div className="space-y-5">
              <div className="shimmer h-10 w-full rounded-xl" />
              <div className="shimmer h-20 w-full rounded-xl" />
              <div className="shimmer h-24 w-full rounded-xl" />
              <div className="shimmer h-28 w-full rounded-xl" />
            </div>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <PageHeader title="About Section" description="Manage about page content" />

      <div className="max-w-3xl space-y-6">
        <Card title="About Content" className="p-6">
          <div className="space-y-5">
            <Input
              label="School Name"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-primary">Vision</label>
              <textarea
                className="px-3 py-2.5 text-sm border rounded-xl border-border bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:shadow-md transition-all duration-200 min-h-[80px]"
                value={form.vision}
                onChange={(e) => setForm({ ...form, vision: e.target.value })}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-primary">Mission</label>
              <textarea
                className="px-3 py-2.5 text-sm border rounded-xl border-border bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:shadow-md transition-all duration-200 min-h-[100px]"
                value={form.mission}
                onChange={(e) => setForm({ ...form, mission: e.target.value })}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-primary">History</label>
              <textarea
                className="px-3 py-2.5 text-sm border rounded-xl border-border bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:shadow-md transition-all duration-200 min-h-[120px]"
                value={form.history}
                onChange={(e) => setForm({ ...form, history: e.target.value })}
              />
            </div>
          </div>
        </Card>

        <div className="flex gap-3">
          <Button onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
