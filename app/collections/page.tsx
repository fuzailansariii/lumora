import Navbar from "../components/layout/Navbar";

import  Footer  from "@/app/components/footer";

import CollectionHero from "../components/collections/CollectionHero";
import CollectionGrid from "../components/collections/CollectionGrid";

import Container from "../components/common/Container";

export default function CollectionsPage() {
  return (
    <>
      <Navbar />

      <main className="pt-20">

        {/* Hero */}
        <CollectionHero />

        {/* Collections */}
        <section className="bg-[#f9f9ff] py-20 md:py-28">
          <Container>

            <div className="mb-12 flex items-end justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#775a19]">
                  Explore
                </p>

                <h2 className="serif mt-3 text-3xl text-[#111c2c] md:text-4xl">
                  Find your story
                </h2>
              </div>

              <p className="hidden text-sm text-[#777] sm:block">
                {4} collections
              </p>
            </div>

            <CollectionGrid />

          </Container>
        </section>

      </main>

      <Footer />
    </>
  );
}