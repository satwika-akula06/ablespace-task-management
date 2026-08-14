"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutGrid, FolderKanban, ChevronDown, ChevronsUpDown, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { User } from "@/types";
import { clearAuthToken } from "@/lib/api";
import { ProfilePopover } from "./ProfilePopover";

interface SidebarProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ user, isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    clearAuthToken();
    router.push("/login");
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container (Figma specs: Width 256px, Height 900px, bg #FAFAFA, border-r 1px #E5E5E5) */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-[256px] min-w-[256px] border-r border-[#E5E5E5] bg-[#FAFAFA] dark:bg-card dark:border-border flex flex-col justify-between transition-transform duration-300 ease-in-out lg:static lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col w-full">
          {/* SIDEBAR HEADER & PROFILE TRIGGER (Figma specs: Width 256px, Height 64px, bg #FAFAFA) */}
          <div className="relative flex h-[64px] w-[256px] items-center justify-between p-2 border-b border-[#E5E5E5] dark:border-border bg-[#FAFAFA] dark:bg-card">
            {/* Dexter Profile / Workspace Dropdown Button */}
            <button
              onClick={() => setIsProfileOpen((prev) => !prev)}
              className="flex items-center gap-2 w-full rounded-md p-1.5 hover:bg-[#E5E5E5]/50 dark:hover:bg-muted transition-colors text-left group"
            >
              <img
                src={
                  user?.avatar ||
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                }
                alt={user?.name || "Dexter"}
                className="h-7 w-7 rounded-full object-cover ring-1 ring-border"
              />
              <span className="flex-1 text-[14px] font-semibold text-[#0A0A0A] dark:text-foreground truncate">
                {user?.name || "Dexter"}
              </span>
              <ChevronsUpDown className="h-4 w-4 text-[#737373] group-hover:text-[#0A0A0A] transition-colors" />
            </button>

            {/* Profile Popover Component */}
            <ProfilePopover
              user={user}
              isOpen={isProfileOpen}
              onClose={() => setIsProfileOpen(false)}
            />

            {/* Mobile Close Trigger */}
            <button
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-md text-[#737373] hover:text-[#0A0A0A] hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* SIDEBAR CONTENT (Width 256px, Fill height, Vertical flow) */}
          <div className="flex flex-col gap-1 p-3 w-[256px]">
            {/* Workspace Section Header */}
            <div className="flex items-center justify-between px-2 py-1.5 text-[12px] font-medium text-[#737373]">
              <span>Workspace</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#737373]" />
            </div>

            {/* Tasks Item */}
            <Link
              href="/tasks"
              onClick={onClose}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[14px] font-medium transition-all",
                pathname.startsWith("/tasks")
                  ? "bg-white dark:bg-muted text-[#0A0A0A] dark:text-foreground font-semibold shadow-xs border border-[#E5E5E5]/60 dark:border-border"
                  : "text-[#737373] hover:bg-[#E5E5E5]/40 hover:text-[#0A0A0A]"
              )}
            >
              <LayoutGrid
                className={cn(
                  "h-4 w-4",
                  pathname.startsWith("/tasks")
                    ? "text-[#0A0A0A] dark:text-foreground"
                    : "text-[#737373]"
                )}
              />
              <span>Tasks</span>
            </Link>

            {/* Projects Item */}
            <Link
              href="/projects"
              onClick={onClose}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[14px] font-medium transition-all",
                pathname.startsWith("/projects")
                  ? "bg-white dark:bg-muted text-[#0A0A0A] dark:text-foreground font-semibold shadow-xs border border-[#E5E5E5]/60 dark:border-border"
                  : "text-[#737373] hover:bg-[#E5E5E5]/40 hover:text-[#0A0A0A]"
              )}
            >
              <FolderKanban
                className={cn(
                  "h-4 w-4",
                  pathname.startsWith("/projects")
                    ? "text-[#0A0A0A] dark:text-foreground"
                    : "text-[#737373]"
                )}
              />
              <span>Projects</span>
            </Link>
          </div>
        </div>

        {/* Bottom Logout Area */}
        <div className="p-3 border-t border-[#E5E5E5] dark:border-border">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-[14px] font-medium text-destructive hover:bg-destructive/10 transition-colors"
          >
            <span>Log out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
