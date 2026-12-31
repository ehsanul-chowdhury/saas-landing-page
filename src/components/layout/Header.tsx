"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/config/site";
import { Cta } from "@/components/ui/Cta";
import { Logo } from "@/components/ui/Logo";

const sections = nav.filter((n) => n.href.startsWith("/#")).map((n) => n.href);

export function Header() {
  const path = usePathname();
  const [current, setCurrent] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setCurrent(
        sections.findLast((href) => {
          const section = document.getElementById(href.slice(2));
          return section && section.getBoundingClientRect().top < innerHeight * 0.4;
        }) ?? "",
      );
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160);
        last = y;
      }
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [path]);

  const close = () => drawer.current?.close();
  const links = nav.map((n) => (
    <Link
      key={n.href}
      href={n.href}
      onClick={close}
      aria-current={n.href === current ? "location" : undefined}
    >
      {n.label}
    </Link>
  ));

  return (
    <header
      className={`header ${scrolled ? "is-scrolled" : ""} ${hidden ? "is-hidden" : ""}`}
      onFocus={() => setHidden(false)}
    >
      <div className="header-row">
        <Link href="/" className="header-home" aria-label={`${site.name} home`}>
          <Logo />
        </Link>
        <nav className="header-nav" aria-label="Main">
          {links}
        </nav>
        <div className="header-actions">
          <Link href={site.signinUrl}>Sign in</Link>
          <Cta href={site.signupUrl}>{site.cta}</Cta>
        </div>
        <button
          type="button"
          className="burger"
          aria-label="Open menu"
          onClick={() => drawer.current?.showModal()}
        >
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
            <path d="M2 4.500h16M2 10h16M2 15.500h16" />
          </svg>
        </button>
      </div>
      <dialog
        ref={drawer}
        className="drawer"
        data-lenis-prevent
        aria-label="Menu"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="drawer-body">
          <button
            type="button"
            className="burger drawer-close"
            aria-label="Close menu"
            onClick={close}
          >
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              <path d="m4 4 12 12M16 4 4 16" />
            </svg>
          </button>
          <nav aria-label="Mobile">{links}</nav>
          <div className="drawer-actions" onClick={close}>
            <Cta href={site.signupUrl}>{site.cta}</Cta>
            <Link href={site.signinUrl}>Sign in</Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}
