"use client";

import Link from "next/link";

const orderDetails = [
  {
    label: "Book format",
    value: "Portrait",
  },
  {
    label: "Book size",
    value: "Standard",
  },
  {
    label: "Cover",
    value: "Linen",
  },
  {
    label: "Page layout",
    value: "Four Photos",
  },
  {
    label: "Photographs",
    value: "6 photos",
  },
];

export default function CheckoutPage() {
  const bookPrice = 280;
  const shipping = 0;
  const total = bookPrice + shipping;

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
            href="/create/preview"
            className="text-xs uppercase tracking-[0.15em] text-[#1A1A2E]/60 transition hover:text-[#C9A96E]"
          >
            Back to Preview
          </Link>

        </div>
      </header>

      {/* Heading */}
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-16">

        <p className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">
          Final Review
        </p>

        <h1 className="mt-4 font-serif text-5xl font-bold tracking-[-1px] md:text-[58px]">
          Your photobook is ready
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-[#1A1A2E]/65">
          Review your book details below before creating your final
          photobook.
        </p>

      </section>

      {/* Checkout */}
      <section className="border-y border-[#1A1A2E]/10 bg-[#F5F3ED]">

        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1fr_400px]">

          {/* Order Details */}
          <div>

            <div className="border border-[#1A1A2E]/10 bg-white">

              <div className="border-b border-[#1A1A2E]/10 p-8">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C9A96E]">
                  Book Details
                </p>

                <h2 className="mt-3 font-serif text-3xl">
                  New Memory Book
                </h2>
              </div>

              <div className="divide-y divide-[#1A1A2E]/10">

                {orderDetails.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-6 px-8 py-5"
                  >
                    <span className="text-sm text-[#1A1A2E]/55">
                      {item.label}
                    </span>

                    <span className="text-sm font-medium">
                      {item.value}
                    </span>
                  </div>
                ))}

              </div>

            </div>

            {/* Shipping */}
            <div className="mt-8 border border-[#1A1A2E]/10 bg-white p-8">

              <p className="text-xs uppercase tracking-[0.2em] text-[#C9A96E]">
                Shipping
              </p>

              <h2 className="mt-3 font-serif text-2xl">
                Ready to create your book
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#1A1A2E]/60">
                Your photobook will be carefully prepared using archival
                materials and premium printing.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#C9A96E] text-xs text-white">
                  ✓
                </span>

                <span className="text-sm">
                  Premium quality printing
                </span>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#C9A96E] text-xs text-white">
                  ✓
                </span>

                <span className="text-sm">
                  Hand-finished craftsmanship
                </span>
              </div>

            </div>

          </div>

          {/* Price Summary */}
          <aside className="h-fit border border-[#1A1A2E]/10 bg-white p-8">

            <p className="text-xs uppercase tracking-[0.2em] text-[#C9A96E]">
              Order Summary
            </p>

            <h2 className="mt-5 font-serif text-3xl">
              New Memory Book
            </h2>

            <div className="my-8 border-t border-[#1A1A2E]/10" />

            <div className="space-y-5">

              <div className="flex justify-between text-sm">
                <span className="text-[#1A1A2E]/55">
                  Photobook
                </span>

                <span>
                  ${bookPrice}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-[#1A1A2E]/55">
                  Shipping
                </span>

                <span>
                  {shipping === 0 ? "Free" : `$${shipping}`}
                </span>
              </div>

            </div>

            <div className="my-8 border-t border-[#1A1A2E]/10" />

            <div className="flex items-end justify-between">

              <span className="text-sm text-[#1A1A2E]/55">
                Total
              </span>

              <span className="font-serif text-4xl">
                ${total}
              </span>

            </div>

            {/* <button
              type="button"
              onClick={() => alert("Your photobook has been created!")}
              className="mt-8 w-full bg-[#1A1A2E] px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#C9A96E]"
            >
              Create My Photobook
            </button> */}
<Link
  href="/create/success"
  className="mt-8 block w-full bg-[#1A1A2E] px-6 py-4 text-center text-xs font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#C9A96E]"
>
  Create My Photobook
</Link>
            <p className="mt-5 text-center text-[10px] leading-5 tracking-[0.08em] text-[#1A1A2E]/40">
              By continuing, you confirm that your photobook details
              are correct.
            </p>

          </aside>

        </div>

      </section>

      {/* Bottom */}
      <section className="mx-auto max-w-7xl px-6 py-12">

        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">

          <div>
            <p className="font-serif text-xl">
              Your story, preserved.
            </p>

            <p className="mt-1 text-xs text-[#1A1A2E]/45">
              Crafted with care by Lumora.
            </p>
          </div>

          <Link
            href="/create/preview"
            className="text-xs uppercase tracking-[0.15em] text-[#1A1A2E]/60 transition hover:text-[#C9A96E]"
          >
            Edit Your Book
          </Link>

        </div>

      </section>

    </main>
  );
}