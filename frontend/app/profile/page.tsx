"use client";

import React, { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Pencil } from "lucide-react";
import { api } from "@/lib/api";
import { User } from "@/types";

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    async function loadUser() {
      try {
        const me = await api.getMe();
        setUser(me);
      } catch (err) {
        console.error("Failed to load user profile:", err);
      }
    }
    loadUser();
  }, []);

  return (
    <AppShell>
      {/* Outer Container (Max width 1024px, centered 640px middle area matching Figma screenshots 1-5) */}
      <div className="flex w-full max-w-[1024px] min-h-screen flex-col items-center bg-white dark:bg-background py-8 px-4 transition-colors">
        <div className="flex w-full max-w-[640px] flex-col gap-6">
          {/* 1. PROFILE HEADING (Width 640px, Height 32px, text-2xl 24px, font-medium 500, #171717) */}
          <div className="flex h-[32px] w-full items-center">
            <h1 className="text-[24px] font-medium leading-none text-[#171717] dark:text-foreground">
              Profile
            </h1>
          </div>

          {/* 2. PROFILE INFORMATION CARD (Single 640px container, rounded-lg, 5 list items with horizontal dividers) */}
          <div className="flex w-full flex-col rounded-lg border border-[#E5E5E5] dark:border-border bg-white dark:bg-card shadow-xs overflow-hidden">
            {/* ROW 1: PROFILE PICTURE (Width 638px, Height 82px, min-h 60px, rounded-t-lg, 32x32 circular image.png) */}
            <div className="flex h-[82px] min-h-[60px] w-full items-center justify-between border-b border-[#E5E5E5] dark:border-border px-6 py-4">
              <span className="text-[14px] font-medium text-[#171717] dark:text-foreground">
                Profile picture
              </span>
              <img
                src={
                  user?.avatar ||
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                }
                alt={user?.name || "Dexter profile picture"}
                className="h-8 w-8 rounded-full object-cover ring-1 ring-border bg-[#F5F5F5] shrink-0"
              />
            </div>

            {/* ROW 2: EMAIL (Width 638px, Height 60px, min-h 60px, dexter@gmail.com + pencil icon) */}
            <div className="flex h-[60px] min-h-[60px] w-full items-center justify-between border-b border-[#E5E5E5] dark:border-border px-6 py-4">
              <span className="text-[14px] font-medium text-[#171717] dark:text-foreground">
                Email
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[14px] font-normal text-[#171717] dark:text-foreground">
                  {user?.email || "dexter@gmail.com"}
                </span>
                <button
                  type="button"
                  className="text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground transition-colors"
                  title="Edit email"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* ROW 3: FULL NAME (Width 638px, Height 84px, min-h 60px, muted field containing "Dexter") */}
            <div className="flex h-[84px] min-h-[60px] w-full items-center justify-between border-b border-[#E5E5E5] dark:border-border px-6 py-4">
              <span className="text-[14px] font-medium text-[#171717] dark:text-foreground">
                Full name
              </span>
              <div className="flex h-[36px] min-w-[200px] items-center rounded-md bg-[#F5F5F5] dark:bg-muted/60 px-3 text-[14px] font-medium text-[#171717] dark:text-foreground">
                {user?.name || "Dexter"}
              </div>
            </div>

            {/* ROW 4: TITLE (Width 638px, Height 84px, min-h 60px, helper text + muted field containing "Designer") */}
            <div className="flex h-[84px] min-h-[60px] w-full items-center justify-between border-b border-[#E5E5E5] dark:border-border px-6 py-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-[14px] font-medium text-[#171717] dark:text-foreground">
                  Title
                </span>
                <span className="text-[12px] font-normal text-[#737373]">
                  Your job title or role
                </span>
              </div>
              <div className="flex h-[36px] min-w-[200px] items-center rounded-md bg-[#F5F5F5] dark:bg-muted/60 px-3 text-[14px] font-medium text-[#171717] dark:text-foreground">
                {user?.title || "Designer"}
              </div>
            </div>

            {/* ROW 5: USERNAME (Width 638px, Height 84px, min-h 60px, rounded-b-lg, helper text + muted field "Dexuser") */}
            <div className="flex h-[84px] min-h-[60px] w-full items-center justify-between px-6 py-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-[14px] font-medium text-[#171717] dark:text-foreground">
                  Username
                </span>
                <span className="text-[12px] font-normal text-[#737373]">
                  One word, like a nickname or first name
                </span>
              </div>
              <div className="flex h-[36px] min-w-[200px] items-center rounded-md bg-[#F5F5F5] dark:bg-muted/60 px-3 text-[14px] font-medium text-[#171717] dark:text-foreground">
                {user?.username || "Dexuser"}
              </div>
            </div>
          </div>

          {/* 3. WORKSPACE ACCESS SECTION (Heading + 640px card with Leave Workspace button) */}
          <div className="flex w-full flex-col gap-3 pt-2">
            <h2 className="text-[16px] font-semibold text-[#171717] dark:text-foreground">
              Workspace access
            </h2>

            <div className="flex h-[82px] w-full items-center justify-between rounded-lg border border-[#E5E5E5] dark:border-border bg-white dark:bg-card px-6 py-4 shadow-xs">
              <span className="text-[14px] font-normal text-[#737373]">
                Remove yourself from the workspace
              </span>
              <button
                type="button"
                className="rounded-md bg-rose-50 dark:bg-rose-950/40 px-3.5 py-1.5 text-[13px] font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors"
              >
                Leave Workspace
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
