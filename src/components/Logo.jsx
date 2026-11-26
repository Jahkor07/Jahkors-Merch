
import { useId } from "react"

const uploadedLogos = import.meta.glob("../assets/logo.*", {
  eager: true,
  query: "?url",
  import: "default",
})

export const uploadedLogoUrl = Object.values(uploadedLogos)[0] ?? null

export function Logo({ size = 40, className = "", invert = false }) {
  const gradientId = useId()
  const imageWidth = Math.round(size * 1.33)

  if (uploadedLogoUrl) {
    return (
      <img
        src={uploadedLogoUrl}
        width={imageWidth}
        height={size}
        alt="Jahkors Merch logo"
        loading="eager"
        className={`block max-w-full shrink-0 object-contain ${className}`}
      />
    )
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      className={`block max-w-full shrink-0 ${className}`}
      role="img"
      aria-label="Jahkors Merch JM monogram"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="0"
          x2="96"
          y2="96"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#F4F1E9" />
          <stop offset="0.55" stopColor="#C9A45C" />
          <stop offset="1" stopColor="#F4F1E9" />
        </linearGradient>
      </defs>

      <g stroke={`url(#${gradientId})`} strokeWidth="9" strokeLinejoin="miter">
        <path d="M17 20 H41 M29 20 V64 L15 78" />
        <path d="M49 78 V28 L65 52 L81 28 V78" />
      </g>
    </svg>
  )
}

export function Wordmark({ className = "", compact = false }) {
  return (
    <div className={`min-w-0 leading-none ${className}`}>
      <p className="whitespace-nowrap font-display text-xs font-extrabold tracking-[0.12em] text-ink sm:text-sm sm:tracking-[0.18em]">
        JAHKORS MERCH
      </p>

      {!compact && (
        <p className="mt-1.5 whitespace-nowrap text-[8px] font-medium uppercase tracking-[0.2em] text-muted sm:text-[9px] sm:tracking-[0.28em]">
          Tech • Fashion • Sourcing
        </p>
      )}
    </div>
  )
}
