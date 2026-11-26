import { ORDER_STATUSES } from "../../data/site"

const STATUS_STYLES = {
  Pending: "text-muted border-edge bg-panel-2",
  Quoted: "text-sky-400 border-sky-400/30 bg-sky-400/10",
  Paid: "text-violet-400 border-violet-400/30 bg-violet-400/10",
  Ordered: "text-amber-400 border-amber-400/30 bg-amber-400/10",
  Shipping: "text-cyan-400 border-cyan-400/30 bg-cyan-400/10",
  Delivered: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
}

export function StatusBadge({ status, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] ${
        STATUS_STYLES[status] ?? STATUS_STYLES.Pending
      } ${className}`}
    >
      <span className="h-1 w-1 rotate-45 bg-current" />
      {status}
    </span>
  )
}

/** Horizontal order lifecycle tracker. */
export function StatusTimeline({ status }) {
  const currentIndex = ORDER_STATUSES.indexOf(status)

  return (
    <ol className="grid grid-cols-3 gap-y-6 sm:grid-cols-6">
      {ORDER_STATUSES.map((step, i) => {
        const done = i < currentIndex
        const active = i === currentIndex
        return (
          <li key={step} className="relative flex flex-col items-center text-center">
            {/* connector line (hidden at the start of each row on mobile) */}
            {i > 0 && (
              <span
                className={`absolute left-[calc(-50%+14px)] right-[calc(50%+14px)] top-[13px] h-px ${
                  i % 3 === 0 ? "max-sm:hidden" : ""
                } ${done || active ? "bg-silver/60" : "bg-edge"}`}
              />
            )}
            <span
              className={`relative z-10 flex h-7 w-7 rotate-45 items-center justify-center border transition-colors ${
                done
                  ? "border-silver bg-silver"
                  : active
                    ? "border-silver bg-panel"
                    : "border-edge bg-panel-2"
              }`}
            >
              {done && (
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 -rotate-45" fill="none">
                  <path d="M4 12.5 9.5 18 20 6.5" stroke="#101010" strokeWidth="3" />
                </svg>
              )}
              {active && <span className="h-1.5 w-1.5 animate-pulse bg-silver" />}
            </span>
            <span
              className={`mt-2.5 text-[9px] font-semibold uppercase tracking-[0.15em] ${
                active ? "text-ink" : done ? "text-muted" : "text-muted/50"
              }`}
            >
              {step}
            </span>
          </li>
        )
      })}
    </ol>
  )
}