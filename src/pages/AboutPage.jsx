import { motion } from "framer-motion"
import { SectionHeading } from "../components/ui/SectionHeading"
import { Button } from "../components/ui/Button"
import { Icon } from "../components/icons"
import { categories } from "../data/categories"
import { site } from "../data/site"

const workflow = [
  "Select what you want",
  "Tell Jahkors Merch what you need",
  "Jahkors Merch sources it",
  "Receive a quote in ZMW",
  "Pay in full",
  "Jahkors Merch orders it",
  "Track the order",
  "Receive the product",
  "Leave feedback",
]

/** /about — explains the Jahkors Merch sourcing service. */
export function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 pb-24 pt-32 sm:px-8">
      <SectionHeading
        align="left"
        eyebrow="About"
        title="Sourcing, handled."
        subtitle="Jahkors Merch is a custom sourcing business. You tell us what you need — we search for the right product, quote you in Zambian Kwacha, and deliver it to your door."
      />

      {/* What we source */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mt-16"
      >
        <h2 className="font-display text-xs font-bold uppercase tracking-[0.25em] text-silver">
          What We Source
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {categories.map((category) => (
            <div
              key={category.id}
              className="chamfer-sm flex items-center gap-3 border border-edge bg-panel px-4 py-4"
            >
              <Icon name={category.icon} strokeWidth={1.4} className="h-5 w-5 text-silver" />
              <span className="font-display text-sm font-semibold tracking-wide text-ink">
                {category.name}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">
          We are not a traditional store with a fixed inventory. You describe
          the product, our team searches trusted suppliers — primarily eBay —
          and presents you with the best options and a full ZMW quotation.
        </p>
      </motion.div>

      {/* Workflow */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mt-16"
      >
        <h2 className="font-display text-xs font-bold uppercase tracking-[0.25em] text-silver">
          How The Platform Works
        </h2>
        <ol className="chamfer mt-6 divide-y divide-edge/70 border border-edge bg-panel">
          {workflow.map((step, i) => (
            <li key={step} className="flex items-center gap-4 px-5 py-4 sm:px-7">
              <span className="font-display text-sm font-bold text-chrome">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-medium text-ink">{step}</span>
            </li>
          ))}
        </ol>
      </motion.div>

      {/* Payment model */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="chamfer mt-16 border border-edge bg-panel p-6 sm:p-8"
      >
        <h2 className="font-display text-xs font-bold uppercase tracking-[0.25em] text-silver">
          Payment Model
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
          Clients pay the full quoted amount before we place the order — no
          deposits, no part payments. Every quotation is itemised in ZMW:
          product price, shipping cost and service fee, with the total clearly
          displayed for your review before you pay.
        </p>
        <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted">
          {site.location} · {site.hours}
        </p>
      </motion.div>

      <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
        <Button href="/request" size="lg">
          Request a Quote
          <Icon name="arrowRight" className="h-4 w-4" />
        </Button>
        <Button href="/portal" variant="ghost" size="lg">
          Client Portal
        </Button>
      </div>
    </main>
  )
}