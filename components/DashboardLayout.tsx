"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const routeRoles: Record<string, string[]> = {
  "/dashboard": ["super_admin", "admin", "teacher", "user"],
  "/about": ["super_admin", "admin"],
  "/program": ["super_admin", "admin"],
  "/galeri": ["super_admin", "admin", "teacher", "user"],
  "/berita": ["super_admin", "admin", "teacher"],
  "/kontak": ["super_admin", "admin"],
  "/settings": ["super_admin"],
  "/users": ["super_admin"],
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    } else if (user) {
      const basePath = "/" + pathname.split("/")[1];
      const allowedRoles = routeRoles[basePath];

      if (allowedRoles && !allowedRoles.includes(user.role)) {
        router.push("/dashboard"); // Redirect unauthorized access to dashboard
      }
    }
  }, [user, loading, router, pathname]);

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen flex bg-surface">
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div onClick={(e) => e.stopPropagation()} className="relative animate-slide-in">
            <Sidebar />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col lg:ml-64 min-w-0">
        <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
