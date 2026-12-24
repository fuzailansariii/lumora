"use client";

import { useState } from "react";
import Link from "next/link";

import Container from "../../components/common/Container";
import Button from "../../components/common/Button";
import CoverCard from "../../components/creator/CoverCard";

export default function CoverPage() {
  const [cover, setCover] = useState("linen");
  const [color, setColor] = useState("natural");

  return (
    <main className="min-h-screen bg-[#f9f9f6] pt-20">

      {/* ================= HEADER ================= */}

      <section className="border-b border-black/10 bg-white">
        <Container>

          <div className="py-12 md:py-16">

            <Link
              href="/create/format"
              className="text-xs uppercase tracking-[0.18em] text-[#775a19]"
            >
              ← Back to Format
            </Link>

            <div className="mt-8">

              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#775a19]">
                Step 03
              </p>

              <h1 className="serif mt-4 text-5xl leading-[1.05] text-[#111c2c] sm:text-6xl">
                Choose your cover
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-[#555] sm:text-lg">
                Select a cover material and finish that feels right
                for the memories inside your book.
              </p>

            </div>

          </div>

        </Container>
      </section>

      {/* ================= CONTENT ================= */}

      <section className="py-16 md:py-24">
        <Container>

          <div className="grid gap-14 lg:grid-cols-[1fr_320px]">

            {/* MAIN */}

            <div className="space-y-14">

              {/* COVER MATERIAL */}

              <div>

                <p className="text-xs uppercase tracking-[0.18em] text-[#775a19]">
                  Cover Material
                </p>

                <h2 className="serif mt-3 text-3xl text-[#111c2c]">
                  Select your finish
                </h2>

                <div className="mt-6 space-y-4">

                  <CoverCard
                    title="Linen"
                    description="A tactile, understated fabric cover with a refined natural texture."
                    price="+ $0"
                    selected={cover === "linen"}
                    onClick={() => setCover("linen")}
                  />

                  <CoverCard
                    title="Premium Hardcover"
                    description="A classic hardcover with a smooth, durable finish designed to last."
                    price="+ $35"
                    selected={cover === "hardcover"}
                    onClick={() => setCover("hardcover")}
                  />

                  <CoverCard
                    title="Leather"
                    description="A luxurious cover option with a rich finish for your most special stories."
                    price="+ $90"
                    selected={cover === "leather"}
                    onClick={() => setCover("leather")}
                  />

                </div>

              </div>

              {/* COLOR */}

              <div>

                <p className="text-xs uppercase tracking-[0.18em] text-[#775a19]">
                  Cover Color
                </p>

                <h2 className="serif mt-3 text-3xl text-[#111c2c]">
                  Choose a color
                </h2>

                <div className="mt-6 flex flex-wrap gap-4">

                  {/* Natural */}

                  <button
                    type="button"
                    onClick={() => setColor("natural")}
                    className={`flex items-center gap-3 border px-5 py-4 ${
                      color === "natural"
                        ? "border-[#775a19] bg-[#f5f0e8]"
                        : "border-black/10 bg-white"
                    }`}
                  >
                    <span className="h-6 w-6 rounded-full border border-black/10 bg-[#d8cbb8]" />

                    <span className="text-sm text-[#333]">
                      Natural
                    </span>
                  </button>

                  {/* Navy */}

                  <button
                    type="button"
                    onClick={() => setColor("navy")}
                    className={`flex items-center gap-3 border px-5 py-4 ${
                      color === "navy"
                        ? "border-[#775a19] bg-[#f5f0e8]"
                        : "border-black/10 bg-white"
                    }`}
                  >
                    <span className="h-6 w-6 rounded-full bg-[#111c2c]" />

                    <span className="text-sm text-[#333]">
                      Navy
                    </span>
                  </button>

                  {/* Olive */}

                  <button
                    type="button"
                    onClick={() => setColor("olive")}
                    className={`flex items-center gap-3 border px-5 py-4 ${
                      color === "olive"
                        ? "border-[#775a19] bg-[#f5f0e8]"
                        : "border-black/10 bg-white"
                    }`}
                  >
                    <span className="h-6 w-6 rounded-full bg-[#68705c]" />

                    <span className="text-sm text-[#333]">
                      Olive
                    </span>
                  </button>

                </div>

              </div>

              {/* BUTTONS */}

              <div className="flex flex-wrap gap-4">

                <Button href="/create/layout">
                  Continue to Layout
                </Button>

                <Button
                  href="/create/format"
                  variant="outline"
                >
                  Back
                </Button>

              </div>

            </div>

            {/* ================= SIDEBAR ================= */}

            <aside className="h-fit border border-black/10 bg-white p-7 lg:sticky lg:top-28">

              <p className="text-xs uppercase tracking-[0.18em] text-[#775a19]">
                Your Photobook
              </p>

              <h3 className="serif mt-3 text-2xl text-[#111c2c]">
                New Memory Book
              </h3>

              <div className="my-6 border-t border-black/10" />

              <div className="space-y-5 text-sm">

                <div className="flex justify-between gap-4">
                  <span className="text-[#777]">
                    Format
                  </span>

                  <span className="capitalize text-[#111c2c]">
                    Portrait
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-[#777]">
                    Size
                  </span>

                  <span className="text-[#111c2c]">
                    Standard
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-[#777]">
                    Cover
                  </span>

                  <span className="capitalize text-[#111c2c]">
                    {cover}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-[#777]">
                    Color
                  </span>

                  <span className="capitalize text-[#111c2c]">
                    {color}
                  </span>
                </div>

              </div>

              <div className="my-6 border-t border-black/10" />

              <div className="flex items-center justify-between">

                <span className="text-sm text-[#777]">
                  Starting from
                </span>

                <span className="serif text-xl text-[#111c2c]">
                  $280
                </span>

              </div>

            </aside>

          </div>

        </Container>
      </section>

    </main>
  );
}