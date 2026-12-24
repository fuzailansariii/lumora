import Link from "next/link";
import Container from "../components/common/Container";
import PhotoUploader from "../components/creator/PhotoUploader";

export default function CreatePage() {
  return (
    <main className="min-h-screen bg-[#f9f9f6] pt-20">

      {/* Header */}
      <section className="border-b border-black/10 bg-white">
        <Container>
          <div className="py-16 md:py-20">

            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#775a19]">
              Create Your Photobook
            </p>

            <h1 className="serif mt-5 max-w-3xl text-5xl leading-[1.05] text-[#111c2c] sm:text-6xl">
              Turn your memories into something worth keeping.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#555] sm:text-lg">
              Upload your favorite photographs and begin creating
              a beautiful photobook designed around your story.
            </p>

          </div>
        </Container>
      </section>

      {/* Creator */}
      <section className="py-16 md:py-24">
        <Container>

          <div className="grid gap-12 lg:grid-cols-[1fr_320px]">

            {/* Main */}
            <div>

              <div className="mb-8">
                <p className="text-xs uppercase tracking-[0.18em] text-[#775a19]">
                  Step 01
                </p>

                <h2 className="serif mt-2 text-3xl text-[#111c2c]">
                  Add your photographs
                </h2>
              </div>

              <PhotoUploader />

            </div>

            {/* Sidebar */}
            <aside className="h-fit border border-black/10 bg-white p-7">

              <p className="text-xs uppercase tracking-[0.18em] text-[#775a19]">
                Your Photobook
              </p>

              <h3 className="serif mt-3 text-2xl text-[#111c2c]">
                New Memory Book
              </h3>

              <div className="my-6 border-t border-black/10" />

              <div className="space-y-5 text-sm">

                <div className="flex justify-between">
                  <span className="text-[#777]">
                    Photos
                  </span>

                  <span className="text-[#111c2c]">
                    0
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#777]">
                    Format
                  </span>

                  <span className="text-[#111c2c]">
                    Standard
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#777]">
                    Pages
                  </span>

                  <span className="text-[#111c2c]">
                    24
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

              <Link
  href="/create/format"
  className="mt-7 block w-full bg-[#111c2c] px-6 py-4 text-center text-xs font-medium uppercase tracking-[0.15em] text-white transition hover:bg-[#775a19]"
>
  Continue
</Link>

            </aside>

          </div>

        </Container>
      </section>

    </main>
  );
}