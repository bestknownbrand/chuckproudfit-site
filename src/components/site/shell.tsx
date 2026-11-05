import type { ReactNode } from "react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/about", label: "About" },
  { to: "/speaking", label: "Speaking" },
  { to: "/consulting", label: "Consulting" },
  { to: "/writing", label: "Writing" },
  { to: "/podcast", label: "Podcast" },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
        <div className="wrap flex items-center justify-between gap-6 py-4">
          <Link to="/" className="leading-none" onClick={() => setOpen(false)}>
            <span className="block font-serif text-[1.35rem] font-medium tracking-tight">Chuck</span>
            <span className="block font-serif text-[1.35rem] font-medium tracking-tight">Proudfit</span>
          </Link>
          <nav className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[0.95rem] text-ink/80 hover:text-ink"
                activeProps={{ className: "text-ink" }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink"
            >
              Book Chuck
            </Link>
          </nav>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-line lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {open ? (
          <nav className="wrap flex flex-col gap-1 pb-5 lg:hidden">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="py-3 text-lg"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-2 rounded-full bg-accent px-5 py-3 text-center font-medium text-accent-ink"
              onClick={() => setOpen(false)}
            >
              Book Chuck
            </Link>
          </nav>
        ) : null}
      </header>
      <main>{children}</main>
      <footer className="mt-8 border-t border-line">
        <div className="wrap grid gap-12 py-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-serif text-3xl leading-none">
              Chuck
              <br />
              Proudfit
            </p>
            <p className="mt-4 max-w-xs text-muted">
              Leaders and cities putting faith to work. Deployed, not just employed.
            </p>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 md:col-span-8">
            <FooterCol title="Companies">
              <a href="https://skillsource.com/" className="hover:text-ink">
                SKILLSOURCE®
              </a>
              <span className="text-muted">Founder and president, 1995</span>
            </FooterCol>
            <FooterCol title="Ministry & media">
              <a href="https://atworkonpurpose.org/" className="hover:text-ink">
                At Work On Purpose
              </a>
              <span className="text-muted">Founded 2003 · board president</span>
              <Link to="/podcast" className="hover:text-ink">
                Vocation Transformation
              </Link>
              <a href="https://atworkonpurpose.org/mission2monday/" className="hover:text-ink">
                Mission to Monday
              </a>
              <span className="text-muted">VERIFY public name and URL</span>
              <span>
                Inside Out <span className="text-muted">· VERIFY</span>
              </span>
            </FooterCol>
            <FooterCol title="Boards & affiliations">
              <a href="https://www.transformourworld.org/" className="hover:text-ink">
                Transform Our World
              </a>
              <span>NET · Neighborhoods Embracing Transformation · co-founder</span>
              <span>Good Cities</span>
              <span>Self Sustaining Enterprises</span>
              <span>Nuway Foundation</span>
            </FooterCol>
          </div>
        </div>
        <div className="wrap flex flex-col gap-4 border-t border-line py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            <Link to="/books" className="hover:text-ink">
              Books
            </Link>
            : BIZNISTRY® (co-author) · Citywide Workplace Ministry in a Box
          </p>
          <p>
            <Link to="/media" className="hover:text-ink">
              Media
            </Link>
            <span> · © {new Date().getFullYear()} Chuck Proudfit</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 text-[0.95rem]">
      <p className="label-kicker mb-2">{title}</p>
      {children}
    </div>
  );
}

export function PageIntro({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: ReactNode;
  lede: string;
}) {
  return (
    <header className="wrap pb-12 pt-16 md:pt-24">
      <p className="label-kicker">{kicker}</p>
      <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">{lede}</p>
    </header>
  );
}
