/** Angular progress stepper for the request wizard. */
export function Stepper({ steps, current, onStepClick }) {
  return (
    <div>
      {/* Desktop stepper */}
      <ol className="hidden items-center gap-2 sm:flex">
        {steps.map((step, i) => {
          const done = i < current
          const active = i === current
          return (
            <li key={step} className="flex flex-1 items-center gap-2">
              <button
                type="button"
                disabled={i > current}
                onClick={() => onStepClick(i)}
                className={`flex items-center gap-2.5 ${i > current ? "cursor-not-allowed" : "cursor-pointer"}`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 rotate-45 items-center justify-center border transition-colors ${
                    done
                      ? "border-silver bg-silver"
                      : active
                        ? "border-silver bg-panel"
                        : "border-edge bg-panel-2"
                  }`}
                >
                  <span
                    className={`-rotate-45 font-display text-[11px] font-bold ${
                      done ? "text-[#0a0b0e]" : active ? "text-chrome" : "text-muted"
                    }`}
                  >
                    {done ? "✓" : String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                    active ? "text-ink" : "text-muted"
                  }`}
                >
                  {step}
                </span>
              </button>
              {i < steps.length - 1 && (
                <span
                  className={`h-px flex-1 ${done ? "bg-silver/60" : "bg-edge"}`}
                />
              )}
            </li>
          )
        })}
      </ol>
      {/* Mobile: compact counter */}
      <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-silver sm:hidden">
        Step {current + 1} of {steps.length} — {steps[current]}
      </p>
    </div>
  )
}
