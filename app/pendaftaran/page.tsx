"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Input from "@/components/Input";
import Badge from "@/components/Badge";
import { Eye } from "lucide-react";

const registrations = [
  { id: 1, name: "Andi Pratama", program: "RPL", date: "2024-12-01", status: "Approved" as const },
  { id: 2, name: "Bunga Citra", program: "AKL", date: "2024-12-02", status: "Pending" as const },
  { id: 3, name: "Citra Dewi", program: "OTKP", date: "2024-12-03", status: "Pending" as const },
  { id: 4, name: "Dedi Kurniawan", program: "BDP", date: "2024-12-04", status: "Rejected" as const },
];

export default function PendaftaranPage() {
  const [search, setSearch] = useState("");

  const filtered = registrations.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <PageHeader title="Pendaftaran" description="Manage student registrations" />

      <Card>
        <div className="p-5 border-b border-border">
          <div className="relative max-w-xs">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <Input
              placeholder="Search applicants..."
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
                <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Program</th>
                <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Date</th>
                <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Status</th>
                <th className="text-right px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((reg, idx) => (
                <tr key={reg.id} className={`border-b border-border transition-colors hover:bg-primary-50/40 ${idx % 2 === 0 ? 'bg-white' : 'bg-surface/20'}`}>
                  <td className="px-5 py-3.5 font-medium text-text-primary">{reg.name}</td>
                  <td className="px-5 py-3.5 text-text-secondary">{reg.program}</td>
                  <td className="px-5 py-3.5 text-text-secondary">{reg.date}</td>
                  <td className="px-5 py-3.5">
                    <Badge variant={reg.status === "Approved" ? "success" : reg.status === "Pending" ? "warning" : "danger"}>
                      {reg.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button className="p-2 hover:bg-primary-50 rounded-xl transition-colors">
                      <Eye size={14} className="text-text-secondary" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </DashboardLayout>
  );
}
