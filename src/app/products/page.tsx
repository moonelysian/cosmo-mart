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
  description: "노루: 절 두고가세요",
};

const investigationFacts = [
  { label: "식별코드", value: "Qterw-()-62" },
  { label: "재난관리국 등록번호", value: "2845PSYA.2016.하53" },
  { label: "진입매체", value: "'검은 그늘 속에서.txt' 텍본" },
];

const entryConditions = [
  "보름달이 뜨는 밤, 지정 도서를 읽고 잠들 것",
  "깨어나는 위치가 '세광공업고등학교'로 표기될 때 진입 성공",
  "명찰을 확보한 뒤 학생 목격 없이 이탈할 것",
];

const survivalNotes = [
  "학생은 바라보는 동안 정지, 시선이 사라지면 비인간 속도로 접근",
  "소리를 지르면 곧바로 표적 지정",
  "학생 명찰을 착용한 채로 사망해야 현실 귀환 가능",
  "4층 이상에서의 탐사 시 학생 개체 수 폭증",
];

const announcementLogs = [
  "[띵- 동- 댕- 동]",
  "[0학년 0반에서 사망사고가 일어났습니다.]",
  "[모두 5초간 묵념합시다.]",
  "교내 방송 직후, 장송곡과 함께 5초간 암전",
];

