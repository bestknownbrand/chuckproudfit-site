"use client";

import { useEffect, useState } from "react";

const links = [
  ["/about", "About"],
  ["/speaking", "Speaking"],
  ["/consulting", "Consulting"],
  ["/writing", "Writing"],
  ["/podcast", "Podcast"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      if (!target) return;
      if (target.closest(".nav-toggle")) return;
      if (open && !target.closest("#site-nav")) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  function close() {
    setOpen(false);
  }

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a className="wordmark" href="/" onClick={close}>
          <span>chuck</span>proudfit
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open ? "true" : "false"}
          aria-controls="site-nav"
          aria-label="Menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span></span>
        </button>
        <nav className={open ? "nav-links open" : "nav-links"} id="site-nav" aria-label="Primary">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={close}>
              {label}
            </a>
          ))}
          <a className="btn" href="#contact" data-interest="Speaking" onClick={close}>
            Book Chuck
          </a>
        </nav>
      </div>
    </header>
  );
}
