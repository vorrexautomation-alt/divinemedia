import { Button } from "./Button";
import { Reveal } from "./Reveal";

export function CtaBand() {
  return (
    <section className="bg-grain bg-charcoal text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-center md:px-8 md:py-28">
        <Reveal>
          <h2 className="max-w-xl text-3xl font-medium tracking-tight md:text-5xl">
            Ready to transform your brand?
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <Button to="/contact">Get in touch →</Button>
        </Reveal>
      </div>
    </section>
  );
}
