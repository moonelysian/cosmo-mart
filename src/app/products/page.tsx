"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { SalePopup } from "@/components/SalePopup";
import { ThemeToggle } from "@/components/ThemeToggle";

const coreProducts = [
  {
    id: 1,
    name: "해피메이커",
    price: 27999999,
    description: "행복을 즉시 충전하는 미지의 장치",
  },
  {
    id: 2,
    name: "노스텔지어 캔디",
    price: 12999999,
    description: "어릴 적 기억을 입안 가득 퍼지게 하는 달콤한 캔디",
  },
  {
    id: 3,
    name: "포장지 12B357나",
    price: 9999999,
    description: "포장만 해도 선물이 완성되는 신비한 포장지",
  },
  {
    id: 4,
    name: "네크로노미콘",
    price: 49999999,
    description: "금지된 주문이 가득한 고대의 서책",
  },
  {
    id: 5,
    name: "우리가 도움!",
    price: 66666666,
    description: "모든 문제를 해결해 준다는 전설의 서비스",
  },
];

const lightModeProduct = {
  id: 6,
  name: "세광공업고등학교 학생의 명찰",
  price: 89999999,
  description: "졸업식의 비밀을 간직한 명찰",
};

const allProducts = [...coreProducts, lightModeProduct];

export default function ProductsPage() {
  const [cartQuantities, setCartQuantities] = useState<Record<number, number>>(
    {}
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<"light" | "dark">("light");

  const handleAddToCart = (productId: number) => {
    setCartQuantities((prev) => ({
      ...prev,
      [productId]: (prev[productId] ?? 0) + 1,
    }));
    setIsCartOpen(true);
  };

  const cartItems = useMemo(
    () =>
      allProducts
        .map((product) => ({
          product,
          quantity: cartQuantities[product.id] ?? 0,
        }))
        .filter(({ quantity }) => quantity > 0),
    [cartQuantities]
  );

  const cartTotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, { product, quantity }) => sum + product.price * quantity,
        0
      ),
    [cartItems]
  );

  const totalItems = useMemo(
    () => cartItems.reduce((sum, { quantity }) => sum + quantity, 0),
    [cartItems]
  );

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const stored = window.localStorage.getItem("cart-quantities");
    if (stored) {
      const parsed = JSON.parse(stored) as Record<string, number>;
      const normalized: Record<number, number> = {};

      Object.entries(parsed).forEach(([key, value]) => {
        const numericKey = Number(key);
        if (!Number.isNaN(numericKey)) {
          normalized[numericKey] = value;
        }
      });

      setCartQuantities(normalized);
    }
  }, []);

  const hasDispatchedAfterHydrate = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(
      "cart-quantities",
      JSON.stringify(cartQuantities)
    );

    if (hasDispatchedAfterHydrate.current) {
      window.dispatchEvent(new CustomEvent("cart-updated"));
    } else {
      hasDispatchedAfterHydrate.current = true;
    }
  }, [cartQuantities]);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    const attr = document.documentElement.getAttribute("data-theme");
    setCurrentTheme(attr === "dark" ? "dark" : "light");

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

  const lightModeMessage = `검은 그늘 속에서.txt\n\n\n이 모든 건 우리의 졸업식날 일어났다.\n\n₩ub124₩uac00₩u0020₩uc774₩u0020₩uae00₩uc744₩u0020₩uc77d₩ub294₩ub2e4₩ub294₩u0020₩uac74₩u0020₩ud3b8₩ubc95₩uc744₩u0020₩uc4f0₩uace0₩u0020₩uc788₩ub2e4₩ub294₩u0020₩ub73b₩uc774₩ub2e4₩u002e₩u0020Wuac10₩ud788₩u0020Wuc55e₩uc73c₩ub85c₩u0020₩uc77c₩uc5b4₩ub0a0₩u0020₩uc77c₩uc744Wu0020₩uc5ff₩ubcf4₩ub824Wuace0₩u0020₩ud55c₩u0020₩ub300₩uac00₩ub97c₩u0020₩uce58₩ub97c₩u0020₩uac83₩uc774₩ub2e4₩u002e₩u0020₩ubc18₩ub4dc₩uc2dc₩u002e[13]\n\n파일을 열 수 없습니다.`;

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <div className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-16">
        <header className="relative grid grid-cols-[auto_1fr_auto_auto] items-center gap-4 rounded-3xl border border-violet-500/30 bg-violet-950/40 px-6 py-4 text-white shadow-[0_18px_40px_-18px_rgba(109,40,217,0.6)]">
          <Link
            href="/"
            className="rounded-full border border-green-300/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-green-200 transition hover:bg-white/10"
          >
            Home
          </Link>
          <h1 className="text-center text-2xl font-extrabold text-yellow-200 drop-shadow">
            우주쇼핑몰
          </h1>
          <div className="justify-self-end">
            <ThemeToggle />
          </div>
          <div className="relative justify-self-end">
            <button
              type="button"
              onClick={() => setIsCartOpen((prev) => !prev)}
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                totalItems > 0
                  ? "border-yellow-300/70 bg-yellow-400/20 text-yellow-100 hover:bg-yellow-400/30"
                  : "border-white/30 bg-white/10 text-white/70 hover:bg-white/20"
              }`}
            >
              <span>장바구니</span>
              <span className="rounded-full bg-black/40 px-2 py-0.5 text-xs font-bold">
                {totalItems}
              </span>
              <span className="text-xs text-white/70">
                ₩{cartTotal.toLocaleString()}
              </span>
            </button>
            {isCartOpen && (
              <div className="absolute z-[1] right-0 top-[calc(100%+0.75rem)] w-72 rounded-3xl border border-white/20 bg-slate-900/95 p-4 text-sm shadow-2xl shadow-black/50">
                <h2 className="text-base font-semibold text-yellow-200">
                  장바구니
                </h2>
                {cartItems.length === 0 ? (
                  <p className="mt-3 text-xs text-white/70">
                    상품이 없다! 우리에게 도움을!
                  </p>
                ) : (
                  <div className="mt-3 space-y-2">
                    <ul className="space-y-2 text-white/90">
                      {cartItems.map(({ product, quantity }) => (
                        <li key={product.id} className="flex justify-between">
                          <span>{product.name}</span>
                          <span>
                            {quantity}개 · ₩
                            {(product.price * quantity).toLocaleString()}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between border-t border-white/20 pt-2 text-base font-bold text-yellow-300">
                      <span>합계</span>
                      <span>₩{cartTotal.toLocaleString()}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </header>
        {currentTheme === "dark" && (
          <div className="rounded-3xl border border-violet-400/40 bg-gradient-to-r from-violet-500/20 via-green-400/20 to-blue-400/20 p-6 text-center shadow-[0_20px_45px_-20px_rgba(76,29,149,0.45)]">
            <p className="text-2xl font-bold text-gray-100 drop-shadow-sm">
              정말 1억 이상 사면 20% 할인!
            </p>
            <p className="mt-2 text-lg font-semibold text-yellow-500">
              우주 쇼핑몰 VIP된다!
            </p>
          </div>
        )}
        {currentTheme === "light" ? (
          <section className="flex flex-col gap-6 rounded-3xl border border-foreground/15 bg-white/85 p-8 text-center shadow-inner shadow-indigo-200">
            <h2 className="text-xl font-bold text-black">
              파일을 열 수 없습니다.
            </h2>
            <pre className="mt-4 whitespace-pre-wrap break-words text-left text-sm leading-relaxed text-red-500/90">
              {lightModeMessage}
            </pre>
            <div className="rounded-2xl border border-foreground/10 bg-white/90 p-5 text-left shadow-lg shadow-indigo-200/40">
              <h3 className="text-2xl font-semibold text-violet-500">
                {lightModeProduct.name}
              </h3>
              <p className="mt-1 text-lg font-bold text-green-600">
                ₩{lightModeProduct.price.toLocaleString()}
              </p>
              <p className="mt-2 text-sm text-foreground/80">
                {lightModeProduct.description}
              </p>
              <button
                type="button"
                onClick={() => handleAddToCart(lightModeProduct.id)}
                className="mt-4 w-full rounded-full bg-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition hover:bg-violet-600"
              >
                장바구니 담기
              </button>
            </div>
          </section>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2">
            {coreProducts.map((product) => (
              <li
                key={product.id}
                className="rounded-2xl border border-foreground/10 bg-transparent p-5 shadow-lg shadow-black/10 backdrop-blur-md transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <h2 className="text-2xl font-semibold text-violet-500">
                  {product.name}
                </h2>
                <p className="mt-1 text-lg font-bold text-green-600">
                  ₩{product.price.toLocaleString()}
                </p>
                <p className="mt-2 text-sm text-foreground/80">
                  {product.description}
                </p>
                <button
                  type="button"
                  onClick={() => handleAddToCart(product.id)}
                  className="mt-4 w-full rounded-full bg-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition hover:bg-violet-600"
                >
                  장바구니 담기
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <SalePopup />
    </div>
  );
}
