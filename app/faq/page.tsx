"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Modal from "@/components/Modal";
import { Plus, ChevronDown, Pencil, Trash2 } from "lucide-react";

const faqData = [
  { id: 1, question: "How do I register?", answer: "You can register through the online registration form.", open: false },
  { id: 2, question: "What documents are required?", answer: "You need to submit your birth certificate, report card, and passport photo.", open: false },
  { id: 3, question: "When does the school year start?", answer: "The school year starts in July every year.", open: false },
];

export default function FaqPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [openIds, setOpenIds] = useState<number[]>([]);

  const toggleFaq = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="FAQ"
        description="Manage frequently asked questions"
        action={<Button onClick={() => setModalOpen(true)}><Plus size={16} /> Add FAQ</Button>}
      />

      <Card>
        <div className="divide-y divide-border">
          {faqData.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div key={faq.id} className="transition-colors hover:bg-surface/20">
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between px-6 py-4.5 text-left gap-4"
                >
                  <span className="text-sm font-medium text-text-primary">{faq.question}</span>
                  <div className={`p-1.5 rounded-xl transition-all duration-200 ${isOpen ? 'bg-primary-50 text-primary rotate-180' : 'text-text-secondary'}`}>
                    <ChevronDown size={16} />
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 animate-slide-up">
                    <div className="pl-0 border-l-2 border-primary/20 pl-4">
                      <p className="text-sm text-text-secondary leading-relaxed">{faq.answer}</p>
                    </div>
                    <div className="flex items-center gap-1 mt-4">
                      <button className="p-2 hover:bg-primary-50 rounded-xl transition-colors"><Pencil size={14} className="text-text-secondary" /></button>
                      <button className="p-2 hover:bg-danger-lighter rounded-xl transition-colors"><Trash2 size={14} className="text-danger" /></button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add FAQ">
        <div className="space-y-4">
          <Input label="Question" placeholder="Enter question" />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-text-primary">Answer</label>
            <textarea className="px-3 py-2.5 text-sm border rounded-xl border-border bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:shadow-md transition-all duration-200 min-h-[100px]" placeholder="Enter answer..." />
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
