interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={`max-w-3xl ${
        align === "center" ? "mx-auto text-center" : ""
      }`}
    >
      {eyebrow && (
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#775a19]">
          {eyebrow}
        </p>
      )}

      <h2 className="mt-4 font-[var(--font-libre-caslon)] text-4xl leading-tight text-[#111c2c] md:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-base leading-7 text-[#44474d]">
          {description}
        </p>
      )}
    </div>
  );
}