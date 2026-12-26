import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Container from "../../components/common/Container";
import Button from "../../components/common/Button";

import { collections } from "../../../data/collections";

interface CollectionPageProps {
  params: Promise<{
    id: string;
  }>;
}

export function generateStaticParams() {
  return collections.map((collection) => ({
    id: collection.id,
  }));
}

export default async function CollectionDetailPage({
  params,
}: CollectionPageProps) {
  const { id } = await params;

  const collection = collections.find(
    (item) => item.id === id
  );

  if (!collection) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f9f9f6] pt-20">

      {/* ================= BACK ================= */}

      <Container>
        <div className="py-7">
          <Link
            href="/collections"
            className="text-xs uppercase tracking-[0.18em] text-[#775a19] transition-opacity hover:opacity-60"
          >
            ← Back to Collections
          </Link>
        </div>
      </Container>

      {/* ================= HERO ================= */}

      <section className="pb-20 pt-8 md:pb-28">
        <Container>

          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

            {/* IMAGE */}

            <div className="relative">

              <div className="relative aspect-[4/5] overflow-hidden bg-[#eee8dc]">

                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  priority
                  className="object-cover transition duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />

              </div>

              {/* FLOATING LABEL */}

              <div className="absolute bottom-5 left-5 bg-white/95 px-5 py-4 shadow-sm backdrop-blur-sm">

                <p className="text-[10px] uppercase tracking-[0.18em] text-[#775a19]">
                  Crafted to last
                </p>

                <p className="serif mt-1 text-lg text-[#111c2c]">
                  Your story, preserved.
                </p>

              </div>

            </div>

            {/* CONTENT */}

            <div className="max-w-xl">

              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#775a19]">
                {collection.category}
              </p>

              <h1 className="serif mt-5 text-5xl leading-[1.05] text-[#111c2c] sm:text-6xl lg:text-7xl">
                {collection.title}
              </h1>

              <p className="mt-7 text-base leading-8 text-[#555] sm:text-lg">
                {collection.description}
              </p>

              {/* PRICE */}

              <div className="mt-8 border-y border-[#111c2c]/10 py-6">

                <p className="text-[10px] uppercase tracking-[0.18em] text-[#777]">
                  Starting price
                </p>

                <p className="serif mt-2 text-2xl text-[#111c2c]">
                  {collection.price}
                </p>

              </div>

              {/* BUTTONS */}

              <div className="mt-8 flex flex-wrap gap-4">

                <Button href="/create">
                  Create This Book
                </Button>

                <Button
                  href="/collections"
                  variant="outline"
                >
                  View All Collections
                </Button>

              </div>

            </div>

          </div>

        </Container>
      </section>

      {/* ================= DETAILS ================= */}

      <section className="border-t border-black/10 bg-white py-20 md:py-28">

        <Container>

          <div className="grid gap-12 md:grid-cols-3">

            {/* FORMAT */}

            <div>

              <p className="text-xs uppercase tracking-[0.18em] text-[#775a19]">
                Format
              </p>

              <h2 className="serif mt-3 text-2xl text-[#111c2c]">
                Premium Photobook
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#555]">
                Carefully designed pages with a refined and
                timeless presentation.
              </p>

            </div>

            {/* MATERIALS */}

            <div>

              <p className="text-xs uppercase tracking-[0.18em] text-[#775a19]">
                Materials
              </p>

              <h2 className="serif mt-3 text-2xl text-[#111c2c]">
                Archival Quality
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#555]">
                Premium paper and carefully selected cover
                materials designed for long-term preservation.
              </p>

            </div>

            {/* FINISH */}

            <div>

              <p className="text-xs uppercase tracking-[0.18em] text-[#775a19]">
                Finish
              </p>

              <h2 className="serif mt-3 text-2xl text-[#111c2c]">
                Hand Finished
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#555]">
                Every detail is carefully checked before your
                photobook reaches you.
              </p>

            </div>

          </div>

        </Container>

      </section>

    </main>
  );
}