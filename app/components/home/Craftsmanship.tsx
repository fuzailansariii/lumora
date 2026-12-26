import Image from "next/image";

import Container from "../common/Container";
import Button from "../common/Button";

export default function Craftsmanship() {
  return (
    <section
      id="craftsmanship"
      className="bg-[#f5f0e8] py-24 md:py-32"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* =========================
              IMAGE
          ========================== */}
          <div className="relative order-2 lg:order-1">
            <div className="group relative aspect-[4/5] overflow-hidden bg-white">

              <Image
                src="/images/craftsmanship.png"
                alt="Lumora photobook craftsmanship"
                fill
                className="object-cover transition duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/10" />

            </div>

            {/* Small Label */}
            <div className="absolute bottom-5 left-5 bg-white/95 px-5 py-4 shadow-sm backdrop-blur-sm">

              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#775a19]">
                Lumora Craft
              </p>

              <p className="serif mt-1 text-lg text-[#111c2c]">
                Made with intention.
              </p>

            </div>
          </div>

          {/* =========================
              CONTENT
          ========================== */}
          <div className="order-1 max-w-xl lg:order-2">

            {/* Eyebrow */}
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#775a19]">
              Crafted With Intention
            </p>

            {/* Heading */}
            <h2 className="serif mt-5 text-4xl leading-[1.1] text-[#111c2c] sm:text-5xl md:text-6xl">
              From pixels to something you can hold.
            </h2>

            {/* Description */}
            <p className="mt-7 text-base leading-8 text-[#44474d]">
              We believe your memories should exist beyond a
              screen. Every Lumora book is thoughtfully designed,
              carefully printed, and finished by hand.
            </p>

            <p className="mt-5 text-base leading-8 text-[#44474d]">
              From the weight of the paper to the texture of the
              cover, every detail is chosen to make your memories
              feel as meaningful in your hands as they did in the
              moment.
            </p>

            {/* Features */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2">

              <div className="border-t border-[#111c2c]/15 pt-4">
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#111c2c]">
                  Archival Paper
                </p>

                <p className="mt-2 text-sm leading-6 text-[#555]">
                  Premium paper selected for lasting quality.
                </p>
              </div>

              <div className="border-t border-[#111c2c]/15 pt-4">
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#111c2c]">
                  Hand Finished
                </p>

                <p className="mt-2 text-sm leading-6 text-[#555]">
                  Every detail receives careful attention.
                </p>
              </div>

              <div className="border-t border-[#111c2c]/15 pt-4">
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#111c2c]">
                  Premium Covers
                </p>

                <p className="mt-2 text-sm leading-6 text-[#555]">
                  Beautiful materials made to be held.
                </p>
              </div>

              <div className="border-t border-[#111c2c]/15 pt-4">
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#111c2c]">
                  Built To Last
                </p>

                <p className="mt-2 text-sm leading-6 text-[#555]">
                  Designed to become part of your archive.
                </p>
              </div>

            </div>

            {/* CTA */}
            <div className="mt-9">
              <Button
                href="/collections"
                variant="outline"
              >
                Discover Our Craft
              </Button>
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}