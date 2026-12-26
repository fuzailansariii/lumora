import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Choose Your Story",
    description:
      "Select a collection and decide which memories deserve a permanent place in your archive.",
  },
  {
    number: "02",
    title: "Curate Your Pages",
    description:
      "Arrange your photographs with layouts designed to give every image the space it deserves.",
  },
  {
    number: "03",
    title: "We Craft Your Book",
    description:
      "Our team prints, binds and carefully finishes your photobook before sending it to you.",
  },
  {
    number: "04",
    title: "Keep It Forever",
    description:
      "Your finished archive arrives ready to live on your bookshelf and in your family's story.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="bg-[#f9f9ff] py-24 md:py-32"
    >
      <Container>

        {/* Heading */}
        <SectionHeading
          eyebrow="The Process"
          title="Simple by design. Meaningful by nature."
          description="Creating your archive should feel as effortless as remembering the moments inside it."
          align="center"
        />

        {/* Steps */}
        <div className="relative mt-16">

          {/* Desktop Connecting Line */}
          <div className="absolute left-0 right-0 top-5 hidden h-px bg-[#111c2c]/10 lg:block" />

          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

            {processSteps.map((step) => (
              <article
                key={step.number}
                className="group relative"
              >

                {/* Number Circle */}
                <div className="relative z-10 flex h-10 w-10 items-center justify-center border border-[#775a19] bg-[#f9f9ff] transition-all duration-500 group-hover:bg-[#775a19]">
                  <span className="text-[10px] font-medium tracking-wider text-[#775a19] transition-colors group-hover:text-white">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="serif mt-7 text-2xl leading-tight text-[#111c2c]">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#44474d]">
                  {step.description}
                </p>

              </article>
            ))}

          </div>
        </div>

      </Container>
    </section>
  );
}