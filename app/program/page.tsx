"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Modal from "@/components/Modal";
import Badge from "@/components/Badge";
import { api } from "@/lib/api";
import type { Department } from "@/lib/types";
import { Plus, Pencil, Trash2 } from "lucide-react";

export default function ProgramPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<Department | null>(null);
  const [form, setForm] = useState({ name: "", description: "", head_of_department: "" });

  async function fetchData() {
    try {
      const data = await api.get<Department[]>("/departments");
      setDepartments(data);
    } catch {
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchData(); }, []);

  function openAdd() {
    setEditItem(null);
    setForm({ name: "", description: "", head_of_department: "" });
    setModalOpen(true);
  }

  function openEdit(item: Department) {
    setEditItem(item);
    setForm({
      name: item.name,
      description: item.description || "",
      head_of_department: item.head_of_department || "",
    });
    setModalOpen(true);
  }

  async function handleSave() {
    try {
      if (editItem) {
        await api.patch(`/departments/${editItem.id}`, form);
      } else {
        await api.post("/departments", form);
      }
      setModalOpen(false);
      await fetchData();
    } catch {}
  }

  async function handleDelete(id: string) {
    try {
      await api.delete(`/departments/${id}`);
      await fetchData();
    } catch {}
  }

  return (
    <DashboardLayout>
      <PageHeader
        title="Program"
        description="Manage study programs"
        action={<Button onClick={openAdd}><Plus size={16} /> Add Program</Button>}
      />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="p-5">
              <div className="shimmer h-5 w-48 rounded mb-2" />
              <div className="shimmer h-4 w-24 rounded mb-4" />
              <div className="shimmer h-4 w-32 rounded" />
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {departments.map((dept) => (
            <Card key={dept.id} className="p-5 group hover:shadow-lg transition-all duration-200">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-text-primary group-hover:text-primary transition-colors">{dept.name}</h3>
                  <p className="text-sm text-text-secondary mt-0.5 capitalize">{dept.slug}</p>
                </div>
                <Badge variant="success">Active</Badge>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                <span className="text-sm text-text-secondary">{dept.student_count} Students</span>
                <div className="flex items-center gap-1">
                  <button onClick={() => openEdit(dept)} className="p-2 hover:bg-primary-50 rounded-xl transition-colors">
                    <Pencil size={14} className="text-text-secondary" />
                  </button>
                  <button onClick={() => handleDelete(dept.id)} className="p-2 hover:bg-danger-lighter rounded-xl transition-colors">
                    <Trash2 size={14} className="text-danger" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editItem ? "Edit Program" : "Add Program"}>
        <div className="space-y-4">
          <Input label="Program Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Rekayasa Perangkat Lunak" />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-text-primary">Description</label>
            <textarea
              className="px-3 py-2.5 text-sm border rounded-xl border-border bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:shadow-md transition-all duration-200 min-h-[80px]"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Program description"
            />
          </div>
          <Input label="Head of Department" value={form.head_of_department} onChange={(e) => setForm({ ...form, head_of_department: e.target.value })} placeholder="e.g. Dr. John Doe" />
          <div className="flex gap-2 justify-end pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save</Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
