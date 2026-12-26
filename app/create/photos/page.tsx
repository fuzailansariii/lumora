"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const sampleImages = [
  {
    id: 1,
    src: "/images/books-detail.png",
  },
  {
    id: 2,
    src: "/images/collection-family.png",
  },
  {
    id: 3,
    src: "/images/collection-travel.png",
  },
  {
    id: 4,
    src: "/images/craftsmanship.png",
  },
  {
    id: 5,
    src: "/images/materials.png",
  },
  {
    id: 6,
    src: "/images/process.png",
  },
];

type Photo = {
  id: string | number;
  src: string;
  name?: string;
};

export default function PhotosPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [photos, setPhotos] = useState<Photo[]>(sampleImages);
  const [selectedIds, setSelectedIds] = useState<(string | number)[]>([
    1,
    2,
    3,
    4,
  ]);

  const togglePhoto = (id: string | number) => {
    setSelectedIds((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }

      return [...current, id];
    });
  };

  const removePhoto = (id: string | number) => {
    setPhotos((current) => current.filter((photo) => photo.id !== id));

    setSelectedIds((current) =>
      current.filter((item) => item !== id)
    );
  };

  const handleUpload = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = event.target.files;

    if (!files) return;

    const newPhotos: Photo[] = Array.from(files).map((file) => ({
      id: `${file.name}-${file.lastModified}`,
      src: URL.createObjectURL(file),
      name: file.name,
    }));

    setPhotos((current) => [...current, ...newPhotos]);

    setSelectedIds((current) => [
      ...current,
      ...newPhotos.map((photo) => photo.id),
    ]);

    event.target.value = "";
  };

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
            href="/create/format"
            className="text-xs uppercase tracking-[0.15em] text-[#1A1A2E]/60 transition hover:text-[#C9A96E]"
          >
            Back
          </Link>

        </div>
      </header>

      {/* Heading */}
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-16">

        <p className="text-xs uppercase tracking-[0.25em] text-[#C9A96E]">
          Your Photographs
        </p>

        <h1 className="mt-4 font-serif text-5xl font-bold tracking-[-1px] md:text-[58px]">
          Add your memories
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-7 text-[#1A1A2E]/65">
          Upload the photographs you want to include in your photobook.
          You can select as many photographs as you like.
        </p>

      </section>

      {/* Main */}
      <section className="border-y border-[#1A1A2E]/10 bg-[#F5F3ED]">

        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1fr_380px]">

          {/* Photos */}
          <div>

            {/* Upload bar */}
            <div className="flex flex-col justify-between gap-5 border border-[#1A1A2E]/10 bg-white p-6 sm:flex-row sm:items-center">

              <div>
                <p className="font-serif text-2xl">
                  Your photos
                </p>

                <p className="mt-1 text-sm text-[#1A1A2E]/55">
                  {selectedIds.length} photos selected
                </p>
              </div>

              <div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleUpload}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-[#1A1A2E] px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#C9A96E]"
                >
                  Upload Photos
                </button>

              </div>

            </div>

            {/* Photo grid */}
            {photos.length > 0 ? (
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">

                {photos.map((photo) => {
                  const selected = selectedIds.includes(photo.id);

                  return (
                    <div
                      key={photo.id}
                      className={`group relative overflow-hidden border bg-white ${
                        selected
                          ? "border-[#C9A96E]"
                          : "border-[#1A1A2E]/10"
                      }`}
                    >

                      {/* Image */}
                      <button
                        type="button"
                        onClick={() => togglePhoto(photo.id)}
                        className="relative block aspect-square w-full"
                      >
                        <Image
                          src={photo.src}
                          alt={photo.name || "Photobook photo"}
                          fill
                          className="object-cover transition duration-300 group-hover:scale-105"
                          unoptimized={photo.src.startsWith("blob:")}
                        />

                        {/* Overlay */}
                        <div
                          className={`absolute inset-0 transition ${
                            selected
                              ? "bg-[#1A1A2E]/10"
                              : "bg-transparent group-hover:bg-[#1A1A2E]/10"
                          }`}
                        />

                        {/* Checkbox */}
                        <div
                          className={`absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border bg-white ${
                            selected
                              ? "border-[#C9A96E]"
                              : "border-white/80"
                          }`}
                        >
                          {selected && (
                            <span className="text-sm font-bold text-[#C9A96E]">
                              ✓
                            </span>
                          )}
                        </div>
                      </button>

                      {/* Remove */}
                      <button
                        type="button"
                        onClick={() => removePhoto(photo.id)}
                        className="absolute right-3 top-3 hidden h-7 w-7 items-center justify-center rounded-full bg-[#1A1A2E]/80 text-xs text-white group-hover:flex"
                        aria-label="Remove photo"
                      >
                        ×
                      </button>

                    </div>
                  );
                })}

              </div>
            ) : (
              <div className="mt-8 flex min-h-80 flex-col items-center justify-center border border-dashed border-[#1A1A2E]/20 bg-white px-6 text-center">

                <div className="text-4xl text-[#C9A96E]">
                  +
                </div>

                <h3 className="mt-4 font-serif text-2xl">
                  Add your first photograph
                </h3>

                <p className="mt-2 text-sm text-[#1A1A2E]/55">
                  Upload JPG, PNG or other image files.
                </p>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-6 border border-[#1A1A2E] px-6 py-3 text-xs uppercase tracking-[0.18em] transition hover:bg-[#1A1A2E] hover:text-white"
                >
                  Choose Photos
                </button>

              </div>
            )}

          </div>

          {/* Summary */}
          <aside className="h-fit border border-[#1A1A2E]/10 bg-white p-8">

            <p className="text-xs uppercase tracking-[0.2em] text-[#C9A96E]">
              Your Photobook
            </p>

            <h2 className="mt-5 font-serif text-3xl">
              New Memory Book
            </h2>

            <div className="my-8 border-t border-[#1A1A2E]/10" />

            <div className="space-y-5 text-sm">

              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/55">
                  Format
                </span>

                <span>Portrait</span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/55">
                  Size
                </span>

                <span>Standard</span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/55">
                  Cover
                </span>

                <span>Linen</span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/55">
                  Layout
                </span>

                <span>Four Photos</span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#1A1A2E]/55">
                  Photos
                </span>

                <span>{selectedIds.length}</span>
              </div>

            </div>

            <div className="my-8 border-t border-[#1A1A2E]/10" />

            <div className="flex items-end justify-between">

              <span className="text-sm text-[#1A1A2E]/55">
                Starting from
              </span>

              <span className="font-serif text-3xl">
                $280
              </span>

            </div>

            <Link
              href="/create/preview"
              className={`mt-8 block w-full px-6 py-4 text-center text-xs font-medium uppercase tracking-[0.18em] transition ${
                selectedIds.length > 0
                  ? "bg-[#1A1A2E] text-white hover:bg-[#C9A96E]"
                  : "pointer-events-none bg-[#1A1A2E]/20 text-[#1A1A2E]/40"
              }`}
            >
              Continue
            </Link>

          </aside>

        </div>

      </section>
    </main>
  );
}