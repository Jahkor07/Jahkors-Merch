import { testimonials } from "../data/testimonials"
import { TestimonialCard } from "../components/Testimonials"
import { SectionHeading } from "../components/ui/SectionHeading"

/** /reviews — the complete client feedback collection. */
export function ReviewsPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 pb-24 pt-32 sm:px-8">
      <SectionHeading
        eyebrow="Reviews"
        title="Clients. Quotes. Delivered."
        subtitle="The complete collection of client feedback from the Jahkors Merch network — with delivery proof on every order."
      />

      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <TestimonialCard key={t.name} testimonial={t} index={i} />
        ))}
      </div>

      <p className="mt-10 text-center text-xs uppercase tracking-[0.2em] text-muted">
        More reviews are added as orders are delivered.
      </p>
    </main>
  )
}
