"use client";

interface LayoutCardProps {
  title: string;
  description: string;
  photoCount: number;
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

export default function LayoutCard({
  title,
  description,
  photoCount,
  selected,
  onClick,
  children,
}: LayoutCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full border p-5 text-left transition-all duration-300 ${
        selected
          ? "border-[#775a19] bg-[#f5f0e8]"
          : "border-[#d9d5cc] bg-white hover:border-[#775a19]"
      }`}
    >
      <div className="flex gap-5">

        {/* Layout Preview */}
        <div className="flex h-28 w-24 shrink-0 items-center justify-center bg-[#eee9df] p-2">
          {children}
        </div>

        {/* Content */}
        <div className="flex flex-1 items-start justify-between gap-4">

          <div>
            <div className="flex items-center gap-3">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                  selected
                    ? "border-[#775a19]"
                    : "border-[#999]"
                }`}
              >
                {selected && (
                  <span className="h-2.5 w-2.5 rounded-full bg-[#775a19]" />
                )}
              </span>

              <h3 className="font-serif text-xl text-[#111c2c]">
                {title}
              </h3>
            </div>

            <p className="mt-3 text-sm leading-6 text-[#666]">
              {description}
            </p>

            <p className="mt-3 text-[10px] uppercase tracking-[0.15em] text-[#775a19]">
              {photoCount}{" "}
              {photoCount === 1 ? "Photo" : "Photos"} per page
            </p>
          </div>

        </div>
      </div>
    </button>
  );
}