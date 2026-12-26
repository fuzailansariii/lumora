"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const photos = [
  "/images/books-detail.png",
  "/images/collection-family.png",
  "/images/collection-travel.png",
  "/images/craftsmanship.png",
  "/images/materials.png",
  "/images/process.png",
];

export default function PreviewPage() {
  const [currentPage, setCurrentPage] = useState(0);

  const totalPages = Math.ceil(photos.length / 2);

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage((page) => page + 1);
    }
  };

  const previousPage = () => {
    if (currentPage > 0) {
      setCurrentPage((page) => page - 1);
    }
  };

  const leftPhoto = photos[currentPage * 2];
  const rightPhoto = photos[currentPage * 2 + 1];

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

          <div className="flex items-center gap-6">

            <Link
              href="/create/photos"
              className="text-xs uppercase tracking-[0.15em] text-[#1A1A2E]/60 transition hover:text-[#C9A96E]"
            >
              Back
            </Link>

            <Link
              href="/create/checkout"
              className="hidden bg-[#1A1A2E] px-5 py-3 text-xs uppercase tracking-[0.15em] text-white transition hover:bg-[#C9A96E] sm:block"
            >
              Finish Book
            </Link>

          </div>
        </div>
      </header>

      {/* Heading */}
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-14">

        <p className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">
          Preview
        </p>

        <h1 className="mt-4 font-serif text-5xl font-bold tracking-[-1px] md:text-[58px]">
          Your photobook
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-[#1A1A2E]/65">
          Review your pages before finishing your book.
        </p>

      </section>

      {/* Preview Area */}
      <section className="border-y border-[#1A1A2E]/10 bg-[#EDE9E0]">

        <div className="mx-auto max-w-7xl px-6 py-12">

          {/* Book */}
          <div className="mx-auto max-w-5xl">

            <div className="grid min-h-[420px] grid-cols-2 bg-white shadow-xl md:min-h-[560px]">

              {/* Left Page */}
              <div className="relative overflow-hidden border-r border-[#1A1A2E]/10 bg-white">

                {leftPhoto ? (
                  <Image
                    src={leftPhoto}
                    alt="Photobook left page"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span className="font-serif text-xl text-[#1A1A2E]/30">
                      Empty Page
                    </span>
                  </div>
                )}

              </div>

              {/* Right Page */}
              <div className="relative overflow-hidden bg-white">

                {rightPhoto ? (
                  <Image
                    src={rightPhoto}
                    alt="Photobook right page"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span className="font-serif text-xl text-[#1A1A2E]/30">
                      Empty Page
                    </span>
                  </div>
                )}

              </div>

            </div>

          </div>

          {/* Navigation */}
          <div className="mx-auto mt-8 flex max-w-5xl items-center justify-between">

            <button
              type="button"
              onClick={previousPage}
              disabled={currentPage === 0}
              className="border border-[#1A1A2E]/20 px-6 py-3 text-xs uppercase tracking-[0.15em] transition hover:border-[#C9A96E] disabled:cursor-not-allowed disabled:opacity-30"
            >
              ← Previous
            </button>

            <div className="text-center">

              <p className="font-serif text-xl">
                {currentPage + 1}
                <span className="mx-2 text-[#1A1A2E]/30">
                  /
                </span>
                {totalPages}
              </p>

              <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#1A1A2E]/40">
                Page Spread
              </p>

            </div>

            <button
              type="button"
              onClick={nextPage}
              disabled={currentPage === totalPages - 1}
              className="border border-[#1A1A2E]/20 px-6 py-3 text-xs uppercase tracking-[0.15em] transition hover:border-[#C9A96E] disabled:cursor-not-allowed disabled:opacity-30"
            >
              Next →
            </button>

          </div>

        </div>

      </section>

      {/* Book Details */}
      <section className="mx-auto max-w-7xl px-6 py-14">

        <div className="grid gap-10 md:grid-cols-3">

          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9A96E]">
              Book
            </p>

            <h3 className="mt-3 font-serif text-2xl">
              New Memory Book
            </h3>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9A96E]">
              Format
            </p>

            <p className="mt-3 text-sm">
              Portrait · Standard
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9A96E]">
              Photos
            </p>

            <p className="mt-3 text-sm">
              {photos.length} photographs
            </p>
          </div>

        </div>

        {/* Mobile Finish Button */}
        <Link
          href="/create/checkout"
          className="mt-12 block bg-[#1A1A2E] px-6 py-4 text-center text-xs uppercase tracking-[0.18em] text-white transition hover:bg-[#C9A96E] sm:hidden"
        >
          Finish Book
        </Link>

      </section>

    </main>
  );
}