"use client";

import React, { useState, useEffect, useRef } from "react";
import { List, Grid2x2, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface FieldItem {
  id: string;
  label: string;
  checked: boolean;
}

interface FieldsPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  viewMode?: "board" | "list";
  onViewModeChange?: (mode: "board" | "list") => void;
}

export function FieldsPopover({
  isOpen,
  onClose,
  viewMode = "board",
  onViewModeChange,
}: FieldsPopoverProps) {
  const popoverRef = useRef<HTMLDivElement>(null);
  const [activeViewMode, setActiveViewMode] = useState<"board" | "list">(viewMode);

  // 7 Field Options matching Figma Screenshot 1 & 2
  const [fields, setFields] = useState<FieldItem[]>([
    { id: "priority", label: "Priority", checked: false },
    { id: "members-1", label: "Members", checked: true },
    { id: "due-date", label: "Due Date", checked: false },
    { id: "members-2", label: "Members", checked: true },
    { id: "labels", label: "Labels", checked: false },
    { id: "status", label: "Status", checked: false },
    { id: "reporter", label: "Reporter", checked: false },
  ]);

  // Handle outside clicks to close popover
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        onClose();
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

  const handleToggleView = (mode: "board" | "list") => {
    setActiveViewMode(mode);
    if (onViewModeChange) onViewModeChange(mode);
  };

  const handleToggleField = (id: string) => {
    setFields((prev) =>
      prev.map((field) =>
        field.id === id ? { ...field, checked: !field.checked } : field
      )
    );
  };

  return (
    <div
      ref={popoverRef}
      className="absolute right-0 top-[calc(100%+8px)] z-50 flex w-[299px] flex-col gap-4 rounded-xl border border-[#E5E5E5] dark:border-border bg-white dark:bg-card p-4 shadow-lg transition-all animate-in fade-in-50 zoom-in-95"
    >
      {/* 1. LIST / BOARD TOGGLE (Figma Screenshot 3: Width 267px, Height 36px) */}
      <div className="flex w-[267px] h-[36px] items-center mx-auto">
        {/* List Toggle Button */}
        <button
          type="button"
          onClick={() => handleToggleView("list")}
          className={cn(
            "flex h-[36px] w-[133.5px] items-center justify-center gap-1 rounded-tl-md rounded-bl-md px-3 py-[10px] text-[13px] font-medium transition-colors border border-[#E5E5E5] dark:border-border",
            activeViewMode === "list"
              ? "bg-[#F5F5F5] dark:bg-muted text-[#0A0A0A] dark:text-foreground font-semibold"
              : "bg-white dark:bg-card text-[#737373] hover:bg-neutral-50 dark:hover:bg-muted/50"
          )}
        >
          <List className="h-4 w-4" />
          <span>List</span>
        </button>

        {/* Board Toggle Button */}
        <button
          type="button"
          onClick={() => handleToggleView("board")}
          className={cn(
            "flex h-[36px] w-[133.5px] items-center justify-center gap-1 rounded-tr-md rounded-br-md px-3 py-[10px] text-[13px] font-medium transition-colors border-t border-r border-b border-[#E5E5E5] dark:border-border -ml-[1px]",
            activeViewMode === "board"
              ? "bg-[#F5F5F5] dark:bg-muted text-[#0A0A0A] dark:text-foreground font-semibold"
              : "bg-white dark:bg-card text-[#737373] hover:bg-neutral-50 dark:hover:bg-muted/50"
          )}
        >
          <Grid2x2 className="h-4 w-4" />
          <span>Board</span>
        </button>
      </div>

      {/* 2. FIELD ROWS CONTAINER (Figma Screenshot 2 & 4: Width 267px, 7 Field rows) */}
      <div className="flex w-[267px] flex-col mx-auto">
        {fields.map((field) => (
          <div
            key={field.id}
            onClick={() => handleToggleField(field.id)}
            className="flex h-[32px] min-h-[32px] w-[267px] items-center justify-between px-1 py-2 cursor-pointer rounded-md hover:bg-neutral-50 dark:hover:bg-muted/50 transition-colors"
          >
            {/* Left Content (Label Container: Width 80px, Min-width 80px, Height 16px) */}
            <div className="flex h-[16px] w-[80px] min-w-[80px] items-center">
              <span className="text-[13px] font-normal text-[#0A0A0A] dark:text-foreground">
                {field.label}
              </span>
            </div>

            {/* Right Content (Checkbox Wrapper: Width 187px, Height 16px, aligned right) */}
            <div className="flex h-[16px] w-[187px] items-center justify-end">
              {/* Checkbox (Figma Screenshot 5: 16px x 16px, rounded-[4px]) */}
              <div
                className={cn(
                  "flex h-4 w-4 items-center justify-center rounded-[4px] transition-colors border",
                  field.checked
                    ? "bg-[#171717] dark:bg-primary border-[#171717] dark:border-primary text-white"
                    : "bg-white dark:bg-card border-[#E5E5E5] dark:border-border"
                )}
              >
                {field.checked && <Check className="h-3 w-3 stroke-[3]" />}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
