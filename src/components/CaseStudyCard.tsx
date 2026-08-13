import { Link } from "react-router-dom";
import type { CaseStudy } from "../data/content";
import { Reveal } from "./Reveal";

type CaseStudyCardProps = {
  study: CaseStudy;
  delay?: number;
};

export function CaseStudyCard({ study, delay = 0 }: CaseStudyCardProps) {
  return (
    <Reveal delay={delay}>
      <Link to={`/work/${study.id}`} className="group block">
        <div className="overflow-hidden bg-charcoal/5">
          <img
            src={study.image}
            alt={`${study.client} project`}
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>
        <div className="mt-5 flex items-start justify-between gap-4 border-t border-line pt-5">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-grey">{study.category}</p>
            <h3 className="mt-2 text-xl font-medium tracking-tight transition-colors duration-250 ease-out group-hover:text-gold-dim">
              {study.client}
            </h3>
            <p className="mt-1 text-sm text-charcoal/60">{study.industry}</p>
          </div>
          <p className="max-w-[10rem] text-right text-sm font-medium text-gold-dim">{study.metric}</p>
        </div>
      </Link>
    </Reveal>
  );
}
