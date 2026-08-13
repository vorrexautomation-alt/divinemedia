import { Link } from "react-router-dom";
import {
  about,
  caseStudies,
  clients,
  heroBackdrop,
  heroVisual,
  stats,
} from "../data/content";
import { Button } from "../components/Button";
import { CaseStudyCard } from "../components/CaseStudyCard";
import { CountUp } from "../components/CountUp";
import { CtaBand } from "../components/CtaBand";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { ServiceList } from "../components/ServiceList";

export function Home() {
  const featured = caseStudies.filter((c) => c.featured).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="bg-grain relative flex min-h-screen items-center overflow-hidden bg-charcoal pt-20 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: `url(${heroBackdrop})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/85 to-charcoal/60" />
        <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:items-center md:px-8 md:py-24">
          <div className="md:col-span-7">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.24em] text-gold">
                Digital Marketing Agency — Dubai, UAE
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 max-w-3xl text-4xl font-medium leading-[1.08] tracking-tight text-balance md:text-6xl lg:text-7xl">
                Marketing strategies that turn audiences into customers.
              </h1>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
                Divine Media partners with UAE brands on digital marketing, SEO,
                social, websites, content, and brand strategy—built for clarity
                and growth.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-10">
                <Button to="/work">View our work →</Button>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <Reveal delay={160} y={40}>
              <div className="relative mx-auto max-w-sm">
                <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-charcoal-tint shadow-2xl shadow-black/40">
                  <img
                    src={heroVisual}
                    alt="Campaign work on mobile"
                    className="aspect-[9/16] w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 border border-white/10 bg-charcoal px-4 py-3 text-xs tracking-wide text-white/70 md:-left-8">
                  <span className="text-gold">Live campaigns</span>
                  <span className="mx-2 text-white/20">|</span>
                  Dubai · UAE
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Client strip */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
          <Reveal>
            <p className="text-center text-xs uppercase tracking-[0.22em] text-grey">
              Trusted by 25+ brands across the UAE
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 md:grid-cols-8">
            {clients.map((client, i) => (
              <Reveal key={client} delay={i * 40}>
                <p className="text-center text-sm font-medium tracking-wide text-charcoal/30 transition-colors duration-250 ease-out hover:text-charcoal">
                  {client}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-off-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <SectionHeading
              kicker="What we do"
              title="Services built for measurable brand growth."
              description="Six integrated capabilities. One accountable partner."
            />
            <Reveal delay={80}>
              <Link
                to="/services"
                className="text-sm text-gold-dim transition-colors duration-250 ease-out hover:text-charcoal"
              >
                Explore all services →
              </Link>
            </Reveal>
          </div>
          <ServiceList />
        </div>
      </section>

      {/* Results preview */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <SectionHeading
              kicker="Selected work"
              title="Results that speak for the brand."
              description="A look at recent engagements across social, web, SEO, and brand."
            />
            <Reveal delay={80}>
              <Link
                to="/work"
                className="text-sm text-gold-dim transition-colors duration-250 ease-out hover:text-charcoal"
              >
                View all work →
              </Link>
            </Reveal>
          </div>
          <div className="grid gap-10 md:grid-cols-2">
            {featured.map((study, i) => (
              <CaseStudyCard key={study.id} study={study} delay={i * 60} />
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="bg-grain bg-charcoal text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-3 md:px-8 md:py-20">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80}>
              <div className={i > 0 ? "md:border-l md:border-white/10 md:pl-10" : ""}>
                <p className="text-5xl font-medium tracking-tight text-gold md:text-6xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-sm uppercase tracking-[0.18em] text-white/55">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* About preview */}
      <section className="bg-off-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="overflow-hidden">
              <img
                src={about.officeImage}
                alt="Divine Media team at work"
                className="aspect-[21/9] w-full object-cover md:aspect-[24/9]"
              />
            </div>
          </Reveal>
          <div className="mt-12 grid gap-10 border-t border-line pt-12 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-5">
              <Reveal>
                <p className="text-xs uppercase tracking-[0.22em] text-gold-dim">About</p>
                <h2 className="mt-4 text-3xl font-medium tracking-tight md:text-4xl">
                  Led by {about.ceo.name}
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-7">
              <Reveal delay={80}>
                <p className="text-lg leading-relaxed text-charcoal/75 md:text-xl">
                  {about.mission}
                </p>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-charcoal/60">
                  {about.story[0]}
                </p>
                <Link
                  to="/about"
                  className="mt-8 inline-block text-sm text-gold-dim transition-colors duration-250 ease-out hover:text-charcoal"
                >
                  Our story →
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
