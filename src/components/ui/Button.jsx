
export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  target,
  disabled = false,
}) {
  const base =
    "group inline-flex items-center justify-center gap-2 border font-display font-semibold uppercase tracking-[0.13em] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-base"

  const sizes = {
    sm: "px-4 py-2.5 text-[10px]",
    md: "px-6 py-3.5 text-xs",
    lg: "px-8 py-4 text-xs sm:text-sm",
  }

  const variants = {
    primary:
      "border-gold bg-gold text-[#101010] hover:border-[#E0C17C] hover:bg-[#E0C17C] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(201,164,92,0.16)] active:translate-y-0",
    ghost:
      "border-edge bg-transparent text-ink hover:border-gold hover:bg-gold/[0.06] hover:text-gold",
  }

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${
    disabled ? "pointer-events-none opacity-40" : ""
  } ${className}`

  if (href) {
    return (
      <a
        href={href}
        target={target}
        onClick={onClick}
        aria-disabled={disabled}
        className={classes}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  )
}
