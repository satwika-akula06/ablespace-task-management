"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Sun, Moon, Palette, Settings, ChevronRight, Check } from "lucide-react";
import { useTheme } from "@/lib/themeContext";
import { User, ColorMode } from "@/types";
import { cn } from "@/lib/utils";

interface ProfilePopoverProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
}

const COLOR_OPTIONS: { id: ColorMode; label: string; hex: string }[] = [
  { id: "amber", label: "Amber", hex: "#D97706" },
  { id: "blue", label: "Blue", hex: "#9333EA" },
  { id: "pink", label: "Pink", hex: "#DB2777" },
  { id: "rose", label: "Rose", hex: "#E11D48" },
  { id: "emerald", label: "Emerald", hex: "#059669" },
  { id: "black", label: "Black", hex: "#171717" },
];

export function ProfilePopover({ user, isOpen, onClose }: ProfilePopoverProps) {
  const popoverRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { theme, setTheme, colorMode, setColorMode } = useTheme();
  const [activeSubmenu, setActiveSubmenu] = useState<"none" | "theme" | "color">("none");

  // Handle outside clicks to close profile menu & submenus
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        onClose();
        setActiveSubmenu("none");
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeColorHex =
    COLOR_OPTIONS.find((c) => c.id === colorMode)?.hex || "#9333EA";

  const handleGoToSettings = () => {
    onClose();
    setActiveSubmenu("none");
    router.push("/profile");
  };

  return (
    <div
      ref={popoverRef}
      className="absolute left-2 top-14 z-50 flex flex-col gap-1 rounded-md border border-black/5 dark:border-border bg-white dark:bg-card p-2 shadow-md transition-all animate-in fade-in-50 zoom-in-95"
    >
      {/* 1. PARENT PROFILE DROPDOWN CONTAINER (Figma specs: Width 240px, Height ~266px, border 1px #E5E5E5) */}
      <div className="flex w-[240px] flex-col gap-2 p-2">
        {/* User Info Header (Avatar, Dexter name, Dexter@gmail.com email) */}
        <div className="flex flex-col items-center gap-1.5 pb-2 text-center border-b border-[#E5E5E5] dark:border-border">
          <img
            src={
              user?.avatar ||
              "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
            }
            alt={user?.name || "Dexter"}
            className="h-10 w-10 rounded-full object-cover ring-1 ring-border"
          />
          <div className="flex flex-col items-center">
            <span className="text-[14px] font-semibold text-[#0A0A0A] dark:text-foreground">
              {user?.name || "Dexter"}
            </span>
            <span className="text-[12px] font-normal text-[#737373]">
              {user?.email || "Dexter@gmail.com"}
            </span>
          </div>
        </div>

        {/* Menu Items Stack */}
        <div className="flex flex-col gap-0.5">
          {/* Change Theme Item (Opens adjacent nested Theme submenu) */}
          <button
            type="button"
            onClick={() =>
              setActiveSubmenu((prev) => (prev === "theme" ? "none" : "theme"))
            }
            onMouseEnter={() => setActiveSubmenu("theme")}
            className="flex h-[36px] w-full items-center justify-between rounded-md px-3 py-2 text-[13px] font-medium text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground hover:bg-[#FAFAFA] dark:hover:bg-muted transition-colors group"
          >
            <div className="flex items-center gap-2.5">
              <Sun className="h-4 w-4 text-[#737373] group-hover:text-[#0A0A0A] dark:group-hover:text-foreground transition-colors" />
              <span>Change Theme</span>
            </div>
            <ChevronRight className="h-4 w-4 text-[#737373] group-hover:text-[#0A0A0A] dark:group-hover:text-foreground transition-colors" />
          </button>

          {/* Color Mode Item (Displays selected color indicator box beside text!) */}
          <button
            type="button"
            onClick={() =>
              setActiveSubmenu((prev) => (prev === "color" ? "none" : "color"))
            }
            onMouseEnter={() => setActiveSubmenu("color")}
            className="flex h-[36px] w-full items-center justify-between rounded-md px-3 py-2 text-[13px] font-medium text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground hover:bg-[#FAFAFA] dark:hover:bg-muted transition-colors group"
          >
            <div className="flex items-center gap-2.5">
              {/* Selected Color Indicator Square (Figma requirement 4) */}
              <div
                className="h-4 w-4 rounded-[3px] shadow-xs shrink-0"
                style={{ backgroundColor: activeColorHex }}
              />
              <span>Color Mode</span>
            </div>
            <ChevronRight className="h-4 w-4 text-[#737373] group-hover:text-[#0A0A0A] dark:group-hover:text-foreground transition-colors" />
          </button>

          {/* Settings Item (Navigates to Settings/Profile page /profile) */}
          <button
            type="button"
            onClick={handleGoToSettings}
            className="flex h-[36px] w-full items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground hover:bg-[#FAFAFA] dark:hover:bg-muted transition-colors group"
          >
            <Settings className="h-4 w-4 text-[#737373] group-hover:text-[#0A0A0A] dark:group-hover:text-foreground transition-colors" />
            <span>Settings</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. CHANGE THEME SUBMENU */}
      {/* ========================================================================= */}
      {activeSubmenu === "theme" && (
        <div
          onMouseLeave={() => setActiveSubmenu("none")}
          className="absolute left-[calc(100%+8px)] top-20 z-50 flex w-[192px] h-[121px] flex-col rounded-md border border-black/5 dark:border-border bg-white dark:bg-card p-2 shadow-md animate-in fade-in-50 zoom-in-95"
        >
          <div className="px-3 py-1 text-[12px] font-medium text-[#737373]">
            Theme
          </div>

          <button
            type="button"
            onClick={() => setTheme("light")}
            className={cn(
              "flex h-[36px] w-full items-center justify-between rounded-md px-3 py-2 text-[13px] font-medium transition-colors",
              theme === "light"
                ? "bg-[#FAFAFA] dark:bg-muted text-[#0A0A0A] dark:text-foreground font-semibold"
                : "text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground hover:bg-[#FAFAFA] dark:hover:bg-muted/50"
            )}
          >
            <div className="flex items-center gap-2.5">
              <Sun className="h-4 w-4 text-[#737373]" />
              <span>Light</span>
            </div>
            {theme === "light" && (
              <Check className="h-4 w-4 text-[#0A0A0A] dark:text-foreground stroke-[2.5]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setTheme("dark")}
            className={cn(
              "flex h-[36px] w-full items-center justify-between rounded-md px-3 py-2 text-[13px] font-medium transition-colors",
              theme === "dark"
                ? "bg-[#FAFAFA] dark:bg-muted text-[#0A0A0A] dark:text-foreground font-semibold"
                : "text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground hover:bg-[#FAFAFA] dark:hover:bg-muted/50"
            )}
          >
            <div className="flex items-center gap-2.5">
              <Moon className="h-4 w-4 text-[#737373]" />
              <span>Dark</span>
            </div>
            {theme === "dark" && (
              <Check className="h-4 w-4 text-[#0A0A0A] dark:text-foreground stroke-[2.5]" />
            )}
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. COLOR MODE SUBMENU */}
      {/* ========================================================================= */}
      {activeSubmenu === "color" && (
        <div
          onMouseLeave={() => setActiveSubmenu("none")}
          className="absolute left-[calc(100%+8px)] top-28 z-50 flex w-[192px] min-w-[192px] flex-col rounded-md border border-black/5 dark:border-border bg-white dark:bg-card p-2 shadow-md animate-in fade-in-50 zoom-in-95"
        >
          <div className="w-[156px] h-[16px] px-3 py-1 text-[12px] font-medium text-[#737373] flex items-center leading-none">
            Color Mode
          </div>

          <div className="flex flex-col gap-0.5 mt-1">
            {COLOR_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setColorMode(opt.id)}
                className={cn(
                  "flex h-[36px] w-[180px] items-center justify-between rounded-md px-3 py-2 text-[13px] font-medium transition-colors",
                  colorMode === opt.id
                    ? "bg-[#FAFAFA] dark:bg-muted text-[#0A0A0A] dark:text-foreground font-semibold"
                    : "text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground hover:bg-[#FAFAFA] dark:hover:bg-muted/50"
                )}
              >
                <div className="flex items-center gap-[10px]">
                  <div
                    className="h-4 w-4 rounded-[3px] shadow-xs shrink-0"
                    style={{ backgroundColor: opt.hex }}
                  />
                  <span>{opt.label}</span>
                </div>
                {colorMode === opt.id && (
                  <Check className="h-4 w-4 text-[#0A0A0A] dark:text-foreground stroke-[2.5]" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
