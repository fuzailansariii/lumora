"use client";

import Link from "next/link";

import Container from "../../components/common/Container";
import Button from "../../components/common/Button";

export default function ReviewPage() {
  return (
    <main className="min-h-screen bg-[#f9f9f6] pt-20">

      {/* ================= HEADER ================= */}

      <section className="border-b border-[#e5e1d8] bg-white">
        <Container>

          <div className="py-12 md:py-16">

            <Link
              href="/create/preview"
              className="text-xs uppercase tracking-[0.18em] text-[#775a19] transition-opacity hover:opacity-60"
            >
              ← Back to Preview
            </Link>

            <div className="mt-8">

              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#775a19]">
                Step 06
              </p>

              <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] text-[#111c2c] sm:text-6xl">
                Review your photobook
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-[#555] sm:text-lg">
                Everything looks good? Review your selections
                one last time before creating your photobook.
              </p>

            </div>

          </div>

        </Container>
      </section>

      {/* ================= REVIEW ================= */}

      <section className="py-16 md:py-24">
        <Container>

          <div className="grid gap-12 lg:grid-cols-[1fr_360px]">

            {/* ================= LEFT ================= */}

            <div className="space-y-8">

              {/* BOOK PREVIEW */}

              <div className="border border-[#dedad1] bg-white p-6 md:p-8">

                <div className="flex flex-col gap-8 sm:flex-row">

                  {/* Image */}

                  <div className="aspect-[4/5] w-full max-w-[220px] overflow-hidden bg-[#eee9df]">

                    <img
                      src="/images/hero.png"
                      alt="Photobook cover"
                      className="h-full w-full object-cover"
                    />

                  </div>

                  {/* Details */}

                  <div className="flex flex-1 flex-col justify-center">

                    <p className="text-xs uppercase tracking-[0.18em] text-[#775a19]">
                      Your Photobook
                    </p>

                    <h2 className="mt-3 font-serif text-3xl text-[#111c2c]">
                      New Memory Book
                    </h2>

                    <p className="mt-4 max-w-md text-sm leading-7 text-[#666]">
                      A beautifully crafted collection of your
                      favorite memories, designed to become a
                      timeless keepsake.
                    </p>

                    <Link
                      href="/create/preview"
                      className="mt-6 inline-block text-xs uppercase tracking-[0.16em] text-[#775a19] underline underline-offset-4"
                    >
                      View Preview
                    </Link>

                  </div>

                </div>

              </div>

              {/* ================= DETAILS ================= */}

              <div className="border border-[#dedad1] bg-white">

                <div className="border-b border-[#e5e1d8] px-6 py-5 md:px-8">

                  <p className="text-xs uppercase tracking-[0.18em] text-[#775a19]">
                    Book Details
                  </p>

                </div>

                <div className="divide-y divide-[#e5e1d8]">

                  {/* Format */}

                  <div className="flex items-center justify-between px-6 py-5 md:px-8">

                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[#999]">
                        Format
                      </p>

                      <p className="mt-1 text-sm text-[#111c2c]">
                        Portrait
                      </p>
                    </div>

                    <Link
                      href="/create/format"
                      className="text-xs uppercase tracking-[0.12em] text-[#775a19]"
                    >
                      Edit
                    </Link>

                  </div>

                  {/* Size */}

                  <div className="flex items-center justify-between px-6 py-5 md:px-8">

                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[#999]">
                        Size
                      </p>

                      <p className="mt-1 text-sm text-[#111c2c]">
                        Standard
                      </p>
                    </div>

                    <Link
                      href="/create/format"
                      className="text-xs uppercase tracking-[0.12em] text-[#775a19]"
                    >
                      Edit
                    </Link>

                  </div>

                  {/* Cover */}

                  <div className="flex items-center justify-between px-6 py-5 md:px-8">

                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[#999]">
                        Cover
                      </p>

                      <p className="mt-1 text-sm text-[#111c2c]">
                        Linen · Natural
                      </p>
                    </div>

                    <Link
                      href="/create/cover"
                      className="text-xs uppercase tracking-[0.12em] text-[#775a19]"
                    >
                      Edit
                    </Link>

                  </div>

                  {/* Layout */}

                  <div className="flex items-center justify-between px-6 py-5 md:px-8">

                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[#999]">
                        Layout
                      </p>

                      <p className="mt-1 text-sm text-[#111c2c]">
                        Four Photos
                      </p>
                    </div>

                    <Link
                      href="/create/layout"
                      className="text-xs uppercase tracking-[0.12em] text-[#775a19]"
                    >
                      Edit
                    </Link>

                  </div>

                  {/* Pages */}

                  <div className="flex items-center justify-between px-6 py-5 md:px-8">

                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-[#999]">
                        Pages
                      </p>

                      <p className="mt-1 text-sm text-[#111c2c]">
                        24 Pages
                      </p>
                    </div>

                    <Link
                      href="/create/preview"
                      className="text-xs uppercase tracking-[0.12em] text-[#775a19]"
                    >
                      View
                    </Link>

                  </div>

                </div>

              </div>

            </div>

            {/* ================= ORDER SUMMARY ================= */}

            <aside className="h-fit border border-[#dedad1] bg-white lg:sticky lg:top-28">

              <div className="border-b border-[#e5e1d8] p-7">

                <p className="text-xs uppercase tracking-[0.18em] text-[#775a19]">
                  Order Summary
                </p>

                <h2 className="mt-3 font-serif text-3xl text-[#111c2c]">
                  Your Book
                </h2>

              </div>

              <div className="space-y-5 p-7">

                {/* Base */}

                <div className="flex justify-between gap-5 text-sm">

                  <span className="text-[#777]">
                    Photobook
                  </span>

                  <span className="text-[#111c2c]">
                    $280
                  </span>

                </div>

                {/* Cover */}

                <div className="flex justify-between gap-5 text-sm">

                  <span className="text-[#777]">
                    Linen Cover
                  </span>

                  <span className="text-[#111c2c]">
                    $0
                  </span>

                </div>

                {/* Pages */}

                <div className="flex justify-between gap-5 text-sm">

                  <span className="text-[#777]">
                    24 Pages
                  </span>

                  <span className="text-[#111c2c]">
                    Included
                  </span>

                </div>

                <div className="border-t border-[#e5e1d8] pt-5">

                  <div className="flex items-end justify-between">

                    <span className="text-sm text-[#777]">
                      Total
                    </span>

                    <span className="font-serif text-3xl text-[#111c2c]">
                      $280
                    </span>

                  </div>

                </div>

                <div className="pt-3">

                  <Button href="/create/success">
                    Create Photobook
                  </Button>

                </div>

                <p className="text-center text-[11px] leading-5 text-[#999]">
                  You can review your book again before
                  placing the final order.
                </p>

              </div>

            </aside>

          </div>

        </Container>
      </section>

    </main>
  );
}