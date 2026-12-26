"use client";

import Link from "next/link";
import Image from "next/image";
import { useCreateBook } from "@/app/context/CreateBookContext";

const coverStyles = [
  {
    id: "classic",
    name: "Classic",
    description: "Timeless and minimal",
    image: "/images/books-detail.jpg",
  },
  {
    id: "linen",
    name: "Linen",
    description: "Soft and natural",
    image: "/images/materials.jpg",
  },
  {
    id: "travel",
    name: "Travel",
    description: "Made for adventures",
    image: "/images/collection-travel.jpg",
  },
];

export default function CoverPage() {
  const {
  book,
  setCoverStyle,
  setTitle,
  setSubtitle,
} = useCreateBook();

const selectedCover = book.coverStyle;
const title = book.title;
const subtitle = book.subtitle;

  const selectedCoverData = coverStyles.find(
    (cover) => cover.id === selectedCover
  );

  return (
    <main className="min-h-screen bg-[#F9F8F4] text-[#1A1A2E]">

      {/* Page Header */}
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-14">

        <p className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">
          Step 1 · Cover
        </p>

        <h1 className="mt-4 font-serif text-5xl font-bold tracking-[-1px] md:text-[58px]">
          Design your cover
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-[#1A1A2E]/60">
          Choose a cover style and add the words that will
          introduce your story.
        </p>

      </section>

      {/* Main Content */}
      <section className="border-y border-[#1A1A2E]/10 bg-[#F5F3ED]">

        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 lg:grid-cols-[420px_1fr]">

          {/* Controls */}
          <div>

            {/* Cover Styles */}
            <div>

              <p className="text-xs uppercase tracking-[0.2em] text-[#C9A96E]">
                Cover Style
              </p>

              <div className="mt-5 space-y-3">

                {coverStyles.map((cover) => {
                  const isSelected =
                    selectedCover === cover.id;

                  return (
                    <button
                      key={cover.id}
                      type="button"
                     onClick={() => setCoverStyle(cover.id as "classic" | "linen" | "travel")}
                      
                      className={`flex w-full items-center gap-4 border p-4 text-left transition ${
                        isSelected
                          ? "border-[#C9A96E] bg-white"
                          : "border-[#1A1A2E]/10 bg-white hover:border-[#C9A96E]/50"
                      }`}
                    >

                      <div className="relative h-16 w-14 overflow-hidden">
                        <Image
                          src={cover.image}
                          alt={cover.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="flex-1">

                        <p className="font-serif text-lg">
                          {cover.name}
                        </p>

                        <p className="mt-1 text-xs text-[#1A1A2E]/50">
                          {cover.description}
                        </p>

                      </div>

                      <div
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          isSelected
                            ? "border-[#C9A96E] bg-[#C9A96E] text-white"
                            : "border-[#1A1A2E]/20"
                        }`}
                      >
                        {isSelected && (
                          <span className="text-[10px]">
                            ✓
                          </span>
                        )}
                      </div>

                    </button>
                  );
                })}

              </div>

            </div>

            {/* Text Fields */}
            <div className="mt-10">

              <p className="text-xs uppercase tracking-[0.2em] text-[#C9A96E]">
                Cover Text
              </p>

              {/* Title */}
              <div className="mt-5">

                <label
                  htmlFor="cover-title"
                  className="text-xs uppercase tracking-[0.12em] text-[#1A1A2E]/50"
                >
                  Title
                </label>

                <input
                  id="cover-title"
                  type="text"
                 value={subtitle}
onChange={(event) =>
  setSubtitle(event.target.value)
}
                  
                  maxLength={40}
                  className="mt-2 w-full border border-[#1A1A2E]/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#C9A96E]"
                  placeholder="Enter your title"
                />

              </div>

              {/* Subtitle */}
              <div className="mt-5">

                <label
                  htmlFor="cover-subtitle"
                  className="text-xs uppercase tracking-[0.12em] text-[#1A1A2E]/50"
                >
                  Subtitle
                </label>

                <input
                  id="cover-subtitle"
                  type="text"
                  value={subtitle}
                  onChange={(event) =>
                    setSubtitle(event.target.value)
                  }
                  maxLength={60}
                  className="mt-2 w-full border border-[#1A1A2E]/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#C9A96E]"
                  placeholder="Enter a subtitle"
                />

              </div>

            </div>

            {/* Continue */}
            <Link
              href="/create/layout"
              className="mt-10 block w-full bg-[#1A1A2E] px-6 py-4 text-center text-xs font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#C9A96E]"
            >
              Continue to Layout
            </Link>

          </div>

          {/* Preview */}
          <div className="flex items-center justify-center">

            <div className="w-full max-w-[430px]">

              <p className="mb-5 text-center text-[10px] uppercase tracking-[0.2em] text-[#1A1A2E]/40">
                Live Preview
              </p>

              {/* Book Cover */}
              <div className="relative mx-auto aspect-[3/4] max-w-[390px] overflow-hidden bg-[#1A1A2E] shadow-2xl">

                {selectedCoverData?.image && (
                  <Image
                    src={selectedCoverData.image}
                    alt="Cover preview"
                    fill
                    className="object-cover opacity-55"
                  />
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-[#1A1A2E]/45" />

                {/* Cover Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-10 text-center text-white">

                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]">
                    Lumora
                  </p>

                  <h2 className="mt-6 font-serif text-4xl font-bold leading-tight md:text-5xl">
                    {title || "Your Story"}
                  </h2>

                  <div className="mx-auto my-6 h-px w-12 bg-[#C9A96E]" />

                  <p className="max-w-[250px] text-xs uppercase tracking-[0.18em] text-white/75">
                    {subtitle || "Memories worth keeping"}
                  </p>

                </div>

                {/* Bottom */}
                <div className="absolute bottom-7 left-0 right-0 text-center">

                  <p className="text-[9px] uppercase tracking-[0.25em] text-white/50">
                    Lumora Collective
                  </p>

                </div>

              </div>

              <p className="mt-5 text-center text-xs text-[#1A1A2E]/40">
                Your cover updates automatically as you edit.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Bottom Navigation */}
      <section className="mx-auto flex max-w-7xl items-center justify-between px-6 py-8">

        <Link
          href="/collections"
          className="text-xs uppercase tracking-[0.15em] text-[#1A1A2E]/50 transition hover:text-[#C9A96E]"
        >
          ← Back to Collection
        </Link>

        <span className="text-[10px] uppercase tracking-[0.15em] text-[#1A1A2E]/30">
          1 / 6
        </span>

      </section>

    </main>
  );
}