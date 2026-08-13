import { useState } from "react";
import { Link } from "react-router-dom";
import { services } from "../data/content";
import { cn } from "../utils/cn";
import { Reveal } from "./Reveal";

type ServiceListProps = {
  expandable?: boolean;
  limit?: number;
};

export function ServiceList({ expandable = false, limit }: ServiceListProps) {
  const items = limit ? services.slice(0, limit) : services;
  const [openId, setOpenId] = useState<string | null>(expandable ? items[0]?.id ?? null : null);

  return (
    <div className="border-t border-line">
      {items.map((service, index) => {
        const isOpen = expandable && openId === service.id;

        return (
          <Reveal key={service.id} delay={index * 40}>
            <div className="border-b border-line">
              {expandable ? (
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : service.id)}
                  className={cn(
                    "group grid w-full grid-cols-[auto_1fr_auto] items-start gap-4 px-0 py-7 text-left transition-colors duration-250 ease-out md:grid-cols-[5rem_1fr_auto] md:gap-8 md:py-9",
                    isOpen ? "bg-charcoal text-white" : "bg-transparent hover:bg-charcoal hover:text-white"
                  )}
                >
                  <span
                    className={cn(
                      "pl-5 text-sm tracking-[0.14em] transition-colors duration-250 ease-out md:pl-8",
                      isOpen ? "text-gold" : "text-grey group-hover:text-gold"
                    )}
                  >
                    {service.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-medium tracking-tight md:text-3xl">{service.title}</h3>
                    <p
                      className={cn(
                        "mt-2 max-w-2xl text-sm leading-relaxed transition-colors duration-250 ease-out md:text-base",
                        isOpen ? "text-white/65" : "text-charcoal/60 group-hover:text-white/65"
                      )}
                    >
                      {service.short}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "pr-5 text-sm transition-colors duration-250 ease-out md:pr-8",
                      isOpen ? "text-gold" : "text-grey group-hover:text-gold"
                    )}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
              ) : (
                <Link
                  to={`/services?s=${service.id}`}
                  className="group grid grid-cols-[auto_1fr] items-start gap-4 px-0 py-7 transition-colors duration-250 ease-out hover:bg-charcoal hover:text-white md:grid-cols-[5rem_1fr] md:gap-8 md:py-9"
                >
                  <span className="pl-5 text-sm tracking-[0.14em] text-grey transition-colors duration-250 ease-out group-hover:text-gold md:pl-8">
                    {service.number}
                  </span>
                  <div className="min-w-0 pr-5 md:pr-8">
                    <h3 className="text-xl font-medium tracking-tight md:text-3xl">{service.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-charcoal/60 transition-colors duration-250 ease-out group-hover:text-white/65 md:text-base">
                      {service.short}
                    </p>
                  </div>
                </Link>
              )}

              {isOpen && (
                <div className="bg-charcoal px-5 pb-10 text-white md:px-8">
                  <div className="grid gap-10 border-t border-white/10 pt-8 md:grid-cols-12">
                    <p className="max-w-xl text-sm leading-relaxed text-white/70 md:col-span-5 md:text-base">
                      {service.description}
                    </p>
                    <div className="md:col-span-3">
                      <p className="text-xs uppercase tracking-[0.18em] text-gold">What&apos;s included</p>
                      <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                        {service.includes.map((item) => (
                          <li key={item} className="border-b border-white/10 pb-2.5 last:border-0">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="md:col-span-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-gold">Process</p>
                      <ol className="mt-4 space-y-3">
                        {service.process.map((step, i) => (
                          <li key={step} className="flex gap-3 text-sm text-white/70">
                            <span className="text-gold">{String(i + 1).padStart(2, "0")}</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
