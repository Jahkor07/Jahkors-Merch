import { motion } from "framer-motion"
import { Button } from "./ui/Button"
import { Icon } from "./icons"
import { site } from "../data/site"
import { Logo } from "./Logo"

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

const visualItems = [
  {
    label: "Technology",
    icon: "laptop",
    position: "left-2 top-[22%] sm:left-0 sm:top-[24%]",
  },
  {
    label: "Smart devices",
    icon: "watch",
    position: "right-2 top-[17%] sm:right-0 sm:top-[20%]",
  },
  {
    label: "Lifestyle",
    icon: "headphones",
    position: "bottom-[16%] left-1/2 -translate-x-1/2",
  },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#101010] pt-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-dotgrid opacity-[0.16]" />

      <div className="pointer-events-none absolute -left-40 top-20 h-[380px] w-[380px] rounded-full bg-gold/[0.07] blur-[110px] sm:h-[480px] sm:w-[480px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[380px] w-[380px] rounded-full bg-gold/[0.06] blur-[120px] sm:h-[500px] sm:w-[500px]" />

      <div className="site-container relative grid items-center gap-12 pb-16 pt-14 sm:gap-14 sm:pb-24 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 min-w-0"
        >
          <motion.div variants={item}>
            <span className="inline-flex max-w-full items-center gap-2 border border-gold/30 bg-gold/[0.06] px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-gold sm:gap-3 sm:px-4 sm:text-[10px] sm:tracking-[0.24em]">
              <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
              Custom sourcing
              <span className="text-gold/40">/</span>
              {site.location}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 max-w-3xl break-words font-display text-[2.55rem] font-extrabold leading-[1.08] tracking-[-0.055em] text-ink min-[400px]:text-5xl sm:mt-8 sm:text-6xl lg:text-[4.35rem] xl:text-[4.8rem]"
          >
            Your Plug for
            <span className="mt-1 block text-gold">
              Top-Notch Products.
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-sm leading-7 text-muted sm:mt-7 sm:text-[1rem] sm:leading-8"
          >
            From the latest technology and gadgets to fashion essentials,
            tell us what you're looking for. We'll source it, send you a quote
            in Zambian Kwacha and keep you updated throughout the process.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col gap-3 min-[480px]:flex-row sm:mt-9"
          >
            <Button href="/request" size="lg" className="w-full min-[480px]:w-auto">
              Request a Gadget
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Button>

            <Button
              href="#categories"
              variant="ghost"
              size="lg"
              className="w-full min-[480px]:w-auto"
            >
              Explore Categories
            </Button>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap gap-x-5 gap-y-3 border-t border-edge pt-5 sm:mt-10 sm:gap-x-7 sm:pt-6"
          >
            <span className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.12em] text-muted sm:text-[10px] sm:tracking-[0.14em]">
              <Icon name="check" className="h-4 w-4 shrink-0 text-gold" />
              Personalised sourcing
            </span>

            <span className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.12em] text-muted sm:text-[10px] sm:tracking-[0.14em]">
              <Icon name="check" className="h-4 w-4 shrink-0 text-gold" />
              Quotes in ZMW
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut", delay: 0.2 }}
          className="relative mx-auto w-full min-w-0 max-w-[540px]"
        >
          <div className="pointer-events-none absolute inset-[12%] rounded-full bg-gold/10 blur-[70px] sm:blur-[100px]" />

          <div className="relative aspect-[5/4] overflow-hidden border border-gold/20 bg-gradient-to-br from-[#29251D] via-[#191919] to-[#101010] sm:aspect-[5/4]">
            <div className="absolute inset-0 bg-grid opacity-[0.16]" />

            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-gold/[0.06] to-transparent" />

            <div className="absolute left-4 top-4 flex items-center gap-2 sm:left-6 sm:top-6">
              <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_rgba(201,164,92,0.8)]" />
              <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#D5C7A6] sm:text-[9px] sm:tracking-[0.25em]">
                The Jahkors identity
              </span>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative flex aspect-square w-[48%] max-w-[250px] items-center justify-center rounded-full border border-gold/20 bg-gold/[0.035] shadow-[0_0_90px_rgba(201,164,92,0.09)]">
                <div className="absolute inset-[9%] rounded-full border border-gold/15" />
                <div className="absolute inset-[19%] rounded-full border border-gold/10" />

                <div className="relative flex aspect-square w-[62%] items-center justify-center overflow-hidden border border-gold/40 bg-[#F4F1E9] p-3 shadow-[0_12px_60px_rgba(0,0,0,0.4)] sm:p-4">
                  <Logo
                    size={150}
                    className="h-full max-h-full w-full max-w-full object-contain"
                  />
                </div>
              </div>
            </div>

            {visualItems.map((visual) => (
              <div
                key={visual.label}
                className={`absolute ${visual.position} z-10 flex items-center gap-1.5 border border-gold/20 bg-[#171717]/95 px-2 py-2 shadow-xl backdrop-blur-md sm:gap-2 sm:px-4 sm:py-3`}
              >
                <Icon
                  name={visual.icon}
                  className="h-3.5 w-3.5 shrink-0 text-gold sm:h-5 sm:w-5"
                  strokeWidth={1.4}
                />
                <span className="whitespace-nowrap text-[7px] font-semibold uppercase tracking-[0.08em] text-[#F4F1E9] min-[400px]:text-[8px] sm:text-[9px] sm:tracking-[0.13em]">
                  {visual.label}
                </span>
              </div>
            ))}

            <div className="absolute bottom-4 right-4 text-right sm:bottom-6 sm:right-6">
              <p className="font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-gold sm:text-[10px]">
                Your request.
              </p>
              <p className="mt-1 text-[8px] uppercase tracking-[0.13em] text-muted sm:text-[9px] sm:tracking-[0.15em]">
                Our sourcing.
              </p>
            </div>

            <div className="absolute bottom-4 left-4 hidden h-7 w-7 border-b border-l border-gold/30 sm:block" />
            <div className="absolute right-4 top-4 hidden h-7 w-7 border-r border-t border-gold/30 sm:block" />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[8px] uppercase tracking-[0.12em] text-muted sm:text-[9px] sm:tracking-[0.18em]">
            <span>Technology · Gadgets · Fashion</span>
            <span className="font-semibold text-gold">JM / EST. JAHKORS</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}