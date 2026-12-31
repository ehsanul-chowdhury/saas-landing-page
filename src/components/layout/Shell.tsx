import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import { CursorTrail } from "@/components/effects/CursorTrail";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Logo } from "@/components/ui/Logo";

export function MarketingShell({ children, before }: { children: ReactNode; before?: ReactNode }) {
  return (
    <div className="landing">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <CursorTrail />
      {before}
      <div className="guides" aria-hidden="true">
        <i className="rail rail-l" />
        <i className="rail rail-r" />
      </div>
      <Header />
      <main id="content">{children}</main>
      <Footer />
    </div>
  );
}

export function SimpleShell({ children }: { children: ReactNode }) {
  return (
    <div className="simple">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="simple-header">
        <div>
          <Link href="/" aria-label={`${site.name} home`}>
            <Logo />
          </Link>
          <nav aria-label="Main">
            <Link href={site.demoUrl}>Live demo</Link>
          </nav>
          <Link className="simple-signin" href={site.signinUrl}>
            Sign in
          </Link>
          <Link className="simple-cta" href={site.signupUrl}>
            {site.cta}
          </Link>
        </div>
      </header>
      <main id="content">{children}</main>
      <Footer />
    </div>
  );
}
