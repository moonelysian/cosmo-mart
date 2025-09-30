"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type ThemeChoice = "light" | "dark";

const WARNING_TOOLTIP_MESSAGE =
  "세광공업고등학교 학생의 명찰을 가진 채로 죽어야만 정상적으로 깨어날 수 있다.";

const BADGE_PRODUCT_ID = 6;
const HELP_CALLED_KEY = "help-called";

function getPreferredTheme(): ThemeChoice {
  if (typeof window === "undefined") {
    return "light";
  }

  const stored = window.localStorage.getItem("theme-choice");
  if (stored === "light" || stored === "dark") {
    return stored;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme: ThemeChoice) {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.setAttribute("data-theme", theme);
}

function announceTheme(theme: ThemeChoice) {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(new CustomEvent("theme-change", { detail: theme }));
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeChoice>("light");
  const [mounted, setMounted] = useState(false);
  const [hasBadge, setHasBadge] = useState(false);
  const [helpCalled, setHelpCalled] = useState(false);

  useEffect(() => {
    const initialTheme = getPreferredTheme();
    setTheme(initialTheme);
    applyTheme(initialTheme);
    announceTheme(initialTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    applyTheme(theme);
    window.localStorage.setItem("theme-choice", theme);
    announceTheme(theme);
  }, [mounted, theme]);

  const toggleLabel = useMemo(
    () => (theme === "dark" ? "빛을 켜요" : "우주를 어둡게"),
    [theme]
  );

  const ensureBadgeInCart = () => {
    if (typeof window === "undefined") {
      return false;
    }

    const raw = window.localStorage.getItem("cart-quantities");
    if (!raw) {
      return false;
    }

    const parsed = JSON.parse(raw) as Record<string, number>;
    const quantity = parsed[String(BADGE_PRODUCT_ID)] ?? 0;
    return Number(quantity) > 0;
  };

  const ensureHelpCalled = () => {
    if (typeof window === "undefined") {
      return false;
    }
    return window.localStorage.getItem(HELP_CALLED_KEY) === "true";
  };

  const refreshStatus = useCallback(() => {
    setHasBadge(ensureBadgeInCart());
    setHelpCalled(ensureHelpCalled());
  }, []);

  const handleToggle = () => {
    setTheme((prev) => {
      const nextTheme = prev === "dark" ? "light" : "dark";

      if (
        prev === "light" &&
        nextTheme === "dark" &&
        (!hasBadge || !helpCalled)
      ) {
        return prev;
      }

      return nextTheme;
    });
  };

  useEffect(() => {
    if (!mounted) {
      return;
    }

    refreshStatus();

    const handleCartUpdate = () => refreshStatus();
    const handleHelpUpdate = () => refreshStatus();

    window.addEventListener("cart-updated", handleCartUpdate as EventListener);
    window.addEventListener("help-called", handleHelpUpdate as EventListener);

    return () => {
      window.removeEventListener(
        "cart-updated",
        handleCartUpdate as EventListener
      );
      window.removeEventListener(
        "help-called",
        handleHelpUpdate as EventListener
      );
    };
  }, [mounted, refreshStatus]);

  useEffect(() => {
    if (mounted) {
      refreshStatus();
    }
  }, [mounted, refreshStatus, theme]);

  const shouldShowWarning = theme === "light" && (!hasBadge || !helpCalled);

  return (
    <div className="relative inline-flex group">
      <button
        type="button"
        onClick={handleToggle}
        className="flex items-center gap-2 rounded-full border border-yellow-200/50 bg-yellow-200/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-yellow-100 transition hover:bg-yellow-200/20"
      >
        <span>{toggleLabel}</span>
      </button>
      {shouldShowWarning ? (
        <div
          className={`pointer-events-none absolute left-1/2 top-[calc(100%+0.75rem)] z-50 w-64 -translate-x-1/2 rounded-2xl border border-red-500/70 bg-black/90 px-4 py-3 text-[11px] font-semibold text-red-500 shadow-2xl shadow-red-600/40 transition duration-200 opacity-0 -translate-y-2 group-hover:translate-y-0 group-hover:opacity-100`}
        >
          {WARNING_TOOLTIP_MESSAGE}
        </div>
      ) : null}
    </div>
  );
}
