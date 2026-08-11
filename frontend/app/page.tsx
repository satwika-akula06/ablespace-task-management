"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("ablespace_token");
    if (token) {
      router.replace("/tasks");
    } else {
      router.replace("/login");
    }
  }, [router]);

  return (
    <div className="flex h-screen w-full items-center justify-center bg-background text-muted-foreground">
      <div className="animate-pulse">Loading AbleSpace Workspace...</div>
    </div>
  );
}
