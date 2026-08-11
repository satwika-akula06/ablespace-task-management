"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { api } from "@/lib/api";
import { User } from "@/types";
import { useTheme } from "@/lib/themeContext";

interface AppShellProps {
  children: React.ReactNode;
  onAddTaskClick?: () => void;
  onToggleFieldsMenu?: () => void;
}

export function AppShell({ children, onAddTaskClick, onToggleFieldsMenu }: AppShellProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const router = useRouter();
  const { setTheme, setColorMode } = useTheme();

  useEffect(() => {
    async function checkAuth() {
      try {
        const currentUser = await api.getMe();
        setUser(currentUser);
        if (currentUser.theme) setTheme(currentUser.theme);
        if (currentUser.colorMode) setColorMode(currentUser.colorMode);
      } catch (err) {
        console.error("Auth check failed:", err);
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, [router, setTheme, setColorMode]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground font-medium">Loading workspace...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Reusable Sidebar Component */}
      <Sidebar
        user={user}
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Body */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          onToggleMobileSidebar={() => setMobileSidebarOpen((prev) => !prev)}
          onAddTaskClick={onAddTaskClick}
          onToggleFieldsMenu={onToggleFieldsMenu}
        />
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
