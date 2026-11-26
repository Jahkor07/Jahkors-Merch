import { motion } from "framer-motion"
import { steps } from "../data/steps"
import { SectionHeading } from "./ui/SectionHeading"

function StepCard({ step, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative border border-edge bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-silver/50 sm:p-7"
    >
      <div className="flex items-center justify-between">
        <span className="font-display text-5xl font-bold tracking-tight text-silver/20 transition-colors duration-300 group-hover:text-silver/60">
          {String(step.number).padStart(2, "0")}
        </span>

        <span className="h-px w-12 bg-edge transition-all duration-500 group-hover:w-20 group-hover:bg-silver/70" />
      </div>

      <h3 className="mt-7 font-display text-lg font-semibold text-ink">
        {step.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted">
        {step.description}
      </p>

      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-silver transition-all duration-500 group-hover:w-full" />
    </motion.article>
  )
}

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 overflow-hidden border-y border-edge/60 bg-panel/40 py-24 sm:py-28"
    >
      <div
        className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-silver/[0.035] blur-3xl"
        aria-hidden="true"
      />

      <div className="site-container relative">
        <SectionHeading
          eyebrow="Simple by Design"
          title="How It Works"
          subtitle="Four straightforward steps between your request and the product you want."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <StepCard key={step.number} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}