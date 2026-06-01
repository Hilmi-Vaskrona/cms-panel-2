"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Badge from "@/components/Badge";
import Input from "@/components/Input";
import Modal from "@/components/Modal";
import { Plus, Pencil, Trash2 } from "lucide-react";

const alumniData = [
  { id: 1, name: "Budi Santoso", year: "2020", major: "RPL", status: "Bekerja", company: "Tech Corp" },
  { id: 2, name: "Siti Rahayu", year: "2021", major: "AKL", status: "Kuliah", university: "UI" },
  { id: 3, name: "Ahmad Fauzi", year: "2019", major: "OTKP", status: "Bekerja", company: "Bank Mandiri" },
  { id: 4, name: "Dewi Lestari", year: "2022", major: "BDP", status: "Wirausaha", company: "-" },
];

export default function AlumniPage() {
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const filtered = alumniData.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <PageHeader
        title="Alumni"
        description="Manage alumni data"
        action={<Button onClick={() => setModalOpen(true)}><Plus size={16} /> Add Alumni</Button>}
      />

      <Card>
        <div className="p-5 border-b border-border">
          <div className="relative max-w-xs">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <Input
              placeholder="Search alumni..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-xs pl-9"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface/40">
                <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Name</th>
                <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Year</th>
                <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Major</th>
                <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Status</th>
                <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Detail</th>
                <th className="text-right px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((alumni, idx) => (
                <tr key={alumni.id} className={`border-b border-border transition-colors hover:bg-primary-50/40 ${idx % 2 === 0 ? 'bg-white' : 'bg-surface/20'}`}>
                  <td className="px-5 py-3.5 font-medium text-text-primary">{alumni.name}</td>
                  <td className="px-5 py-3.5 text-text-secondary">{alumni.year}</td>
                  <td className="px-5 py-3.5 text-text-secondary">{alumni.major}</td>
                  <td className="px-5 py-3.5">
                    <Badge variant={alumni.status === "Bekerja" ? "success" : alumni.status === "Kuliah" ? "warning" : "default"}>
                      {alumni.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5 text-text-secondary">{alumni.company || alumni.university}</td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-2 hover:bg-primary-50 rounded-xl transition-colors"><Pencil size={14} className="text-text-secondary" /></button>
                      <button className="p-2 hover:bg-danger-lighter rounded-xl transition-colors"><Trash2 size={14} className="text-danger" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add Alumni">
        <div className="space-y-4">
          <Input label="Full Name" placeholder="Enter name" />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Graduation Year" placeholder="2024" />
            <Input label="Major" placeholder="RPL" />
          </div>
          <Input label="Status" placeholder="Bekerja / Kuliah / Wirausaha" />
          <div className="flex gap-2 justify-end pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setModalOpen(false)}>Save</Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
