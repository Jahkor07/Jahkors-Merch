// Central site config. All client communication happens inside the platform's
// private sourcing portal — no external chat channels are used.
export const site = {
  name: "Jahkors Merch",
  wordmark: "JAHKORS MERCH",
  tagline: "Tech • Fashion • Sourcing",
  location: "Lusaka, Zambia",
  email: "orders@jahkorsmerch.com",
  hours: "Mon – Sat · 08:00 – 19:00 CAT",
}

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Request Gadget", href: "/request" },
  { label: "Reviews", href: "/reviews" },
  { label: "About", href: "/about" },
  { label: "Client Portal", href: "/portal" },
]

// Order lifecycle used across the platform (Phase 3 tracks these in the portal).
export const ORDER_STATUSES = [
  "Pending",
  "Quoted",
  "Paid",
  "Ordered",
  "Shipping",
  "Delivered",
]
