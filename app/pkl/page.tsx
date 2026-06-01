"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Modal from "@/components/Modal";
import Badge from "@/components/Badge";
import { Plus, Pencil, Trash2 } from "lucide-react";

const pklData = [
  { id: 1, student: "Budi Santoso", company: "Tech Corp", duration: "3 months", status: "Active" as const },
  { id: 2, student: "Siti Rahayu", company: "Bank Mandiri", duration: "4 months", status: "Completed" as const },
  { id: 3, student: "Ahmad Fauzi", company: "Startup XYZ", duration: "3 months", status: "Active" as const },
];

export default function PklPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = pklData.filter((p) =>
    p.student.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <PageHeader
        title="PKL"
        description="Manage internship (PKL) data"
        action={<Button onClick={() => setModalOpen(true)}><Plus size={16} /> Add PKL</Button>}
      />

      <Card>
        <div className="p-5 border-b border-border">
          <div className="relative max-w-xs">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <Input
              placeholder="Search student..."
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
                <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Student</th>
                <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Company</th>
                <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Duration</th>
                <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Status</th>
                <th className="text-right px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((pkl, idx) => (
                <tr key={pkl.id} className={`border-b border-border transition-colors hover:bg-primary-50/40 ${idx % 2 === 0 ? 'bg-white' : 'bg-surface/20'}`}>
                  <td className="px-5 py-3.5 font-medium text-text-primary">{pkl.student}</td>
                  <td className="px-5 py-3.5 text-text-secondary">{pkl.company}</td>
                  <td className="px-5 py-3.5 text-text-secondary">{pkl.duration}</td>
                  <td className="px-5 py-3.5">
                    <Badge variant={pkl.status === "Active" ? "warning" : "success"}>
                      {pkl.status}
                    </Badge>
                  </td>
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

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add PKL Record">
        <div className="space-y-4">
          <Input label="Student Name" placeholder="Enter student name" />
          <Input label="Company" placeholder="Enter company name" />
          <Input label="Duration" placeholder="e.g. 3 months" />
          <div className="flex gap-2 justify-end pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setModalOpen(false)}>Save</Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
