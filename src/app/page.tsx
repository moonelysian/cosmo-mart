import Link from "next/link";

import { PopupAd } from "@/components/PopupAd";

const titleText = "우주 쇼핑몰";

function WaveText() {
  return (
    <span className="inline-flex">
      {Array.from(titleText).map((char, index) => (
        <span
          key={`${char}-${index}`}
          className="wave-char text-green-500"
          style={{ animationDelay: `${index * 0.08}s` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start select-none">
          <div className="flex gap-4 items-center flex-col select-none">
            <div className="text-5xl">
              <span className="text-violet-500">{`< `}</span>
              <WaveText />
              <span className="text-violet-500">{` >`}</span>
            </div>
            <div>※ 외계에서 온 멋진 물건 ※ ~ !!!</div>
            <Link
              href="/products"
              className="text-blue-500 border-b-2 border-dotted hover:cursor-pointer"
            >
              ▲ 나는 물건을 본다 ▲
            </Link>
          </div>
        </main>
        <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center"></footer>
      </div>{" "}
      <PopupAd />
    </>
  );
}
