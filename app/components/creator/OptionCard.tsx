"use client";

interface OptionCardProps {
  title: string;
  description: string;
  price?: string;
  selected: boolean;
  onClick: () => void;
}

export default function OptionCard({
  title,
  description,
  price,
  selected,
  onClick,
}: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full border p-5 text-left transition duration-300 ${
        selected
          ? "border-[#775a19] bg-[#f5f0e8]"
          : "border-black/10 bg-white hover:border-[#775a19]/50"
      }`}
    >
      <div className="flex items-start justify-between gap-5">

        <div className="flex items-start gap-4">

          {/* Radio */}
          <span
            className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
              selected
                ? "border-[#775a19]"
                : "border-[#999]"
            }`}
          >
            {selected && (
              <span className="h-2.5 w-2.5 rounded-full bg-[#775a19]" />
            )}
          </span>

          <div>
            <h3 className="serif text-xl text-[#111c2c]">
              {title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#777]">
              {description}
            </p>
          </div>

        </div>

        {price && (
          <span className="shrink-0 text-sm text-[#555]">
            {price}
          </span>
        )}

      </div>
    </button>
  );
}