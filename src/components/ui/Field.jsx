/**
 * Themed form primitives used by the request wizard.
 * Field wraps any control with a label + validation hint.
 */

const controlClasses =
  "w-full border border-edge bg-panel-2/60 px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-colors duration-300 focus:border-silver/60 focus:bg-panel-2"

export function Field({ label, hint, error, children }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-baseline justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
          {label}
        </span>
        {hint && <span className="text-[10px] text-muted/70">{hint}</span>}
      </span>
      {children}
      {error && (
        <span className="mt-1.5 block text-xs text-rose-400">{error}</span>
      )}
    </label>
  )
}

export function Input({ className = "", ...props }) {
  return <input {...props} className={`${controlClasses} ${className}`} />
}

export function Textarea({ className = "", rows = 4, ...props }) {
  return (
    <textarea
      rows={rows}
      {...props}
      className={`${controlClasses} resize-none ${className}`}
    />
  )
}

export function Select({ className = "", children, ...props }) {
  return (
    <div className="relative">
      <select
        {...props}
        className={`${controlClasses} appearance-none pr-11 [&>option]:bg-panel-2 [&>option]:text-ink ${className}`}
      >
        {children}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-silver"
      >
        <path
          d="M6 9l6 6 6-6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}