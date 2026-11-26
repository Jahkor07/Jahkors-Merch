import { motion } from "framer-motion"

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}) {
  const alignment =
    align === "center"
      ? "items-center text-center"
      : "items-start text-left"

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`flex min-w-0 flex-col gap-3 sm:gap-4 ${alignment}`}
    >
      <span className="chamfer-sm inline-flex max-w-full items-center gap-2 border border-edge bg-panel px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-silver sm:text-[10px] sm:tracking-[0.3em]">
        <span className="h-1 w-1 shrink-0 rotate-45 bg-silver" />
        {eyebrow}
      </span>

      <h2 className="w-full max-w-4xl break-words font-display text-balance text-2xl font-bold leading-tight tracking-tight text-ink min-[400px]:text-3xl sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>

      {subtitle && (
        <p className="w-full max-w-2xl text-pretty text-xs leading-6 text-muted sm:text-sm sm:leading-7 md:text-[1rem]">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}