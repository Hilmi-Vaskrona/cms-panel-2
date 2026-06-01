"use client";

import { Bell, Menu } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export default function Navbar({ onToggleSidebar }: { onToggleSidebar?: () => void }) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/80 backdrop-blur-md border-b border-border flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 hover:bg-surface-hover rounded-xl transition-colors"
        >
          <Menu size={20} className="text-text-secondary" />
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button className="relative p-2 hover:bg-surface-hover rounded-xl transition-colors">
          <Bell size={20} className="text-text-secondary" />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-danger rounded-full ring-2 ring-white animate-pulse-soft" />
        </button>
        {user && (
          <div className="flex items-center gap-3 ml-2 pl-3 border-l border-border">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-text-primary">{user.full_name}</p>
              <p className="text-xs text-text-secondary capitalize">{user.role.replace("_", " ")}</p>
            </div>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-sm font-medium shadow-sm">
              {user.full_name[0]?.toUpperCase() || "A"}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
