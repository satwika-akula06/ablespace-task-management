"use client";

import React from "react";
import { Menu, Search, SlidersHorizontal, Plus } from "lucide-react";
import { usePathname } from "next/navigation";

interface HeaderProps {
  onToggleMobileSidebar: () => void;
  onAddTaskClick?: () => void;
  onToggleFieldsMenu?: () => void;
}

export function Header({
  onToggleMobileSidebar,
  onAddTaskClick,
  onToggleFieldsMenu,
}: HeaderProps) {
  const pathname = usePathname();

  const getPageTitle = () => {
    if (pathname.startsWith("/tasks")) return "Tasks";
    if (pathname.startsWith("/projects")) return "Projects";
    if (pathname.startsWith("/profile")) return "Profile Settings";
    return "Workspace";
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border bg-background/95 px-4 lg:px-8 backdrop-blur-xs">
      {/* Left: Mobile Toggle & Page Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileSidebar}
          className="lg:hidden p-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          {getPageTitle()}
        </h1>
      </div>

      {/* Right Actions Toolbar */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Search Trigger Icon */}
        <button
          className="p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          title="Search tasks"
        >
          <Search className="h-4 w-4" />
        </button>

        {/* Fields Menu Dropdown Toggle Button */}
        {pathname.startsWith("/tasks") && (
          <button
            onClick={onToggleFieldsMenu}
            className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-xs sm:text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span className="hidden sm:inline">Fields</span>
          </button>
        )}

        {/* Add Task Primary Action Button */}
        {pathname.startsWith("/tasks") && (
          <button
            onClick={onAddTaskClick}
            className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs sm:text-sm font-medium text-primary-foreground hover:bg-primary/90 shadow-xs transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Add Task</span>
          </button>
        )}
      </div>
    </header>
  );
}
