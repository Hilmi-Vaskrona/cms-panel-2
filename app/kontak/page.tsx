"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import Card from "@/components/Card";
import Input from "@/components/Input";
import Button from "@/components/Button";
import Badge from "@/components/Badge";
import { api } from "@/lib/api";
import type { InboxMessage } from "@/lib/types";
import { MapPin, Phone, Mail, Trash2, Eye, RefreshCw } from "lucide-react";

export default function KontakPage() {
  const [messages, setMessages] = useState<InboxMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<InboxMessage | null>(null);

  async function fetchMessages() {
    try {
      const data = await api.get<InboxMessage[]>("/inbox");
      setMessages(data);
    } catch {
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchMessages(); }, []);

  async function markAsRead(id: string) {
    try {
      await api.patch(`/inbox/${id}/read`, {});
      await fetchMessages();
    } catch {}
  }

  async function handleDelete(id: string) {
    try {
      await api.delete(`/inbox/${id}`);
      if (selectedMessage?.id === id) setSelectedMessage(null);
      await fetchMessages();
    } catch {}
  }

  function viewMessage(msg: InboxMessage) {
    setSelectedMessage(msg);
    if (!msg.is_read) markAsRead(msg.id);
  }

  const unreadCount = messages.filter((m) => !m.is_read).length;

  return (
    <DashboardLayout>
      <PageHeader
        title="Kontak"
        description={`Manage contact messages${unreadCount > 0 ? ` — ${unreadCount} unread` : ""}`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        <Card className="p-5 group hover:shadow-lg transition-all duration-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center group-hover:scale-110 transition-transform">
              <MapPin size={18} className="text-primary" />
            </div>
            <span className="text-sm font-medium text-text-primary">Inbox Messages</span>
          </div>
          <p className="text-sm text-text-secondary ml-12">{messages.length} total messages</p>
        </Card>
        <Card className="p-5 group hover:shadow-lg transition-all duration-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Mail size={18} className="text-primary" />
            </div>
            <span className="text-sm font-medium text-text-primary">Unread</span>
          </div>
          <p className="text-sm text-text-secondary ml-12">{unreadCount} unread messages</p>
        </Card>
        <Card className="p-5 group hover:shadow-lg transition-all duration-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center group-hover:scale-110 transition-transform">
              <RefreshCw size={18} className="text-primary" />
            </div>
            <span className="text-sm font-medium text-text-primary">Actions</span>
          </div>
          <Button variant="secondary" size="sm" onClick={fetchMessages} className="ml-12">
            Refresh
          </Button>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Messages">
          {loading ? (
            <div className="p-6 space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="shimmer h-16 w-full rounded-xl" />
              ))}
            </div>
          ) : messages.length === 0 ? (
            <div className="p-10 text-center text-text-secondary">No messages yet.</div>
          ) : (
            <div className="divide-y divide-border max-h-[500px] overflow-y-auto">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  onClick={() => viewMessage(msg)}
                  className={`px-6 py-3.5 hover:bg-surface/30 transition-colors cursor-pointer ${
                    !msg.is_read ? "bg-primary-50/30" : ""
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      {!msg.is_read && (
                        <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                      )}
                      <span className={`text-sm font-medium ${!msg.is_read ? "text-text-primary" : "text-text-secondary"}`}>
                        {msg.name}
                      </span>
                    </div>
                    <span className="text-xs text-text-secondary">
                      {new Date(msg.created_at).toLocaleDateString("id-ID")}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary mb-0.5">{msg.email}</p>
                  <p className={`text-sm truncate ${!msg.is_read ? "font-medium text-text-primary" : "text-text-secondary"}`}>
                    {msg.subject}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card title={selectedMessage ? `Message from ${selectedMessage.name}` : "Select a message"}>
          {selectedMessage ? (
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <Badge variant={selectedMessage.is_read ? "default" : "success"}>
                  {selectedMessage.is_read ? "Read" : "Unread"}
                </Badge>
                <button
                  onClick={() => handleDelete(selectedMessage.id)}
                  className="p-2 hover:bg-danger-lighter rounded-xl transition-colors"
                >
                  <Trash2 size={14} className="text-danger" />
                </button>
              </div>
              <div>
                <p className="text-xs text-text-secondary">From</p>
                <p className="text-sm font-medium text-text-primary">{selectedMessage.name}</p>
                <p className="text-sm text-text-secondary">{selectedMessage.email}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary">Subject</p>
                <p className="text-sm font-medium text-text-primary">{selectedMessage.subject}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary">Message</p>
                <p className="text-sm text-text-primary whitespace-pre-wrap mt-1">{selectedMessage.message}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary">Received</p>
                <p className="text-sm text-text-primary">
                  {new Date(selectedMessage.created_at).toLocaleString("id-ID")}
                </p>
              </div>
            </div>
          ) : (
            <div className="p-10 text-center text-text-secondary">
              <Mail size={32} className="mx-auto text-text-muted/50 mb-3" />
              Click a message to view its contents
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
}
