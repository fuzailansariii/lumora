import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

interface StandardItem {
  number: string;
  title: string;
  description: string;
}

const standards: StandardItem[] = [
  {
    number: "01",
    title: "Emotional Essence",
    description:
      "Design that prioritizes feeling. Curated layouts let your images breathe while keeping your story at the center.",
  },
  {
    number: "02",
    title: "Meticulous Craft",
    description:
      "Every book is crafted with premium materials and archival-quality paper, made to be held and revisited.",
  },
  {
    number: "03",
    title: "Made to Last",
    description:
      "Your memories deserve more than a camera roll. We create books designed to become part of your family archive.",
  },
];

export default function StandardSection() {
  return (
    <section className="bg-white py-24 md:py-32">
      <Container>

        {/* Section Heading */}
        <SectionHeading
          eyebrow="The Lumora Standard"
          title="Designed to become part of your legacy."
          description="Every Lumora book is created around one simple idea: your memories deserve a permanent place in your story."
          align="center"
        />

        {/* Standards */}
        <div className="mt-16 grid border-y border-[#111c2c]/10 md:grid-cols-3">

          {standards.map((standard, index) => (
            <article
              key={standard.number}
              className={`
                group
                px-6
                py-10
                transition-all
                duration-500
                hover:bg-[#f5f0e8]
                md:px-8
                lg:px-10
                ${
                  index !== 0
                    ? "border-t border-[#111c2c]/10 md:border-l md:border-t-0"
                    : ""
                }
              `}
            >

              {/* Number */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium tracking-[0.2em] text-[#775a19]">
                  {standard.number}
                </span>

                <span className="h-px w-10 bg-[#775a19]/40 transition-all duration-500 group-hover:w-16" />
              </div>

              {/* Title */}
              <h3 className="serif mt-7 text-2xl leading-tight text-[#111c2c] md:text-3xl">
                {standard.title}
              </h3>

              {/* Description */}
              <p className="mt-5 text-sm leading-7 text-[#44474d]">
                {standard.description}
              </p>

            </article>
          ))}

        </div>

      </Container>
    </section>
  );
}