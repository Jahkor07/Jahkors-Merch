import { useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Stepper } from "../components/request/Stepper"
import { CategoryStep } from "../components/request/CategoryStep"
import { BrandStep } from "../components/request/BrandStep"
import { DetailsStep } from "../components/request/DetailsStep"
import { Button } from "../components/ui/Button"
import { Icon } from "../components/icons"
import { categories } from "../data/categories"
import { createRequest, formatKwacha } from "../services/store"

const STEP_LABELS = ["Category", "Brand / Type", "Details"]

const emptyDraft = {
  categoryId: "",
  subcategory: "",
  budget: "",
  condition: "",
  specs: "",
  notes: "",
}

/** Soft champagne glow behind the page content. */
function GoldGlow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] overflow-hidden">
      <div className="absolute left-1/2 top-[-180px] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-silver/10 blur-3xl" />
    </div>
  )
}

/** Thin gold highlight along the top edge of a card. */
function GoldEdge() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-silver/60 to-transparent"
    />
  )
}

export function RequestPage() {
  const [params] = useSearchParams()

  const [draft, setDraft] = useState(() => ({
    ...emptyDraft,
    // Deep links from category cards preselect the lane, e.g. /request?category=phones&sub=iPhone
    categoryId: categories.some((c) => c.id === params.get("category"))
      ? params.get("category")
      : "",
    subcategory: params.get("sub") ?? "",
  }))
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const patch = (changes) => {
    setDraft((d) => ({ ...d, ...changes }))
    setErrors({})
  }

  const detailsComplete = Number(draft.budget) > 0 && draft.condition !== ""

  function validate() {
    const next = {}
    if (step === 0 && !draft.categoryId) next.category = "Pick a category to continue."
    if (step === 1 && !draft.subcategory) next.subcategory = "Select a brand / type to continue."
    if (step === 2) {
      if (!draft.budget || Number(draft.budget) <= 0)
        next.budget = "Enter your budget in ZMW."
      if (!draft.condition) next.condition = "Select a condition."
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const goNext = () => {
    if (!validate()) return
    if (step === STEP_LABELS.length - 1) {
      const category = categories.find((c) => c.id === draft.categoryId)
      const id = createRequest({
        category: category.name,
        subcategory: draft.subcategory,
        budget: draft.budget,
        condition: draft.condition,
        specs: draft.specs.trim(),
        notes: draft.notes.trim(),
      })
      setSubmitted({ id, snapshot: { ...draft, categoryName: category.name } })
      window.scrollTo(0, 0)
      return
    }
    setStep((s) => s + 1)
  }

  const reset = () => {
    setDraft({ ...emptyDraft })
    setStep(0)
    setErrors({})
    setSubmitted(null)
  }

  /* ------------------------- confirmation ------------------------- */
  if (submitted) {
    const s = submitted.snapshot
    const rows = [
      ["Category", s.categoryName],
      ["Brand / Type", s.subcategory],
      ["Budget", `${formatKwacha(s.budget)} ZMW`],
      ["Condition", s.condition],
      ...(s.specs ? [["Specifications", s.specs]] : []),
      ...(s.notes ? [["Notes", s.notes]] : []),
    ]
    return (
      <main className="relative flex min-h-screen items-center justify-center px-4 pb-16 pt-28 sm:px-5">
        <GoldGlow />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="chamfer relative w-full max-w-xl border border-edge bg-gradient-to-b from-panel-2/70 to-panel p-6 text-center sm:p-10"
        >
          <GoldEdge />
          <span className="chamfer-sm mx-auto flex h-16 w-16 items-center justify-center border border-emerald-400/40 bg-emerald-400/10 text-emerald-400">
            <Icon name="check" className="h-7 w-7" strokeWidth={2.4} />
          </span>
          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.3em] text-silver">
            Request received
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
            Quote Request Submitted
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Your reference is{" "}
            <span className="break-all font-display font-bold text-chrome">{submitted.id}</span>.
            Our sourcing team is on it — your quote in ZMW will appear in your
            private portal, usually within 48 hours.
          </p>

          <dl className="chamfer-sm mt-8 space-y-3 border border-edge bg-base/70 p-4 text-left text-xs sm:p-5">
            {rows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="shrink-0 uppercase tracking-[0.18em] text-muted">{label}</dt>
                <dd className="min-w-0 break-words text-right font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/" variant="ghost">
              Back to Home
            </Button>
            <Button onClick={reset}>
              Submit Another Request
              <Icon name="arrowRight" className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      </main>
    )
  }

  /* ---------------------------- wizard ---------------------------- */
  return (
    <main className="relative mx-auto w-full max-w-3xl px-4 pb-24 pt-28 sm:px-8 sm:pt-32">
      <GoldGlow />

      <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-silver">
        Request a Gadget
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        What should we source for you?
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        Three quick steps, then your confirmation. You'll get a full quote in
        ZMW and manage everything else inside your private sourcing portal.
      </p>

      <div className="mt-10">
        <Stepper steps={STEP_LABELS} current={step} onStepClick={setStep} />
      </div>

      <motion.div
        key={step}
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="chamfer relative mt-8 border border-edge bg-gradient-to-b from-panel-2/60 to-panel p-5 sm:p-8"
      >
        <GoldEdge />
        <AnimatePresence mode="wait">
          {step === 0 && <CategoryStep draft={draft} patch={patch} error={errors.category} />}
          {step === 1 && <BrandStep draft={draft} patch={patch} error={errors.subcategory} />}
          {step === 2 && <DetailsStep draft={draft} patch={patch} errors={errors} />}
        </AnimatePresence>
      </motion.div>

      <div className="mt-8 flex items-center justify-between gap-4">
        {step > 0 ? (
          <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>
            Back
          </Button>
        ) : (
          <Link
            to="/"
            className="inline-flex min-h-11 items-center text-xs font-semibold uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink"
          >
            ← Cancel
          </Link>
        )}
        <Button
          onClick={goNext}
          disabled={step === STEP_LABELS.length - 1 && !detailsComplete}
        >
          {step === STEP_LABELS.length - 1 ? "Submit Request" : "Continue"}
          <Icon name="arrowRight" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Button>
      </div>
    </main>
  )
}