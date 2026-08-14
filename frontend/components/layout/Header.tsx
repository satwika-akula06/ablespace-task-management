"use client";

import React from "react";
import { Menu, PanelLeft } from "lucide-react";

interface HeaderProps {
  onToggleMobileSidebar: () => void;
}

export function Header({ onToggleMobileSidebar }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[64px] min-h-[64px] w-full items-center justify-between border-b border-[#E5E5E5] dark:border-border bg-background px-4 backdrop-blur-xs">
      {/* Left: Sidebar Collapse / Menu Toggle Icon matching Figma Screenshot 1 */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileSidebar}
          className="p-1.5 rounded-md text-[#737373] hover:text-[#0A0A0A] hover:bg-muted transition-colors"
          aria-label="Toggle sidebar"
        >
          <PanelLeft className="h-4 w-4 hidden lg:block" />
          <Menu className="h-5 w-5 lg:hidden" />
        </button>
      </div>

      {/* Right Header Area (Clean per Figma screenshot reference 1) */}
      <div className="flex items-center gap-2" />
    </header>
  );
}
