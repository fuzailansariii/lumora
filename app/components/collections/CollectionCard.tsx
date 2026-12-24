import Image from "next/image";
import Link from "next/link";

import type { Collection } from "../../../data/collections";

interface CollectionCardProps {
  collection: Collection;
}

export default function CollectionCard({
  collection,
}: CollectionCardProps) {
  return (
    <article className="group">
      {/* Image */}
      <Link
        href={`/collections/${collection.id}`}
        className="block"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-[#f5f0e8]">
          <Image
            src={collection.image}
            alt={collection.title}
            fill
            className="object-cover transition duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/10" />

          <div className="absolute bottom-5 left-5 translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="inline-flex bg-white px-5 py-3 text-[10px] font-medium uppercase tracking-[0.15em] text-[#111c2c]">
              View Collection
            </span>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="pt-5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#775a19]">
            {collection.category}
          </p>

          <span className="text-xs text-[#777]">
            {collection.price}
          </span>
        </div>

        <Link href={`/collections/${collection.id}`}>
          <h2 className="serif mt-3 text-2xl text-[#111c2c] transition-colors duration-300 group-hover:text-[#775a19]">
            {collection.title}
          </h2>
        </Link>

        <p className="mt-3 max-w-md text-sm leading-7 text-[#555]">
          {collection.description}
        </p>
      </div>
    </article>
  );
}