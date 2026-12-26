import Link from "next/link";

export default function CollectionNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f9f9ff] px-6">
      <div className="max-w-xl text-center">

        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#775a19]">
          Collection Not Found
        </p>

        <h1 className="serif mt-5 text-5xl text-[#111c2c]">
          This story does not exist.
        </h1>

        <p className="mt-5 leading-7 text-[#555]">
          The collection you are looking for may have been
          moved or is no longer available.
        </p>

        <Link
          href="/collections"
          className="mt-8 inline-flex bg-[#111c2c] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white transition hover:bg-[#775a19]"
        >
          Back to Collections
        </Link>

      </div>
    </main>
  );
}