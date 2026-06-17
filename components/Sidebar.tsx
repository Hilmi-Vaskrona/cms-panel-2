"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import {
  LayoutDashboard,
  Info,
  BookOpen,
  GalleryVertical,
  Newspaper,
  Phone,
  Settings,
  UserCog,
  LogOut,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard", roles: ["super_admin", "admin", "teacher", "user"] },
  { label: "About", icon: Info, href: "/about", roles: ["super_admin", "admin"] },
  { label: "Program", icon: BookOpen, href: "/program", roles: ["super_admin", "admin"] },
  { label: "Galeri", icon: GalleryVertical, href: "/galeri", roles: ["super_admin", "admin", "teacher", "user"] },
  { label: "Berita", icon: Newspaper, href: "/berita", roles: ["super_admin", "admin", "teacher"] },
  { label: "Kontak", icon: Phone, href: "/kontak", roles: ["super_admin", "admin"] },
  { label: "Settings", icon: Settings, href: "/settings", roles: ["super_admin"] },
  { label: "Users", icon: UserCog, href: "/users", roles: ["super_admin"] },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const filteredMenuItems = menuItems.filter(item => {
    if (!user) return false;
    return item.roles.includes(user.role);
  });

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-sidebar z-40 flex flex-col shadow-sidebar">
      <div className="flex items-center gap-3 px-6 h-16 border-b border-white/5">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg shadow-primary/20">
          <span className="text-white font-bold text-sm">C</span>
        </div>
        <span className="text-white font-semibold text-lg tracking-tight">CMS Panel</span>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
        {filteredMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-sidebar-active/15 text-sidebar-text-active"
                  : "text-sidebar-text hover:bg-sidebar-hover hover:text-white"
              }`}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-sidebar-active rounded-full" />
              )}
              <Icon size={18} className={`transition-transform duration-200 ${
                isActive ? "" : "group-hover:scale-110"
              }`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {user && (
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-xs font-medium shadow-sm">
              {user.full_name[0]?.toUpperCase() || "A"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user.full_name}</p>
              <p className="text-xs text-sidebar-text truncate capitalize">{user.role.replace("_", " ")}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="mt-2 w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-sidebar-text hover:bg-sidebar-hover hover:text-white transition-all duration-200"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      )}
    </aside>
  );
}
