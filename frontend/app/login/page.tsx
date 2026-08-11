"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { api, setAuthToken } from "@/lib/api";
import { useTheme } from "@/lib/themeContext";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [googleNotice, setGoogleNotice] = useState(false);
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

  const handleGoogleClick = () => {
    setGoogleNotice(true);
    setTimeout(() => setGoogleNotice(false), 4000);
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background px-4 py-12 transition-colors">
      <div className="w-full max-w-md space-y-6 rounded-2xl border border-border bg-card p-8 shadow-lg text-center">
        {/* Brand Logo / Icon */}
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <svg
            className="h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2L2 22h20L12 2z" />
            <path d="M12 6l6.5 13H5.5L12 6z" />
          </svg>
        </div>

        {/* Heading & Subtitle matching Figma */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Let&apos;s get back on track
          </h1>
          <p className="text-sm text-muted-foreground">
            Enter your email below to login to your account.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="rounded-lg bg-destructive/10 p-3 text-xs text-destructive font-medium border border-destructive/20">
            {error}
          </div>
        )}

        {/* Google OAuth Notice Banner */}
        {googleNotice && (
          <div className="rounded-lg bg-amber-500/10 p-3 text-xs text-amber-600 dark:text-amber-400 font-medium border border-amber-500/20 animate-in fade-in">
            Google OAuth is disabled for demo. Please click <strong>Continue as Guest</strong>.
          </div>
        )}

        {/* Action Buttons Container */}
        <div className="space-y-3 pt-2">
          {/* Functional Guest Login Button */}
          <button
            onClick={handleGuestLogin}
            disabled={loading}
            className="flex w-full items-center justify-center rounded-xl bg-foreground px-4 py-3 text-sm font-semibold text-background hover:opacity-90 active:scale-[0.99] transition-all shadow-sm disabled:opacity-50"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                <span>Signing in...</span>
              </div>
            ) : (
              <span>Continue as Guest</span>
            )}
          </button>

          {/* Decorative Google Login Button */}
          <button
            onClick={handleGoogleClick}
            type="button"
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground hover:bg-muted active:scale-[0.99] transition-all shadow-xs"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Login with Google</span>
          </button>
        </div>

        {/* Footer Legal Terms matching Figma */}
        <p className="px-4 text-xs text-muted-foreground leading-relaxed pt-4">
          By clicking continue, you agree to our{" "}
          <a href="#" className="underline hover:text-foreground transition-colors">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="underline hover:text-foreground transition-colors">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </div>
  );
}
