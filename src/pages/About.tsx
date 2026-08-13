import { about } from "../data/content";
import { CtaBand } from "../components/CtaBand";
import { Reveal } from "../components/Reveal";

export function About() {
  return (
    <>
      <section className="bg-off-white pt-28 md:pt-36">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.22em] text-gold-dim">About</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-medium tracking-tight md:text-6xl">
              A Dubai agency built for clarity and growth.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/65">
              {about.mission}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-14 overflow-hidden md:mt-20">
              <img
                src={about.officeImage}
                alt="Divine Media office"
                className="aspect-[21/9] w-full object-cover md:aspect-[24/9]"
              />
            </div>
          </Reveal>

          <div className="mt-16 grid gap-12 border-t border-line pt-14 md:mt-20 md:grid-cols-12 md:gap-16 md:pt-20">
            <div className="md:col-span-4">
              <Reveal>
                <p className="text-xs uppercase tracking-[0.18em] text-gold-dim">Our story</p>
              </Reveal>
            </div>
            <div className="space-y-6 md:col-span-8">
              {about.story.map((para, i) => (
                <Reveal key={i} delay={i * 60}>
                  <p className="max-w-2xl text-base leading-relaxed text-charcoal/70 md:text-lg">
                    {para}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* CEO */}
          <div className="mt-20 grid gap-10 border-t border-line pt-14 md:mt-24 md:grid-cols-12 md:items-center md:gap-16 md:pt-20">
            <div className="md:col-span-5">
              <Reveal>
                <img
                  src={about.ceo.image}
                  alt={about.ceo.name}
                  className="aspect-[4/5] w-full object-cover"
                />
              </Reveal>
            </div>
            <div className="md:col-span-7">
              <Reveal delay={80}>
                <p className="text-xs uppercase tracking-[0.18em] text-gold-dim">Leadership</p>
                <h2 className="mt-4 text-3xl font-medium tracking-tight md:text-5xl">
                  {about.ceo.name}
                </h2>
                <p className="mt-2 text-sm text-grey">{about.ceo.role}</p>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/70 md:text-lg">
                  {about.ceo.bio}
                </p>
              </Reveal>
            </div>
          </div>

          {/* Team */}
          <div className="mt-20 border-t border-line pt-14 md:mt-24 md:pt-20">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.18em] text-gold-dim">Team</p>
              <h2 className="mt-4 text-3xl font-medium tracking-tight md:text-4xl">
                The people behind the work.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {about.team.map((member, i) => (
                <Reveal key={`${member.name}-${i}`} delay={i * 70}>
                  <img
                    src={member.image}
                    alt={member.name}
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <div className="mt-5 border-t border-line pt-5">
                    <h3 className="text-lg font-medium tracking-tight">{member.name}</h3>
                    <p className="mt-1 text-sm text-grey">{member.role}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-20 pb-24 md:mt-24 md:pb-28">
            <Reveal>
              <div className="border-t border-line pt-14">
                <p className="text-xs uppercase tracking-[0.18em] text-gold-dim">Mission</p>
                <p className="mt-6 max-w-3xl text-2xl font-medium leading-snug tracking-tight text-charcoal md:text-4xl">
                  {about.mission}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
