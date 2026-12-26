import Link from "next/link";

export default function SuccessPage() {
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
            href="/"
            className="text-xs uppercase tracking-[0.15em] text-[#1A1A2E]/60 transition hover:text-[#C9A96E]"
          >
            Back to Home
          </Link>
        </div>
      </header>

      {/* Success */}
      <section className="flex min-h-[calc(100vh-80px)] items-center justify-center px-6 py-20">
        <div className="w-full max-w-2xl text-center">

          {/* Icon */}
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#C9A96E]">
            <span className="text-3xl text-[#C9A96E]">
              ✓
            </span>
          </div>

          <p className="mt-10 text-xs uppercase tracking-[0.25em] text-[#C9A96E]">
            Your story is ready
          </p>

          <h1 className="mt-5 font-serif text-5xl font-bold tracking-[-1px] md:text-[62px]">
            Your photobook is being prepared.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#1A1A2E]/60">
            Your memories have been carefully arranged into a
            beautiful Lumora photobook. We&apos;ll take care of the
            craftsmanship from here.
          </p>

          {/* Order Card */}
          <div className="mx-auto mt-12 max-w-md border border-[#1A1A2E]/10 bg-white p-8 text-left">

            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.15em] text-[#1A1A2E]/45">
                Book
              </span>

              <span className="font-serif text-xl">
                New Memory Book
              </span>
            </div>

            <div className="my-6 border-t border-[#1A1A2E]/10" />

            <div className="space-y-4 text-sm">

              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/50">
                  Format
                </span>

                <span>
                  Portrait
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/50">
                  Size
                </span>

                <span>
                  Standard
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/50">
                  Photos
                </span>

                <span>
                  6 photographs
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/50">
                  Status
                </span>

                <span className="text-[#C9A96E]">
                  Preparing
                </span>
              </div>

            </div>
          </div>

          {/* Actions */}
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

            <Link
              href="/collections"
              className="bg-[#1A1A2E] px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#C9A96E]"
            >
              Explore Collections
            </Link>

            <Link
              href="/"
              className="border border-[#1A1A2E]/20 px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] transition hover:border-[#C9A96E] hover:text-[#C9A96E]"
            >
              Back to Home
            </Link>

          </div>

          <p className="mt-12 text-[10px] uppercase tracking-[0.15em] text-[#1A1A2E]/35">
            Crafted to last · Lumora Collective
          </p>

        </div>
      </section>

    </main>
  );
}