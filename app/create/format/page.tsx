"use client";

import { useState } from "react";
import Link from "next/link";

const formats = [
  {
    id: "portrait",
    title: "Portrait",
    description: "A timeless vertical format for everyday memories.",
    ratio: "3 : 4",
  },
  {
    id: "landscape",
    title: "Landscape",
    description: "A wider format that works beautifully for travel and scenery.",
    ratio: "4 : 3",
  },
];

const sizes = [
  {
    id: "standard",
    title: "Standard",
    description: "A balanced size for most photobooks.",
    price: 280,
  },
  {
    id: "large",
    title: "Large",
    description: "More space for your photographs and details.",
    price: 340,
  },
];

export default function FormatPage() {
  const [format, setFormat] = useState("portrait");
  const [size, setSize] = useState("standard");

  const selectedSize = sizes.find((item) => item.id === size);

  return (
    <main className="min-h-screen bg-[#F9F8F4] text-[#1A1A2E]">
      {/* Header */}
      <header className="border-b border-[#1A1A2E]/10">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <Link
            href="/"
            className="font-serif text-3xl font-bold tracking-[-1px]"
          >
            <span className="text-[#1A1A2E]">Lum</span>
            <span className="text-[#C9A96E]">ora</span>
          </Link>

          <Link
            href="/create/layout"
            className="text-xs uppercase tracking-[0.15em] text-[#1A1A2E]/60 transition hover:text-[#C9A96E]"
          >
            Back
          </Link>
        </div>
      </header>

      {/* Heading */}
      <section className="mx-auto max-w-7xl px-6 pb-14 pt-16">
        <p className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">
          Book Format
        </p>

        <h1 className="mt-4 font-serif text-5xl font-bold tracking-[-1px] md:text-[58px]">
          Choose your format
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-[#1A1A2E]/65">
          Select the orientation and size that best suits the memories you
          want to preserve.
        </p>
      </section>

      {/* Main */}
      <section className="border-y border-[#1A1A2E]/10 bg-[#F5F3ED]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1fr_380px]">

          {/* Options */}
          <div className="space-y-14">

            {/* Format */}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C9A96E]">
                Orientation
              </p>

              <h2 className="mt-3 font-serif text-3xl">
                Select your format
              </h2>

              <div className="mt-7 grid gap-5 md:grid-cols-2">
                {formats.map((item) => {
                  const selected = format === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFormat(item.id)}
                      className={`border bg-white p-6 text-left transition ${
                        selected
                          ? "border-[#C9A96E]"
                          : "border-[#1A1A2E]/10 hover:border-[#C9A96E]/60"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div
                          className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                            selected
                              ? "border-[#C9A96E]"
                              : "border-[#1A1A2E]/30"
                          }`}
                        >
                          {selected && (
                            <span className="h-3 w-3 rounded-full bg-[#C9A96E]" />
                          )}
                        </div>

                        <div
                          className={`flex items-center justify-center border border-[#1A1A2E]/20 bg-[#E8E1D5] ${
                            item.id === "portrait"
                              ? "h-28 w-20"
                              : "h-20 w-28"
                          }`}
                        >
                          <div className="h-3/4 w-3/4 bg-[#9F9A90]" />
                        </div>
                      </div>

                      <h3 className="mt-6 font-serif text-2xl">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-[#1A1A2E]/60">
                        {item.description}
                      </p>

                      <p className="mt-5 text-[10px] tracking-[0.18em] text-[#C9A96E]">
                        {item.ratio}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size */}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C9A96E]">
                Book Size
              </p>

              <h2 className="mt-3 font-serif text-3xl">
                Select your size
              </h2>

              <div className="mt-7 space-y-4">
                {sizes.map((item) => {
                  const selected = size === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSize(item.id)}
                      className={`flex w-full items-center gap-5 border bg-white p-6 text-left transition ${
                        selected
                          ? "border-[#C9A96E]"
                          : "border-[#1A1A2E]/10 hover:border-[#C9A96E]/60"
                      }`}
                    >
                      <div
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? "border-[#C9A96E]"
                            : "border-[#1A1A2E]/30"
                        }`}
                      >
                        {selected && (
                          <span className="h-3 w-3 rounded-full bg-[#C9A96E]" />
                        )}
                      </div>

                      <div className="flex-1">
                        <h3 className="font-serif text-xl">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-sm text-[#1A1A2E]/60">
                          {item.description}
                        </p>
                      </div>

                      <span className="font-serif text-xl">
                        ${item.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Summary */}
          <aside className="h-fit border border-[#1A1A2E]/10 bg-white p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C9A96E]">
              Your Photobook
            </p>

            <h2 className="mt-5 font-serif text-3xl">
              New Memory Book
            </h2>

            <div className="my-8 border-t border-[#1A1A2E]/10" />

            <div className="space-y-5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/55">
                  Format
                </span>

                <span className="capitalize">
                  {format}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/55">
                  Size
                </span>

                <span className="capitalize">
                  {size}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/55">
                  Cover
                </span>

                <span>Linen</span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/55">
                  Layout
                </span>

                <span>Four Photos</span>
              </div>
            </div>

            <div className="my-8 border-t border-[#1A1A2E]/10" />

            <div className="flex items-end justify-between">
              <span className="text-sm text-[#1A1A2E]/55">
                Starting from
              </span>

              <span className="font-serif text-3xl">
                ${selectedSize?.price}
              </span>
            </div>

            <Link
              href="/create/photos"
              className="mt-8 block w-full bg-[#1A1A2E] px-6 py-4 text-center text-xs font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#C9A96E]"
            >
              Continue
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}