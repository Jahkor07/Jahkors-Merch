
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Hero } from "../components/Hero"
import { Categories } from "../components/Categories"
import { HowItWorks } from "../components/HowItWorks"

function WhyChooseUs() {
  const benefits = [
    {
      number: "01",
      title: "Clear ZMW Quotes",
      description:
        "Understand your sourcing costs through a quote presented in Zambian Kwacha before proceeding.",
    },
    {
      number: "02",
      title: "A Personalised Process",
      description:
        "Share the product, specifications and preferences that matter to you.",
    },
    {
      number: "03",
      title: "Private Client Portal",
      description:
        "Keep your requests, quotes and conversations together in one place.",
    },
  ]

  return (
    <section className="relative overflow-hidden py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-silver">
            The Jahkors Difference
          </span>

          <h2 className="mt-5 max-w-lg font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
            Sourcing made
            <span className="text-silver"> simpler.</span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-muted">
            Finding the right product should not be complicated. Jahkors Merch
            gives you a straightforward way to request what you want, receive
            a quote and follow the process.
          </p>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-3 border-b border-silver/50 pb-2 text-xs font-semibold uppercase tracking-[0.18em] text-silver transition-all hover:gap-5"
          >
            Get to know us
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="border-y border-edge">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.number}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="group grid grid-cols-[48px_1fr] gap-4 border-b border-edge py-7 last:border-b-0 sm:grid-cols-[60px_1fr]"
            >
              <span className="font-display text-sm font-bold text-silver/50 transition-colors group-hover:text-silver">
                {benefit.number}
              </span>

              <div>
                <h3 className="font-display text-base font-semibold text-ink">
                  {benefit.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutPreview() {
  return (
    <section className="border-y border-edge bg-panel/40 py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-2 md:items-center">
        <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden border border-edge bg-base p-8 sm:min-h-[320px]">
          <div className="absolute inset-0 bg-dotgrid opacity-30" />
          <div className="absolute h-48 w-48 rounded-full border border-silver/10" />
          <div className="absolute h-36 w-36 rounded-full border border-silver/15" />

          <div className="relative text-center">
            <p className="font-display text-4xl font-extrabold tracking-[0.18em] text-ink sm:text-5xl">
              JM<span className="text-silver">.</span>
            </p>
            <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.35em] text-muted">
              Tech · Fashion · Sourcing
            </p>
          </div>
        </div>

        <div className="md:pl-8">
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-silver">
            A Little About Us
          </span>

          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            Your needs.
            <br />
            <span className="text-silver">Our sourcing network.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-muted">
            Jahkors Merch helps customers source gadgets, technology and
            clothing based on what they are looking for. Share your requirements,
            review your quote and follow your request through the client portal.
          </p>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-3 border border-edge px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink transition-all hover:border-silver hover:text-silver"
          >
            Discover Jahkors Merch
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

function FinalCTA() {
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-28">
      <div className="absolute inset-0 bg-silver/[0.035]" />
      <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-silver/10" />
      <div className="absolute -right-8 -top-20 h-56 w-56 rounded-full border border-silver/[0.08]" />

      <div className="relative mx-auto max-w-4xl text-center">
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-silver">
          Your next find starts here
        </span>

        <h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
          Got something
          <span className="text-silver"> in mind?</span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted">
          Tell us what you are looking for. Start a request and let us help you
          explore your sourcing options.
        </p>

        <Link
          to="/request"
          className="mt-9 inline-flex items-center gap-4 bg-gold px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-base transition-all duration-300 hover:-translate-y-1 hover:bg-[#E0C17C] hover:shadow-[0_12px_35px_rgba(201,164,92,0.16)]"
        >
          Request a Gadget
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}

export function HomePage() {
  return (
    <main>
      <Hero />
      <Categories />
      <HowItWorks />
      <WhyChooseUs />
      <AboutPreview />
      <FinalCTA />
    </main>
  )
}
