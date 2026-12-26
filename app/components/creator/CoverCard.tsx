"use client";

interface CoverCardProps {
  title: string;
  description: string;
  price: string;
  selected: boolean;
  onClick: () => void;
}

export default function CoverCard({
  title,
  description,
  price,
  selected,
  onClick,
}: CoverCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="block w-full border border-black/10 bg-white p-6 text-left"
    >
      <div className="flex items-start justify-between gap-5">

        <div className="flex items-start gap-4">

          <span
            className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
              selected
                ? "border-[#775a19]"
                : "border-[#999999]"
            }`}
          >
            {selected && (
              <span className="h-2.5 w-2.5 rounded-full bg-[#775a19]" />
            )}
          </span>

          <div>
            <h3 className="text-xl font-medium text-[#111c2c]">
              {title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#555555]">
              {description}
            </p>
          </div>

        </div>

        <span className="shrink-0 text-sm text-[#555555]">
          {price}
        </span>

      </div>
    </button>
  );
}