import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data/content";
import { Button } from "./Button";
import { cn } from "../utils/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const darkHero = isHome && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-250 ease-out",
          darkHero
            ? "bg-transparent text-white"
            : "glass-nav-light border-b border-line/70 text-charcoal"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
          <Link
            to="/"
            className="text-[15px] font-medium tracking-[0.04em] transition-colors duration-250 ease-out"
          >
            Divine Media
          </Link>

          <nav className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  cn(
                    "relative text-sm tracking-wide transition-colors duration-250 ease-out after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-250 after:ease-out hover:after:scale-x-100",
                    isActive && "after:scale-x-100",
                    darkHero ? "text-white/85 hover:text-white" : "text-charcoal/80 hover:text-charcoal"
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button
              to="/contact"
              variant={darkHero ? "outline-light" : "gold"}
              className="!py-2.5 !text-[13px]"
            >
              Start a project →
            </Button>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            className="md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-40 bg-charcoal text-white transition-all duration-300 ease-out md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="flex h-full flex-col px-5 pb-10 pt-24">
          <nav className="flex flex-1 flex-col gap-1">
            {navLinks.map((link, i) => (
              <NavLink
                key={link.href}
                to={link.href}
                className="border-b border-white/10 py-5 text-3xl font-medium tracking-tight transition-colors duration-250 ease-out hover:text-gold"
                style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <Button to="/contact" className="w-full">
            Start a project →
          </Button>
        </div>
      </div>
    </>
  );
}
