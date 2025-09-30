"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function PopupAd() {
  const [isMounted, setIsMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const hasOpenedRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setIsMounted(true);

    const openTimer = window.setTimeout(() => setIsOpen(true), 1000);

    return () => {
      window.clearTimeout(openTimer);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      hasOpenedRef.current = true;
      return;
    }

    if (!hasOpenedRef.current) {
      return;
    }

    closeTimerRef.current = window.setTimeout(() => {
      setIsMounted(false);
      closeTimerRef.current = null;
    }, 300);

    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [isOpen]);

  if (!isMounted) {
    return null;
  }

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="pointer-events-none fixed bottom-6 right-4 z-50 flex justify-end sm:right-6">
      <div
        className={`pointer-events-auto relative w-[min(90vw,320px)] transform rounded-2xl border border-black/10 bg-white shadow-2xl shadow-black/20 transition-all duration-300 ease-out will-change-transform ${
          isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <button
          type="button"
          aria-label="닫기"
          onClick={handleClose}
          className="absolute right-2 top-2 z-10 rounded-full bg-black/70 px-2 py-1 text-xs font-semibold text-white shadow-sm transition hover:bg-black/90"
        >
          닫기
        </button>
        <div className="relative h-full w-full overflow-hidden rounded-2xl">
          <Image
            src="/popup.png"
            alt="이벤트 팝업"
            width={320}
            height={400}
            className="h-auto w-full"
            priority
          />
        </div>
      </div>
    </div>
  );
}
