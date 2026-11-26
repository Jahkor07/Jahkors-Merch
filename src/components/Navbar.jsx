import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Logo, Wordmark } from "./Logo"
import { Icon } from "./icons"
import { Button } from "./ui/Button"
import { navLinks } from "../data/site"

function NavLinkItem({ link, onNavigate, className, children }) {
  const content = children ?? link.label

  if (link.href.startsWith("/")) {
    return (
      <Link to={link.href} onClick={onNavigate} className={className}>
        {content}
      </Link>
    )
  }

  return (
    <a href={link.href} onClick={onNavigate} className={className}>
      {content}
    </a>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  const isActive = (link) => {
    const path = link.href.split("#")[0]
    if (!path.startsWith("/")) return false
    return path === "/" ? pathname === "/" : pathname.startsWith(path)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false)
    }

    window.addEventListener("keydown", closeOnEscape)
    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [open])

  return (
    <motion.header
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? "border-edge bg-[#101010]/95 shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
          : "border-white/5 bg-[#101010]/85"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className={`flex w-full items-center justify-between gap-3 px-4 transition-all duration-300 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10 2xl:px-14 ${
          scrolled ? "h-16" : "h-[72px] sm:h-20"
        }`}
      >
        <Link
          to="/"
          onClick={() => setOpen(false)}
          aria-label="Jahkors Merch home"
          className="flex min-w-0 items-center gap-2.5 sm:gap-3"
        >
          <Logo size={scrolled ? 32 : 38} />
          <Wordmark compact={scrolled} />
        </Link>

        <ul className="hidden items-center gap-6 lg:flex xl:gap-10">
          {navLinks.map((link) => {
            const active = isActive(link)
            return (
              <li key={link.label}>
                <NavLinkItem
                  link={link}
                  className={`group relative whitespace-nowrap py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-ink xl:text-xs xl:tracking-[0.18em] ${
                    active ? "text-ink" : "text-muted"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-gold transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </NavLinkItem>
              </li>
            )
          })}
        </ul>

        <div className="hidden lg:block lg:justify-self-end">
          <Button href="/request" size="sm">
            Request a Gadget
            <Icon name="arrowRight" className="h-3.5 w-3.5" />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 shrink-0 items-center justify-center border border-edge bg-panel text-ink transition-colors hover:border-gold hover:text-gold lg:hidden"
        >
          <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-edge bg-[#101010] lg:hidden"
          >
            <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain px-4 pb-5 sm:px-8">
              <ul className="space-y-0">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index }}
                  >
                    <NavLinkItem
                      link={link}
                      onNavigate={() => setOpen(false)}
                      className="flex min-h-12 items-center justify-between border-b border-edge/70 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-muted transition-colors hover:text-gold"
                    >
                      {link.label}
                      <Icon
                        name="arrowRight"
                        className="h-4 w-4 text-gold"
                      />
                    </NavLinkItem>
                  </motion.li>
                ))}
              </ul>

              <div className="pt-5">
                <Button
                  href="/request"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  Request a Gadget
                  <Icon name="arrowRight" className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}