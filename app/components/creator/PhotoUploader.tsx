"use client";

import { useRef, useState } from "react";
import Image from "next/image";

interface Photo {
  id: string;
  url: string;
  name: string;
}

export default function PhotoUploader() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = event.target.files;

    if (!files) return;

    const newPhotos: Photo[] = Array.from(files).map((file) => ({
      id: `${file.name}-${file.lastModified}`,
      url: URL.createObjectURL(file),
      name: file.name,
    }));

    setPhotos((prev) => [...prev, ...newPhotos]);
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) =>
      prev.filter((photo) => photo.id !== id)
    );
  };

  return (
    <div>

      {/* Upload Area */}
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="flex min-h-[220px] w-full flex-col items-center justify-center border border-dashed border-[#111c2c]/20 bg-[#faf9f6] px-6 text-center transition hover:border-[#775a19] hover:bg-[#f5f0e8]"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#111c2c] text-xl text-white">
          +
        </div>

        <h3 className="serif mt-5 text-2xl text-[#111c2c]">
          Upload Your Photos
        </h3>

        <p className="mt-2 text-sm text-[#777]">
          Select multiple photos from your device
        </p>

        <span className="mt-4 text-[10px] uppercase tracking-[0.18em] text-[#775a19]">
          JPG, PNG supported
        </span>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        onChange={handleFiles}
        className="hidden"
      />

      {/* Photo Count */}
      {photos.length > 0 && (
        <div className="mt-8 flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.16em] text-[#555]">
            {photos.length}{" "}
            {photos.length === 1 ? "Photo" : "Photos"} Added
          </p>

          <button
            type="button"
            onClick={() => setPhotos([])}
            className="text-xs text-[#775a19] hover:underline"
          >
            Remove All
          </button>
        </div>
      )}

      {/* Preview Grid */}
      {photos.length > 0 && (
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="group relative aspect-square overflow-hidden bg-[#f5f0e8]"
            >
              <Image
                src={photo.url}
                alt={photo.name}
                fill
                unoptimized
                className="object-cover"
              />

              <button
                type="button"
                onClick={() => removePhoto(photo.id)}
                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-sm text-[#111c2c] opacity-0 shadow-sm transition group-hover:opacity-100"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}