import { useMemo, useState } from "react";
import { caseStudies } from "../data/content";
import { CaseStudyCard } from "../components/CaseStudyCard";
import { CtaBand } from "../components/CtaBand";
import { Reveal } from "../components/Reveal";
import { cn } from "../utils/cn";

const filters = ["All", "Social Media", "Website", "SEO", "Brand", "Content"] as const;

export function Work() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const filtered = useMemo(() => {
    if (active === "All") return caseStudies;
    return caseStudies.filter((c) => c.category === active);
  }, [active]);

  return (
    <>
      <section className="bg-off-white pt-28 md:pt-36">
        <div className="mx-auto max-w-7xl px-5 pb-12 md:px-8 md:pb-16">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.22em] text-gold-dim">Work</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-medium tracking-tight md:text-6xl">
              Case studies & client work.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-charcoal/65 md:text-lg">
              Real engagements across the UAE. Metrics marked as placeholders are waiting on verified client results—nothing invented.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-10 flex flex-wrap gap-2 border-b border-line pb-6">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActive(filter)}
                  className={cn(
                    "px-4 py-2 text-sm transition-colors duration-250 ease-out",
                    active === filter
                      ? "bg-charcoal text-white"
                      : "text-charcoal/60 hover:text-charcoal"
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((study, i) => (
              <CaseStudyCard key={study.id} study={study} delay={i * 50} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="py-20 text-center text-sm text-grey">No projects in this category yet.</p>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
