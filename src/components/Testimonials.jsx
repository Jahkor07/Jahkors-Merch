import { motion } from "framer-motion"
import { testimonials } from "../data/testimonials"
import { SectionHeading } from "./ui/SectionHeading"
import { Icon, StarIcon } from "./icons"

/** Mock delivery-proof slip styled like an order confirmation screenshot. */
function OrderSlip({ order }) {
  return (
    <div className="chamfer-sm mt-5 border border-edge bg-base/70 p-4">
      <div className="flex items-center justify-between border-b border-edge/70 pb-2">
        <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-muted">
          Order #{order.id}
        </span>
        <span className="flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
          <Icon name="check" className="h-3 w-3" strokeWidth={2.4} />
          Delivered
        </span>
      </div>
      <dl className="mt-3 space-y-1.5 text-xs">
        <div className="flex justify-between gap-3">
          <dt className="text-muted">Item</dt>
          <dd className="text-right font-medium text-ink">{order.product}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted">Paid in full</dt>
          <dd className="font-display font-semibold text-silver">{order.paid} ZMW</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted">Turnaround</dt>
          <dd className="text-right text-ink">{order.status}</dd>
        </div>
      </dl>
    </div>
  )
}

export function TestimonialCard({ testimonial, index }) {
  const initials = testimonial.name
    .split(" ")
    .map((w) => w[0])
    .join("")

  return (
    <motion.figure
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: "easeOut" }}
      className="chamfer flex flex-col border border-edge bg-panel p-6 transition-colors duration-300 hover:border-silver/50 sm:p-7"
    >
      <div className="flex gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <StarIcon key={i} className="h-4 w-4" muted={i >= testimonial.rating} />
        ))}
      </div>

      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted">
        “{testimonial.quote}”
      </blockquote>

      {testimonial.order && <OrderSlip order={testimonial.order} />}

      <figcaption className="mt-6 flex items-center gap-3 border-t border-edge/70 pt-5">
        <span className="chamfer-sm flex h-10 w-10 items-center justify-center border border-edge bg-panel-2 font-display text-xs font-bold text-chrome">
          {initials}
        </span>
        <div>
          <p className="text-sm font-semibold text-ink">{testimonial.name}</p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
            {testimonial.location}
          </p>
        </div>
      </figcaption>
    </motion.figure>
  )
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Reviews"
          title="Clients. Quotes. Delivered."
          subtitle="Real feedback from the Jahkors Merch network — with delivery proof on every order."
        />
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
