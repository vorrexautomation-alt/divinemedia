import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { CtaBand } from "../components/CtaBand";
import { Reveal } from "../components/Reveal";
import { ServiceList } from "../components/ServiceList";
import { services } from "../data/content";

export function Services() {
  const [params] = useSearchParams();

  useEffect(() => {
    const id = params.get("s");
    if (id) {
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
      }
    }
  }, [params]);

  return (
    <>
      <section className="bg-off-white pt-28 md:pt-36">
        <div className="mx-auto max-w-7xl px-5 pb-16 md:px-8 md:pb-20">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.22em] text-gold-dim">Services</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-medium tracking-tight md:text-6xl">
              Everything your brand needs to grow online.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-charcoal/65 md:text-lg">
              Expand any service to see what&apos;s included and how we work. Packages are scoped to your goals—not one-size templates.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto max-w-7xl px-5 pb-8 md:px-8">
          <ServiceList expandable />
        </div>

        {/* Deep sections for SEO / hash links */}
        <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
          <div className="mt-16 space-y-0 border-t border-line">
            {services.map((service, index) => (
              <Reveal key={service.id} delay={index * 30}>
                <article
                  id={service.id}
                  className="scroll-mt-28 border-b border-line py-14 md:py-16"
                >
                  <div className="grid gap-8 md:grid-cols-12">
                    <div className="md:col-span-1">
                      <span className="text-sm tracking-[0.14em] text-gold-dim">
                        {service.number}
                      </span>
                    </div>
                    <div className="md:col-span-5">
                      <h2 className="text-2xl font-medium tracking-tight md:text-4xl">
                        {service.title}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-charcoal/65">
                        {service.description}
                      </p>
                    </div>
                    <div className="md:col-span-3">
                      <p className="text-xs uppercase tracking-[0.18em] text-grey">Included</p>
                      <ul className="mt-4 space-y-2.5 text-sm text-charcoal/70">
                        {service.includes.map((item) => (
                          <li key={item} className="border-b border-line pb-2.5 last:border-0">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="md:col-span-3">
                      <p className="text-xs uppercase tracking-[0.18em] text-grey">Process</p>
                      <ol className="mt-4 space-y-3">
                        {service.process.map((step, i) => (
                          <li key={step} className="flex gap-3 text-sm text-charcoal/70">
                            <span className="text-gold-dim">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                      <p className="mt-8 text-xs leading-relaxed text-grey">
                        Pricing: scoped per engagement.{" "}
                        <span className="text-charcoal/50">[INSERT PACKAGES IF APPLICABLE]</span>
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
