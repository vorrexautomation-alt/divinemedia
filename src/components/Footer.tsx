import { Link } from "react-router-dom";
import { contact, navLinks } from "../data/content";
import { socialIconFor } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-lg font-medium tracking-[0.04em]">Divine Media</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Digital marketing agency in Dubai. Strategy, creative, and performance for brands ready to grow.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.18em] text-gold">Navigate</p>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <Link to="/" className="transition-colors duration-250 ease-out hover:text-gold">
                  Home
                </Link>
              </li>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="transition-colors duration-250 ease-out hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.18em] text-gold">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <a
                  href={contact.phoneHref}
                  className="transition-colors duration-250 ease-out hover:text-gold"
                >
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={contact.emailHref}
                  className="transition-colors duration-250 ease-out hover:text-gold"
                >
                  {contact.email}
                </a>
              </li>
              <li>{contact.location}</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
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
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Divine Media. All rights reserved.</p>
          <p>Dubai, United Arab Emirates</p>
        </div>
      </div>
    </footer>
  );
}
