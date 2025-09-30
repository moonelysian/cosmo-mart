"use client";

import { useEffect, useRef, useState } from "react";

export function SalePopup() {
  const [isMounted, setIsMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<"light" | "dark">("dark");
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setIsMounted(true);
    const openTimer = window.setTimeout(() => setIsOpen(true), 120);

    return () => {
      window.clearTimeout(openTimer);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    const attr = document.documentElement.getAttribute("data-theme");
    setCurrentTheme(attr === "light" ? "light" : "dark");

    const handleThemeChange = (event: Event) => {
      const detail = (event as CustomEvent<"light" | "dark">).detail;
      if (detail === "light" || detail === "dark") {
        setCurrentTheme(detail);
      }
    };

    window.addEventListener("theme-change", handleThemeChange as EventListener);

    return () => {
      window.removeEventListener(
        "theme-change",
        handleThemeChange as EventListener
      );
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      return;
    }

    if (!isMounted) {
      return;
    }

    closeTimerRef.current = window.setTimeout(() => {
      setIsMounted(false);
      closeTimerRef.current = null;
    }, 250);

    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [isMounted, isOpen]);

  if (!isMounted) {
    return null;
  }

  const isLightTheme = currentTheme === "light";

  const handleClose = () => {
    if (isLightTheme && typeof window !== "undefined") {
      window.localStorage.setItem("help-called", "true");
      window.dispatchEvent(new CustomEvent("help-called"));
    }

    setIsOpen(false);
  };
  const containerClasses = isLightTheme
    ? "border-red-400/60 bg-white/95 text-red-500 shadow-[0_20px_45px_-25px_rgba(248,113,113,0.8)]"
    : "border-yellow-400/70 bg-neutral-900/95 text-yellow-200 shadow-[0_25px_45px_-25px_rgba(250,204,21,0.9)]";

  return (
    <div className="pointer-events-none fixed bottom-8 right-6 z-50 flex justify-end">
      <div
        className={`pointer-events-auto flex w-[min(320px,90vw)] flex-col gap-3 rounded-3xl border px-5 py-4 text-center transition-all duration-300 ease-out ${
          containerClasses
        } ${
          isOpen ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
        }`}
      >
        {isLightTheme ? (
          <>
            <p className="text-lg font-extrabold tracking-wide text-red-500">
              재난관리국이 도움
            </p>
            <p className="text-xs font-semibold text-red-400/80">
              지금 즉시 응답하지 않으면 이상현상이 지속될 수 있습니다.
            </p>
          </>
        ) : (
          <>
            <p className="text-lg font-extrabold uppercase tracking-wider text-yellow-300">
              *재단장 기념 할인 행사!*
            </p>
            <p className="text-base font-bold text-yellow-200">놀랍다 가격!</p>
          </>
        )}
        <button
          type="button"
          onClick={handleClose}
          className={`pointer-events-auto self-center rounded-full border px-3 py-1 text-xs font-semibold transition ${
            isLightTheme
              ? "border-red-400/70 text-red-500 hover:bg-red-100/30"
              : "border-yellow-400/60 text-yellow-200 hover:bg-yellow-400/20"
          }`}
        >
          {isLightTheme ? "도움!" : "닫기"}
        </button>
      </div>
    </div>
  );
}
