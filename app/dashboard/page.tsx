"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import { api } from "@/lib/api";
import type { DashboardStats } from "@/lib/types";
import { Users, FileText, MessageSquare, Eye } from "lucide-react";

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<DashboardStats>("/stats")
      .then(setStats)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const statCards = stats
    ? [
        { label: "Total Admin", value: stats.total_admins, icon: <Users size={20} />, trend: "up" as const, trendValue: "active" },
        { label: "Total Artikel", value: stats.total_articles, icon: <FileText size={20} />, trend: "up" as const, trendValue: "published" },
        { label: "Total Program", value: stats.total_departments, icon: <MessageSquare size={20} />, trend: "up" as const, trendValue: "active" },
        { label: "Visitors", value: stats.total_visitors.toLocaleString(), icon: <Eye size={20} />, trend: "up" as const, trendValue: "today" },
      ]
    : [];

  return (
    <DashboardLayout>
      <PageHeader title="Dashboard" description="Overview of your CMS" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white rounded-xl border border-border shadow-card p-5">
                <div className="shimmer h-4 w-24 rounded mb-3" />
                <div className="shimmer h-8 w-20 rounded" />
              </div>
            ))
          : statCards.map((stat) => <StatCard key={stat.label} {...stat} />)
        }
      </div>
    </DashboardLayout>
  );
}
