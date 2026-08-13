import { useState, type FormEvent } from "react";
import { contact } from "../data/content";
import { Button } from "../components/Button";
import { Reveal } from "../components/Reveal";
import { socialIconFor } from "../components/SocialIcons";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="min-h-screen pt-16 md:pt-20">
      <div className="grid min-h-[calc(100vh-5rem)] md:grid-cols-2">
        {/* Left panel */}
        <div className="bg-charcoal px-5 py-16 text-white md:px-12 md:py-28 lg:px-16">
          <div className="mx-auto max-w-md md:mx-0">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.22em] text-gold">Contact</p>
              <h1 className="mt-5 text-4xl font-medium tracking-tight md:text-5xl">
                Let&apos;s talk about your next project.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-white/60">
                Share a little about your brand and goals. We&apos;ll respond within one business day.
              </p>
            </Reveal>

            <div className="mt-14 space-y-0 border-t border-white/10">
              <Reveal delay={60}>
                <div className="border-b border-white/10 py-6">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">Phone</p>
                  <a
                    href={contact.phoneHref}
                    className="mt-2 inline-block text-lg transition-colors duration-250 ease-out hover:text-gold"
                  >
                    {contact.phone}
                  </a>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div className="border-b border-white/10 py-6">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">Email</p>
                  <a
                    href={contact.emailHref}
                    className="mt-2 inline-block text-lg transition-colors duration-250 ease-out hover:text-gold"
                  >
                    {contact.email}
                  </a>
                </div>
              </Reveal>
              <Reveal delay={140}>
                <div className="border-b border-white/10 py-6">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">Location</p>
                  <p className="mt-2 text-lg">{contact.location}</p>
                </div>
              </Reveal>
              <Reveal delay={180}>
                <div className="py-6">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">Social</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {contact.socials.map((social) => {
                      const Icon = socialIconFor(social.name);
                      return (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={social.name}
                          className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/60 transition-all duration-250 ease-out hover:border-gold hover:text-gold"
                        >
                          <Icon className="h-4 w-4" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Right panel — form */}
        <div className="bg-white px-5 py-16 md:px-12 md:py-28 lg:px-16">
          <div className="mx-auto max-w-md md:mx-0 md:max-w-lg">
            <Reveal>
              <h2 className="text-2xl font-medium tracking-tight md:text-3xl">Send a message</h2>
              <p className="mt-3 text-sm text-charcoal/55">
                Tell us what you&apos;re working on. No spam—just a thoughtful reply.
              </p>
            </Reveal>

            {submitted ? (
              <Reveal>
                <div className="mt-14 border-t border-line pt-10">
                  <p className="text-xl font-medium tracking-tight">Message received.</p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/60">
                    Thank you. We&apos;ll be in touch at the email you provided. For anything urgent, call{" "}
                    {contact.phone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-sm text-gold-dim transition-colors duration-250 ease-out hover:text-charcoal"
                  >
                    Send another message
                  </button>
                </div>
              </Reveal>
            ) : (
              <form onSubmit={onSubmit} className="mt-12 space-y-10">
                <Reveal delay={40}>
                  <label className="block">
                    <span className="text-xs uppercase tracking-[0.16em] text-grey">Name</span>
                    <input
                      required
                      name="name"
                      type="text"
                      autoComplete="name"
                      className="mt-3 w-full border-0 border-b border-line bg-transparent py-3 text-base text-charcoal outline-none transition-colors duration-250 ease-out placeholder:text-charcoal/30 focus:border-gold-dim"
                      placeholder="Your name"
                    />
                  </label>
                </Reveal>
                <Reveal delay={80}>
                  <label className="block">
                    <span className="text-xs uppercase tracking-[0.16em] text-grey">Email</span>
                    <input
                      required
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="mt-3 w-full border-0 border-b border-line bg-transparent py-3 text-base text-charcoal outline-none transition-colors duration-250 ease-out placeholder:text-charcoal/30 focus:border-gold-dim"
                      placeholder="you@company.com"
                    />
                  </label>
                </Reveal>
                <Reveal delay={120}>
                  <label className="block">
                    <span className="text-xs uppercase tracking-[0.16em] text-grey">Message</span>
                    <textarea
                      required
                      name="message"
                      rows={4}
                      className="mt-3 w-full resize-none border-0 border-b border-line bg-transparent py-3 text-base text-charcoal outline-none transition-colors duration-250 ease-out placeholder:text-charcoal/30 focus:border-gold-dim"
                      placeholder="Project goals, timeline, or questions…"
                    />
                  </label>
                </Reveal>
                <Reveal delay={160}>
                  <Button type="submit" className="w-full md:w-auto">
                    Send message
                  </Button>
                </Reveal>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
