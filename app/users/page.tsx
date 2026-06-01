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
import type { User } from "@/lib/types";
import { Plus, Search } from "lucide-react";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [form, setForm] = useState({ full_name: "", email: "", password: "", role: "admin" as string });

  async function fetchData() {
    try {
      const data = await api.get<User[]>("/users");
      setUsers(data);
    } catch {
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchData(); }, []);

  async function handleCreate() {
    try {
      await api.post("/users", form);
      setModalOpen(false);
      setForm({ full_name: "", email: "", password: "", role: "admin" });
      await fetchData();
    } catch {}
  }

  const filtered = users.filter((u) =>
    u.full_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <PageHeader
        title="Users"
        description="Manage system users"
        action={<Button onClick={() => setModalOpen(true)}><Plus size={16} /> Add User</Button>}
      />

      <Card>
        <div className="p-5 border-b border-border">
          <div className="relative max-w-xs">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border rounded-xl border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>
        </div>

        {loading ? (
          <div className="p-6 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="shimmer h-12 w-full rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-surface/40">
                  <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Name</th>
                  <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Email</th>
                  <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Role</th>
                  <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider text-text-secondary">Join Date</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user, idx) => (
                  <tr key={user.id} className={`border-b border-border transition-colors hover:bg-primary-50/40 ${idx % 2 === 0 ? 'bg-white' : 'bg-surface/20'}`}>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center text-primary text-xs font-medium shadow-sm">
                          {user.full_name[0]?.toUpperCase()}
                        </div>
                        <span className="font-medium text-text-primary">{user.full_name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-text-secondary">{user.email}</td>
                    <td className="px-5 py-3.5">
                      <Badge variant={user.role === "super_admin" ? "danger" : user.role === "admin" ? "success" : "default"}>
                        {user.role.replace("_", " ")}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5 text-text-secondary">
                      {new Date(user.created_at).toLocaleDateString("id-ID")}
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-5 py-10 text-center text-text-secondary">
                      {searchQuery ? "No users match your search." : "No users yet."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add User">
        <div className="space-y-4">
          <Input label="Full Name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Enter name" />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@example.com" />
          <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Enter password" />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-text-primary">Role</label>
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="px-3 py-2.5 text-sm border rounded-xl border-border bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            >
              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
              <option value="teacher">Teacher</option>
              <option value="user">User</option>
            </select>
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleCreate}>Save</Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