const DISCOUNT_THRESHOLD = 100_000_000;
const DISCOUNT_RATE = 0.2;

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

  const cartSubtotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, { product, quantity }) => sum + product.price * quantity,
        0
      ),
    [cartItems]
  );

  const qualifiesForDiscount = cartSubtotal >= DISCOUNT_THRESHOLD;
  const discountAmount = useMemo(
    () => (qualifiesForDiscount ? Math.floor(cartSubtotal * DISCOUNT_RATE) : 0),
    [cartSubtotal, qualifiesForDiscount]
  );

  const cartTotal = cartSubtotal - discountAmount;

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
          {currentTheme === "dark" && (
            <Link
              href="/"
              className="rounded-full border border-green-300/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-green-200 transition hover:bg-white/10"
            >
              Home
            </Link>
          )}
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
                {qualifiesForDiscount && <span className="ml-1 text-emerald-300">(-20%)</span>}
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
                    <div className="space-y-2 border-t border-white/20 pt-2 text-sm text-white/80">
                      <div className="flex items-center justify-between">
                        <span>상품 합계</span>
                        <span>₩{cartSubtotal.toLocaleString()}</span>
                      </div>
                      {qualifiesForDiscount && (
                        <div className="flex items-center justify-between text-emerald-300">
                          <span>1억 이상 구매 할인 (20%)</span>
                          <span>-₩{discountAmount.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between text-base font-bold text-yellow-300">
                        <span>결제 금액</span>
                        <span>₩{cartTotal.toLocaleString()}</span>
                      </div>
                    </div>
                    {qualifiesForDiscount && (
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                        20% 우주 VIP 할인 적용 완료
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </header>
        {currentTheme === "dark" && (
          <div className="rounded-3xl border border-violet-400/40 bg-gradient-to-r from-violet-500/20 via-green-400/20 to-blue-400/20 p-6 text-center shadow-[0_20px_45px_-20px_rgba(76,29,149,0.45)]">
            <p className="text-xs uppercase tracking-[0.5em] text-green-200/80">
              ∙ 외부 유통 금지 ∙
            </p>
            <p className="mt-2 text-2xl font-bold text-gray-100 drop-shadow-sm">
              !!재단장 기념: VIP 감사 세포 무료 동봉!!
            </p>
            <p className="mt-3 text-sm font-semibold text-yellow-300/90">
              무통장입금 완료 후 3초 내 공기 균열 배송
            </p>
          </div>
        )}
        {currentTheme === "light" ? (
          <section className="relative flex flex-col gap-8 overflow-hidden rounded-3xl border border-red-400/30 bg-gradient-to-br from-[#fdf7f3] via-[#fff9f9] to-[#f8f1ff] p-8 text-left font-nostalgic-desert shadow-[0_40px_80px_-50px_rgba(185,28,28,0.45)]">
            <div className="pointer-events-none absolute inset-0 opacity-20">
              <div className="absolute -top-24 left-12 h-48 w-48 rounded-full bg-red-400 blur-3xl" />
              <div className="absolute bottom-0 right-[-3rem] h-64 w-64 rounded-full bg-purple-300 blur-3xl" />
              <div className="absolute inset-x-0 bottom-6 h-24 bg-[radial-gradient(circle_at_top,_rgba(244,114,182,0.45),transparent)]" />
            </div>
            <header className="relative space-y-3">
              <p className="text-xs uppercase tracking-[0.45em] text-red-500">
                어둠탐사기록 ∙ 세광공업고등학교
              </p>
              <h2 className="text-3xl font-black text-red-950">
                백일몽 주식회사 비공식 유통 경보
              </h2>
              <p className="text-sm leading-relaxed text-red-900/80">
                야간 급식을 핑계로 유통된 교내 물품이 민간 유통망에
                노출되었습니다. 아래 자료는 실제 탐사 기록과 맞물려 있으며, 모든
                문서가 완전하지 않습니다.
              </p>
            </header>
            <div className="relative grid gap-4 md:grid-cols-3">
              {investigationFacts.map(({ label, value }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-red-300/50 bg-white/70 p-4 shadow-inner shadow-red-200/40 backdrop-blur-sm"
                >
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-red-400">
                    {label}
                  </span>
                  <p className="mt-2 text-lg font-bold text-red-950">{value}</p>
                </div>
              ))}
            </div>
            <div className="relative grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
              <div className="space-y-6 rounded-3xl border border-red-300/30 bg-white/75 p-6 shadow-lg shadow-red-200/25">
                <h3 className="text-2xl font-semibold text-red-900">
                  진입 절차 메모
                </h3>
                <ul className="space-y-3 text-sm leading-relaxed text-red-900/90">
                  {entryConditions.map((step) => (
                    <li key={step} className="flex gap-3">
                      <span className="mt-0.5 inline-flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-sm border border-red-500/60 text-[0.6rem] font-bold text-red-600">
                        ※
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-2xl border border-red-500/20 bg-red-100/60 p-4 text-sm text-red-900">
                  <p className="font-semibold text-red-800">
                    탐사 실패 시 귀속 경로
                  </p>
                  <p className="mt-1">
                    {`해방 조건을 충족하지 못하면 탐사자는 곧장 "검은 그늘 속에서"에 귀속됩니다.
                    교복 착용 상태에서만 학생 역할로 재편입 가능.`}
                  </p>
                </div>
                <div className="rounded-2xl border border-black/10 bg-black/5 p-4 text-xs text-black/70">
                  <p className="font-semibold tracking-[0.2em] text-black">
                    파일을 열 수 없습니다.
                  </p>
                  <pre className="mt-2 whitespace-pre-wrap break-words font-mono text-[0.65rem] leading-relaxed text-red-700/80">
                    {lightModeMessage}
                  </pre>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <div className="rounded-3xl border border-red-400/40 bg-white/80 p-6 shadow-lg shadow-red-300/40">
                  <h3 className="text-xl font-semibold text-red-900">
                    생존 노트
                  </h3>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-red-900/90">
                    {survivalNotes.map((note) => (
                      <li key={note} className="pl-4">
                        <span className="relative -left-3 top-0 inline-block h-1.5 w-1.5 rounded-full bg-red-500" />
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl border border-red-300/30 bg-gradient-to-br from-white via-white to-red-100/60 p-6 text-sm text-red-900/90 shadow-inner shadow-red-200/40">
                  <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-red-500">
                    교내 방송 기록
                  </h4>
                  <ul className="mt-3 space-y-2 font-mono text-xs text-red-700">
                    {announcementLogs.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-red-800/70">
                    5초 암전 동안 학생 개체의 배치가 재조정됩니다. 조명 꺼지기
                    전 위치 기억.
                  </p>
                </div>
                <div className="rounded-3xl border border-green-400/40 bg-green-50/80 p-6 shadow-lg shadow-green-200/50">
                  <h3 className="text-2xl font-semibold text-green-900">
                    {lightModeProduct.name}
                  </h3>
                  <p className="mt-1 text-lg font-bold text-green-700">
                    ₩{lightModeProduct.price.toLocaleString()}
                  </p>
                  <p className="mt-2 text-sm text-green-900/70">
                    {lightModeProduct.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleAddToCart(lightModeProduct.id)}
                    className="mt-5 w-full rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-red-500/30 transition hover:bg-red-600"
                  >
                    장바구니 담기
                  </button>
                  <p className="mt-3 text-[0.65rem] text-green-800/70">
                    *입출고 로그는 꿈결 등급 C 이상 조건부 공개.
                  </p>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <div className="flex flex-col gap-6">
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
          </div>
        )}
      </div>
      <SalePopup />
    </div>
  );
}
