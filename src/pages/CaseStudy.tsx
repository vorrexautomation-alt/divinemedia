import { Link, Navigate, useParams } from "react-router-dom";
import { caseStudies } from "../data/content";
import { Button } from "../components/Button";
import { CtaBand } from "../components/CtaBand";
import { Reveal } from "../components/Reveal";

export function CaseStudy() {
  const { id } = useParams();
  const study = caseStudies.find((c) => c.id === id);

  if (!study) return <Navigate to="/work" replace />;

  const sections = [
    { label: "Goal", body: study.goal },
    { label: "Strategy", body: study.strategy },
    { label: "Execution", body: study.execution },
    { label: "Result", body: study.result },
  ];

  return (
    <>
      <section className="bg-off-white pt-28 md:pt-36">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <Link
              to="/work"
              className="text-sm text-gold-dim transition-colors duration-250 ease-out hover:text-charcoal"
            >
              ← All work
            </Link>
            <div className="mt-8 grid gap-8 border-b border-line pb-12 md:grid-cols-12 md:pb-16">
              <div className="md:col-span-8">
                <p className="text-xs uppercase tracking-[0.18em] text-grey">
                  {study.category} · {study.industry}
                </p>
                <h1 className="mt-4 text-4xl font-medium tracking-tight md:text-6xl">
                  {study.client}
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-charcoal/65">
                  {study.headline}
                </p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <p className="text-xs uppercase tracking-[0.18em] text-grey">Key metric</p>
                <p className="mt-3 text-2xl font-medium text-gold-dim md:text-3xl">
                  {study.metric}
                </p>
                {study.metricNote && (
                  <p className="mt-2 text-xs text-grey">{study.metricNote}</p>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="mt-10 overflow-hidden md:mt-14">
              <img
                src={study.image}
                alt={`${study.client} case study`}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </Reveal>

          <div className="mt-16 grid gap-0 border-t border-line md:mt-20">
            {sections.map((section, i) => (
              <Reveal key={section.label} delay={i * 40}>
                <div className="grid gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-8 md:py-12">
                  <p className="text-xs uppercase tracking-[0.18em] text-gold-dim md:col-span-3">
                    {section.label}
                  </p>
                  <p className="max-w-2xl text-base leading-relaxed text-charcoal/75 md:col-span-9 md:text-lg">
                    {section.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {study.gallery.length > 1 && (
            <div className="mt-16 grid gap-4 md:mt-20 md:grid-cols-2">
              {study.gallery.slice(1).map((src, i) => (
                <Reveal key={src} delay={i * 60}>
                  <img
                    src={src}
                    alt={`${study.client} work ${i + 2}`}
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                </Reveal>
              ))}
            </div>
          )}

          <Reveal>
            <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-line py-14 md:mt-20 md:flex-row md:items-center">
              <p className="text-xl font-medium tracking-tight md:text-2xl">
                Want similar results for your brand?
              </p>
              <Button to="/contact">Start a project →</Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
