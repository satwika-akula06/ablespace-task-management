"use client";

import React from "react";
import { AppShell } from "@/components/layout/AppShell";

export default function TasksPage() {
  return (
    <AppShell>
      <div className="flex flex-col gap-6">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-xs">
          <h2 className="text-lg font-semibold text-foreground">Tasks Workspace Shell</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Application shell and navigation ready for Task Board and List views (Milestones 3 & 4).
          </p>
        </div>
      </div>
    </AppShell>
  );
}
