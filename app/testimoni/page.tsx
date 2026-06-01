"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Modal from "@/components/Modal";
import Badge from "@/components/Badge";
import { Plus, Star, Pencil, Trash2 } from "lucide-react";

const testimonials = [
  { id: 1, name: "Budi Santoso", role: "Alumni 2020", content: "Great learning environment with excellent teachers.", rating: 5, status: "Approved" as const },
  { id: 2, name: "Siti Rahayu", role: "Student", content: "The facilities are top-notch and very supportive.", rating: 4, status: "Approved" as const },
  { id: 3, name: "Ahmad Fauzi", role: "Parent", content: "Very satisfied with the education provided.", rating: 5, status: "Pending" as const },
];

export default function TestimoniPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <DashboardLayout>
      <PageHeader
        title="Testimoni"
        description="Manage testimonials"
        action={<Button onClick={() => setModalOpen(true)}><Plus size={16} /> Add Testimonial</Button>}
      />

      <div className="space-y-4">
        {testimonials.map((item) => (
          <Card key={item.id} className="p-5 group hover:shadow-lg transition-all duration-200">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center text-primary font-medium shadow-sm">
                  {item.name[0]}
                </div>
                <div>
                  <h3 className="font-medium text-text-primary">{item.name}</h3>
                  <p className="text-xs text-text-secondary">{item.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={item.status === "Approved" ? "success" : "warning"}>{item.status}</Badge>
                <button className="p-2 hover:bg-primary-50 rounded-xl transition-colors"><Pencil size={14} className="text-text-secondary" /></button>
                <button className="p-2 hover:bg-danger-lighter rounded-xl transition-colors"><Trash2 size={14} className="text-danger" /></button>
              </div>
            </div>
            <p className="text-sm text-text-secondary mt-3 italic leading-relaxed">&ldquo;{item.content}&rdquo;</p>
            <div className="flex items-center gap-0.5 mt-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={`${i < item.rating ? "fill-warning text-warning" : "text-border"} transition-all duration-150 ${i < item.rating ? "hover:scale-110" : ""}`}
                />
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add Testimonial">
        <div className="space-y-4">
          <Input label="Name" placeholder="Enter name" />
          <Input label="Role" placeholder="e.g. Alumni 2024" />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-text-primary">Content</label>
            <textarea className="px-3 py-2.5 text-sm border rounded-xl border-border bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:shadow-md transition-all duration-200 min-h-[100px]" placeholder="Write testimonial..." />
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setModalOpen(false)}>Save</Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
