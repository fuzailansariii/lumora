"use client";

import { useState } from "react";
import Link from "next/link";

const layouts = [
  {
    id: "full-bleed",
    title: "Full Bleed",
    description:
      "Let one photograph fill the entire page for an immersive presentation.",
    photos: "1 PHOTO PER PAGE",
  },
  {
    id: "single",
    title: "Single Photo",
    description:
      "A clean editorial layout with one photograph and generous margins.",
    photos: "1 PHOTO PER PAGE",
  },
  {
    id: "two",
    title: "Two Photos",
    description:
      "A balanced layout for pairing two photographs together.",
    photos: "2 PHOTOS PER PAGE",
  },
  {
    id: "four",
    title: "Four Photos",
    description:
      "A classic grid layout for telling more of your story on every page.",
    photos: "4 PHOTOS PER PAGE",
  },
];

export default function LayoutPage() {
  const [selectedLayout, setSelectedLayout] = useState("four");

  return (
    <main className="min-h-screen bg-[#F9F8F4] text-[#1A1A2E]">
      {/* Header */}
      <header className="border-b border-[#1A1A2E]/10 bg-[#F9F8F4]">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <Link
            href="/"
            className="font-serif text-3xl font-bold tracking-[-1px]"
          >
            <span className="text-[#1A1A2E]">Lum</span>
            <span className="text-[#C9A96E]">ora</span>
          </Link>

          <Link
            href="/create/cover"
            className="text-xs uppercase tracking-[0.15em] text-[#1A1A2E]/60 transition hover:text-[#C9A96E]"
          >
            Back
          </Link>
        </div>
      </header>

      {/* Heading */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-16">
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#C9A96E]">
          Page Layout
        </p>

        <h1 className="font-serif text-5xl font-bold tracking-[-1px] md:text-[58px]">
          Choose your page layout
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-[#1A1A2E]/65">
          Decide how your photographs should be arranged throughout your
          photobook.
        </p>
      </section>

      {/* Layout Section */}
      <section className="border-y border-[#1A1A2E]/10 bg-[#F5F3ED]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1fr_380px]">
          
          {/* Options */}
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C9A96E]">
              Page Layout
            </p>

            <h2 className="mt-3 font-serif text-3xl">
              Select a style
            </h2>

            <div className="mt-8 space-y-4">
              {layouts.map((layout) => {
                const isSelected = selectedLayout === layout.id;

                return (
                  <button
                    key={layout.id}
                    type="button"
                    onClick={() => setSelectedLayout(layout.id)}
                    className={`flex w-full items-center gap-6 border bg-white p-6 text-left transition ${
                      isSelected
                        ? "border-[#C9A96E]"
                        : "border-[#1A1A2E]/10 hover:border-[#C9A96E]/60"
                    }`}
                  >
                    {/* Layout Preview */}
                    <LayoutPreview type={layout.id} />

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-4">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                            isSelected
                              ? "border-[#C9A96E]"
                              : "border-[#1A1A2E]/30"
                          }`}
                        >
                          {isSelected && (
                            <span className="h-3 w-3 rounded-full bg-[#C9A96E]" />
                          )}
                        </span>

                        <h3 className="font-serif text-2xl">
                          {layout.title}
                        </h3>
                      </div>

                      <p className="mt-3 max-w-xl text-sm leading-6 text-[#1A1A2E]/65">
                        {layout.description}
                      </p>

                      <p className="mt-4 text-[10px] tracking-[0.18em] text-[#C9A96E]">
                        {layout.photos}
                      </p>
                    </div>
                  </button>
                );
              })}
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
                <span className="text-[#1A1A2E]/55">Format</span>
                <span>Portrait</span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/55">Size</span>
                <span>Standard</span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/55">Cover</span>
                <span>Linen</span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/55">Layout</span>
                <span>
                  {layouts.find((item) => item.id === selectedLayout)?.title}
                </span>
              </div>
            </div>

            <div className="my-8 border-t border-[#1A1A2E]/10" />

            <div className="flex items-end justify-between">
              <span className="text-sm text-[#1A1A2E]/55">
                Starting from
              </span>

              <span className="font-serif text-3xl">
                $280
              </span>
            </div>

            <Link
              href="/create/format"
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

/* ---------------------------------
   Layout Preview Component
---------------------------------- */

function LayoutPreview({ type }: { type: string }) {
  if (type === "full-bleed") {
    return (
      <div className="flex h-32 w-24 shrink-0 items-center justify-center bg-[#E8E1D5]">
        <div className="h-28 w-20 bg-[#9F9A90]" />
      </div>
    );
  }

  if (type === "single") {
    return (
      <div className="flex h-32 w-24 shrink-0 items-center justify-center bg-[#E8E1D5]">
        <div className="h-24 w-16 bg-[#9F9A90]" />
      </div>
    );
  }

  if (type === "two") {
    return (
      <div className="flex h-32 w-24 shrink-0 flex-col items-center justify-center gap-2 bg-[#E8E1D5]">
        <div className="h-12 w-16 bg-[#9F9A90]" />
        <div className="h-12 w-16 bg-[#9F9A90]" />
      </div>
    );
  }

  return (
    <div className="grid h-32 w-24 shrink-0 grid-cols-2 gap-2 bg-[#E8E1D5] p-3">
      <div className="bg-[#9F9A90]" />
      <div className="bg-[#9F9A90]" />
      <div className="bg-[#9F9A90]" />
      <div className="bg-[#9F9A90]" />
    </div>
  );
}