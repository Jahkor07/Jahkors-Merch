const defaults = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "square",
  strokeLinejoin: "miter",
}

const icons = {
  phone: <path d="M8 2h8a1.5 1.5 0 0 1 1.5 1.5v17A1.5 1.5 0 0 1 16 22H8a1.5 1.5 0 0 1-1.5-1.5v-17A1.5 1.5 0 0 1 8 2Z M10.5 18.5h3" />,
  laptop: <path d="M4 5.5h16v11H4z M2 19.5h20" />,
  watch: <path d="M7.5 7.5h9v9h-9z M9.5 7.5V3h5v4.5 M9.5 16.5V21h5v-4.5 M12 10v2.5h2" />,
  gamepad: <path d="M7 8h10a4.5 4.5 0 0 1 4.5 4.5v.8a4.2 4.2 0 0 1-7.4 2.8L13 15h-2l-1.1 1.1a4.2 4.2 0 0 1-7.4-2.8v-.8A4.5 4.5 0 0 1 7 8Z M7.5 12h4 M9.5 10v4 M15.5 10.5h.01 M17.5 12.5h.01" />,
  headphones: <path d="M4 15v-3a8 8 0 0 1 16 0v3 M4 15h3v6H4z M17 15h3v6h-3z" />,
  shirt: <path d="M20.4 3.9 16 2.5a4 4 0 0 1-8 0L3.6 3.9a1.8 1.8 0 0 0-1.2 2l.6 3.4a1 1 0 0 0 1 .8H6v9.4a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2a1 1 0 0 0 1-.8l.6-3.4a1.8 1.8 0 0 0-1.2-1.9Z" />,
  arrowRight: <path d="M4 12h16 M13 5l7 7-7 7" />,
  menu: <path d="M4 7h16 M4 12h16 M4 17h16" />,
  close: <path d="M6 6l12 12 M18 6L6 18" />,
  check: <path d="M4 12.5 9.5 18 20 6.5" />,
}

export function Icon({ name, className = "", strokeWidth = 1.8 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      {...defaults}
      strokeWidth={strokeWidth}
    >
      {icons[name]}
    </svg>
  )
}

export function StarIcon({ className = "", muted = false }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6z"
        fill={muted ? "var(--c-edge)" : "#e8b64c"}
      />
    </svg>
  )
}
