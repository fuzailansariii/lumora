import Container from "../common/Container";

export default function CollectionHero() {
  return (
    <section className="border-b border-black/10 py-20 md:py-28">
      <Container>
        <div className="mx-auto max-w-4xl text-center">

          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#775a19]">
            The Collections
          </p>

          <h1 className="serif mt-5 text-5xl leading-[1.05] text-[#111c2c] sm:text-6xl md:text-7xl">
            Give your memories
            <br />
            a place to live.
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#44474d]">
            Thoughtfully designed photobooks for the stories
            you want to remember, revisit and pass down.
          </p>

        </div>
      </Container>
    </section>
  );
}