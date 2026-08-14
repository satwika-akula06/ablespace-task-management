"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { api, setAuthToken } from "@/lib/api";
import { useTheme } from "@/lib/themeContext";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { setTheme, setColorMode } = useTheme();

  const handleGuestLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.guestLogin();
      setAuthToken(res.token);
      if (res.user.theme) setTheme(res.user.theme);
      if (res.user.colorMode) setColorMode(res.user.colorMode);
      router.push("/tasks");
    } catch (err: any) {
      setError(err.message || "Failed to log in as guest. Ensure backend is running.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-10 gap-6 transition-colors">
      {/* PYRAMID BRAND HEADER (Figma: Width 1200px max, Height 24px, Gap 8px, Horizontal layout, Center aligned) */}
      <div className="flex w-full max-w-[1200px] h-6 items-center justify-center gap-2">
        {/* Brand Icon Container (24x24px, bg #171717, rounded 6px) */}
        <div className="relative flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#171717] shadow-xs">
          {/* Vector specs: Width 10.66px, Height 13.33px, Top 1.33px, Left 2.67px, Border 1.5px #FAFAFA */}
          <svg
            className="absolute top-[1.33px] left-[2.67px] h-[13.33px] w-[10.66px] text-[#FAFAFA]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4.186 16.202l3.615 4.217a1.6 1.6 0 0 0 2.404 .096l10.29 -10.29a1.6 1.6 0 0 0 -.096 -2.404l-4.217 -3.615a1.6 1.6 0 0 0 -2.404 .096l-10.29 10.29a1.6 1.6 0 0 0 .096 2.404z" />
            <path d="M8.5 7.5l7 7" />
            <path d="M6.5 10.5l7 7" />
          </svg>
        </div>
        {/* Brand Text: "Pyramid" */}
        <span className="text-[14px] font-semibold leading-none tracking-normal text-[#0A0A0A] dark:text-white">
          Pyramid
        </span>
      </div>

      {/* LOGIN CARD CONTAINER (Figma: Width 384px, Height 202px, p-6 (24px), gap-6 (24px), rounded-4xl, border 1px #E5E5E5, bg #FFFFFF, shadow-xs) */}
      <div className="w-[384px] min-h-[202px] rounded-4xl border border-[#E5E5E5] dark:border-border bg-card p-6 shadow-xs flex flex-col gap-6 text-center">
        {/* HEADING + DESCRIPTION CONTAINER (Width 336px, Gap 6px) */}
        <div className="flex w-[336px] flex-col gap-1.5 mx-auto">
          <h1 className="text-[16px] font-semibold tracking-normal text-[#0A0A0A] dark:text-foreground leading-snug">
            Let&apos;s get back on track
          </h1>
          <p className="text-[14px] font-normal text-[#737373] leading-normal">
            Enter your email below to login to your account.
          </p>
        </div>

        {/* Error Alert if Guest Login fails */}
        {error && (
          <div className="rounded-[6px] bg-destructive/10 p-3 text-xs text-destructive font-medium border border-destructive/20 text-left">
            {error}
          </div>
        )}

        {/* BUTTON SECTION (Width 336px, Gap 12px) */}
        <div className="flex w-[336px] flex-col gap-3 mx-auto">
          {/* Continue as Guest Button (Width 336px, Height 36px, gap 6px, rounded-4xl, py-2, px-3, bg #171717, text #FAFAFA, shadow-xs) */}
          <button
            onClick={handleGuestLogin}
            disabled={loading}
            className="flex h-[36px] w-[336px] items-center justify-center gap-[6px] rounded-4xl bg-[#171717] dark:bg-primary px-3 py-2 text-[14px] font-medium text-[#FAFAFA] dark:text-primary-foreground shadow-xs hover:bg-[#171717]/90 dark:hover:bg-primary/90 active:scale-[0.99] transition-all disabled:opacity-50"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#FAFAFA] border-t-transparent" />
                <span>Signing in...</span>
              </div>
            ) : (
              <span>Continue as Guest</span>
            )}
          </button>

          {/* Login with Google Button (Width 336px, Height 36px, gap 6px, rounded-4xl, py-2, px-3, bg #FFFFFF, border 1px #E5E5E5, shadow-xs) */}
          {/* PURELY DECORATIVE: Clicking does ABSOLUTELY NOTHING */}
          <button
            type="button"
            className="flex h-[36px] w-[336px] items-center justify-center gap-[6px] rounded-4xl border border-[#E5E5E5] dark:border-border bg-white dark:bg-card px-3 py-2 text-[14px] font-medium text-[#0A0A0A] dark:text-foreground shadow-xs hover:bg-neutral-50 dark:hover:bg-muted active:scale-[0.99] transition-all"
          >
            {/* Remix Icon / google-fill exact SVG (13.07px x 13.33px, fill #0A0A0A) */}
            <svg className="h-[13.33px] w-[13.07px] fill-[#0A0A0A] dark:fill-foreground" viewBox="0 0 24 24">
              <path d="M12 11.23h9.878c.08.548.122 1.116.122 1.77 0 5.86-3.926 10-10 10-5.523 0-10-4.477-10-10s4.477-10 10-10c2.7 0 4.96.99 6.69 2.61l-2.84 2.76C14.88 7.37 13.58 6.8 12 6.8c-3.75 0-6.8 3.05-6.8 6.8s3.05 6.8 6.8 6.8c3.27 0 5.92-2.11 6.55-5.17H12v-3.96z" />
            </svg>
            <span>Login with Google</span>
          </button>
        </div>

        {/* TERMS / PRIVACY TEXT (Width 384px, Text width 208px, Height 48px, font-sans, Regular 400, size 12px, leading-16px, color #737373, center aligned) */}
        <div className="w-full flex justify-center">
          <p className="w-[208px] h-[48px] text-center text-[12px] font-normal text-[#737373] leading-[16px] tracking-normal">
            By clicking continue, you agree to our{" "}
            <a href="#" className="underline decoration-solid text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground transition-colors">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="underline decoration-solid text-[#737373] hover:text-[#0A0A0A] dark:hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
