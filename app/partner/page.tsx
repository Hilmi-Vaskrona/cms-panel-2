"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Modal from "@/components/Modal";
import Badge from "@/components/Badge";
import { Plus, Pencil, Trash2, Building2 } from "lucide-react";

const partners = [
  { id: 1, name: "Tech Corp", type: "Industry", contact: "contact@techcorp.com", status: "Active" as const },
  { id: 2, name: "University Indonesia", type: "Education", contact: "info@ui.ac.id", status: "Active" as const },
  { id: 3, name: "Bank Mandiri", type: "Finance", contact: "cs@bankmandiri.co.id", status: "Inactive" as const },
];

export default function PartnerPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <DashboardLayout>
      <PageHeader
        title="Partner"
        description="Manage partner institutions"
        action={<Button onClick={() => setModalOpen(true)}><Plus size={16} /> Add Partner</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {partners.map((partner) => (
          <Card key={partner.id} className="p-5 group hover:shadow-lg transition-all duration-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <Building2 size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-text-primary group-hover:text-primary transition-colors">{partner.name}</h3>
                <p className="text-xs text-text-secondary">{partner.type}</p>
              </div>
            </div>
            <p className="text-sm text-text-secondary mb-3">{partner.contact}</p>
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <Badge variant={partner.status === "Active" ? "success" : "default"}>{partner.status}</Badge>
              <div className="flex items-center gap-1">
                <button className="p-2 hover:bg-primary-50 rounded-xl transition-colors"><Pencil size={14} className="text-text-secondary" /></button>
                <button className="p-2 hover:bg-danger-lighter rounded-xl transition-colors"><Trash2 size={14} className="text-danger" /></button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add Partner">
        <div className="space-y-4">
          <Input label="Partner Name" placeholder="Enter name" />
          <Input label="Type" placeholder="Industry / Education / Finance" />
          <Input label="Contact" placeholder="email@partner.com" />
          <div className="flex gap-2 justify-end pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setModalOpen(false)}>Save</Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
