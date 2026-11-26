
import { Link } from "react-router-dom"
import { Logo, Wordmark } from "./Logo"
import { Icon } from "./icons"
import { site, navLinks } from "../data/site"

function FooterLink({ link }) {
  const className =
    "group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"

  const arrow = (
    <Icon
      name="arrowRight"
      className="h-3 w-3 text-silver transition-transform duration-300 group-hover:translate-x-1"
    />
  )

  if (link.href.startsWith("/")) {
    return (
      <Link to={link.href} className={className}>
        {arrow}
        {link.label}
      </Link>
    )
  }

  return (
    <a href={link.href} className={className}>
      {arrow}
      {link.label}
    </a>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-edge bg-panel/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-3">

        {/* About */}
        <div id="about" className="scroll-mt-24">
          <div className="flex items-center gap-3">
            <Logo size={44} className="chamfer-sm" />
            <Wordmark />
          </div>

          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            Jahkors Merch is a custom sourcing platform based in {site.location}.
            Request the gadgets or clothing you want, receive a quote in ZMW,
            pay in full — and track every step inside your private sourcing portal.
          </p>

          <p className="mt-4 max-w-sm text-xs leading-relaxed text-muted/80">
            Every request, quote and delivery update happens through secure
            in-platform messaging — no external chat apps required.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-display text-xs font-bold uppercase tracking-[0.3em] text-silver">
            Navigate
          </h3>

          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <FooterLink link={link} />
              </li>
            ))}
          </ul>
        </div>

        {/* Contact and access */}
        <div id="contact" className="scroll-mt-24">
          <h3 className="font-display text-xs font-bold uppercase tracking-[0.3em] text-silver">
            Contact
          </h3>

          <ul className="mt-5 space-y-4 text-sm text-muted">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="transition-colors hover:text-ink"
              >
                {site.email}
              </a>
            </li>

            <li>{site.location}</li>

            <li className="text-xs uppercase tracking-[0.15em]">
              {site.hours}
            </li>
          </ul>

          <div className="mt-7 flex max-w-xs flex-col gap-3">
            <Link
              to="/portal"
              className="chamfer-sm flex items-center justify-between border border-edge bg-panel px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-all duration-300 hover:border-silver/60 hover:bg-panel-2"
            >
              <span className="flex items-center gap-3">
                <Icon name="user" className="h-4 w-4 text-silver" />
                Client Portal
              </span>
              <Icon name="arrowRight" className="h-4 w-4 text-silver" />
            </Link>

            <Link
              to="/admin"
              className="chamfer-sm group flex items-center justify-between border border-silver/40 bg-panel-2/70 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-silver transition-all duration-300 hover:border-silver hover:bg-panel-2 hover:text-ink"
            >
              <span className="flex items-center gap-3">
                <Icon name="lock" className="h-4 w-4 text-silver" />
                Team Administration
              </span>
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-edge">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-muted sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>

          <p className="font-display uppercase tracking-[0.3em]">
            {site.tagline}
          </p>
        </div>
      </div>
    </footer>
  )
}
