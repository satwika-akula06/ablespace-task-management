"use client";

import React from "react";
import { AppShell } from "@/components/layout/AppShell";

export default function ProjectsPage() {
  return (
    <AppShell>
      <div className="flex flex-col gap-6">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-xs">
          <h2 className="text-lg font-semibold text-foreground">Projects Shell</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Projects workspace ready for Milestone 7.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
