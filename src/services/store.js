import { useSyncExternalStore } from "react"

/*
 * Mock data layer for the sourcing platform.
 * Shaped like an API client so a real backend can replace it later:
 * every exported action maps 1:1 to a future endpoint.
 *
 *   createRequest()  → POST /requests
 *   sendMessage()    → POST /requests/:id/messages
 *   approveQuote()   → POST /requests/:id/approve
 */

const STORAGE_KEY = "jahkors-merch-store-v2"

const seed = () => ({
  nextId: 302,
  requests: [
    {
      id: "JM-0298",
      category: "Laptops",
      subcategory: "Apple",
      budget: 30000,
      currency: "ZMW",
      condition: "New",
      specs: "MacBook Air M3 · 13\" · 16GB / 512GB · Midnight preferred",
      notes: "Brand new with warranty.",
      status: "Quoted",
      quote: {
        product: "MacBook Air M3 · 13\" · 16GB / 512GB",
        productPrice: 26500,
        shipping: 1800,
        serviceFee: 600,
        total: 28900,
        note: "Brand new, sealed — includes shipping, clearance and 1-year warranty.",
        validUntil: "2026-08-13",
      },
      createdAt: "2026-08-09T09:20:00",
    },
    {
      id: "JM-0231",
      category: "Gaming",
      subcategory: "PlayStation",
      budget: 16000,
      currency: "ZMW",
      condition: "New",
      specs: "PS5 Slim Disc Edition + one extra white DualSense controller",
      notes: "",
      status: "Shipping",
      quote: {
        product: "PS5 Slim Disc Edition + extra DualSense",
        productPrice: 12900,
        shipping: 1500,
        serviceFee: 400,
        total: 14800,
        note: "Bundle price beats anything available locally right now.",
        validUntil: "2026-07-28",
      },
      createdAt: "2026-07-24T14:05:00",
    },
    {
      id: "JM-0142",
      category: "Phones",
      subcategory: "iPhone",
      budget: 23000,
      currency: "ZMW",
      condition: "New",
      specs: "iPhone 14 Pro · 256GB · Deep Purple · unlocked",
      notes: "",
      status: "Delivered",
      quote: {
        product: "iPhone 14 Pro · 256GB · Deep Purple",
        productPrice: 19500,
        shipping: 1600,
        serviceFee: 400,
        total: 21500,
        note: "All-in price: device, shipping and clearance.",
        validUntil: "2026-07-15",
      },
      createdAt: "2026-07-06T10:40:00",
    },
  ],
  messages: {
    "JM-0298": [
      { id: "m1", from: "client", text: "Hi! Looking for a MacBook Air M3, 16GB RAM, 512GB. Midnight if you can find it.", at: "2026-08-09T09:20:00" },
      { id: "m2", from: "team", text: "Thanks! We're sourcing the best option now — expect a ZMW quote within 48 hours.", at: "2026-08-09T09:41:00" },
      { id: "m3", from: "team", text: "Quote ready: K28,900 all-in. It's under your budget — approve it in your portal when ready.", at: "2026-08-10T11:15:00" },
    ],
    "JM-0231": [
      { id: "m1", from: "client", text: "Need a PS5 Slim disc edition plus one extra controller.", at: "2026-07-24T14:05:00" },
      { id: "m2", from: "team", text: "Quote for you: K14,800 all-in. Valid for 48 hours.", at: "2026-07-25T09:30:00" },
      { id: "m3", from: "client", text: "Approved and paid in full via mobile money.", at: "2026-07-25T13:12:00" },
      { id: "m4", from: "team", text: "Payment received — order placed with our supplier. You'll see every status change right here.", at: "2026-07-25T13:40:00" },
      { id: "m5", from: "team", text: "Update: your console has shipped. Expected arrival in 5–7 days.", at: "2026-08-04T16:20:00" },
    ],
    "JM-0142": [
      { id: "m1", from: "client", text: "Hi! I'd like an iPhone 14 Pro, 256GB — Deep Purple if possible.", at: "2026-07-06T10:40:00" },
      { id: "m2", from: "team", text: "On it! We'll have a ZMW quote for you within 48 hours.", at: "2026-07-06T11:02:00" },
      { id: "m3", from: "team", text: "Quote ready: K21,500 all-in (device + shipping + clearance).", at: "2026-07-07T09:15:00" },
      { id: "m4", from: "client", text: "Approved. Just paid in full.", at: "2026-07-07T12:30:00" },
      { id: "m5", from: "team", text: "Payment received — order placed. Sit tight, we'll keep you posted.", at: "2026-07-07T12:55:00" },
      { id: "m6", from: "team", text: "Your iPhone has landed in Lusaka and is out for delivery.", at: "2026-07-14T08:45:00" },
      { id: "m7", from: "team", text: "Delivered ✅ Enjoy the new iPhone!", at: "2026-07-15T15:10:00" },
    ],
  },
})

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    /* fall through to seed */
  }
  return seed()
}

let state = load()
const listeners = new Set()

function persist(next) {
  state = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    /* storage unavailable — keep in-memory state */
  }
  listeners.forEach((fn) => fn())
}

export function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function getState() {
  return state
}

/** React binding — components re-render on any store change. */
export function useStore() {
  return useSyncExternalStore(subscribe, getState)
}

/* ------------------------------ actions ------------------------------ */

export function createRequest(draft) {
  const id = `JM-${String(state.nextId).padStart(4, "0")}`
  const request = {
    id,
    category: draft.category,
    subcategory: draft.subcategory || null,
    budget: Number(draft.budget),
    currency: "ZMW",
    condition: draft.condition,
    specs: draft.specs || "",
    notes: draft.notes || "",
    status: "Pending",
    quote: null,
    createdAt: new Date().toISOString(),
  }
  const welcome = {
    id: `${id}-w1`,
    from: "team",
    text: "Thanks! Your request is in. Our sourcing team will reply here with a ZMW quote — usually within 48 hours.",
    at: new Date().toISOString(),
  }
  persist({
    ...state,
    nextId: state.nextId + 1,
    requests: [request, ...state.requests],
    messages: { ...state.messages, [id]: [welcome] },
  })
  return id
}

export function sendMessage(requestId, from, text) {
  const message = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    from,
    text,
    at: new Date().toISOString(),
  }
  persist({
    ...state,
    messages: {
      ...state.messages,
      [requestId]: [...(state.messages[requestId] ?? []), message],
    },
  })
}

/** Client accepts the quote and pays in full → order moves to Paid. */
export function approveQuote(requestId) {
  persist({
    ...state,
    requests: state.requests.map((r) =>
      r.id === requestId ? { ...r, status: "Paid" } : r
    ),
    messages: {
      ...state.messages,
      [requestId]: [
        ...(state.messages[requestId] ?? []),
        {
          id: `msg-${Date.now()}-approve`,
          from: "team",
          text: "Quote approved and payment received in full — we're placing your order now. Every status update will appear right here.",
          at: new Date().toISOString(),
        },
      ],
    },
  })
}

/* -------------------------- admin actions -------------------------- */

/** Team creates and sends a quotation to a client. */
export function addQuote(requestId, quote) {
  const total =
    Number(quote.productPrice || 0) +
    Number(quote.shipping || 0) +
    Number(quote.serviceFee || 0)

  const updatedQuote = {
    ...quote,
    productPrice: Number(quote.productPrice || 0),
    shipping: Number(quote.shipping || 0),
    serviceFee: Number(quote.serviceFee || 0),
    total,
  }

  const request = state.requests.find((r) => r.id === requestId)
  if (!request) return

  const message = {
    id: `msg-${Date.now()}-quote`,
    from: "team",
    text: `Your quote is ready: ${formatKwacha(total)} ZMW. ${quote.note || "Please review the quotation in your portal."}`,
    at: new Date().toISOString(),
  }

  persist({
    ...state,
    requests: state.requests.map((r) =>
      r.id === requestId
        ? { ...r, quote: updatedQuote, status: "Quoted" }
        : r
    ),
    messages: {
      ...state.messages,
      [requestId]: [...(state.messages[requestId] ?? []), message],
    },
  })
}

/** Team advances an order to its next status. */
export function advanceStatus(requestId) {
  const ORDER_STATUSES = [
    "Pending",
    "Quoted",
    "Paid",
    "Ordered",
    "Shipping",
    "Delivered",
  ]

  const request = state.requests.find((r) => r.id === requestId)
  if (!request) return

  const index = ORDER_STATUSES.indexOf(request.status)

  if (index < 2 || index >= ORDER_STATUSES.length - 1) return

  const nextStatus = ORDER_STATUSES[index + 1]

  const message = {
    id: `msg-${Date.now()}-status`,
    from: "team",
    text: `Order update: your request is now marked as ${nextStatus}.`,
    at: new Date().toISOString(),
  }

  persist({
    ...state,
    requests: state.requests.map((r) =>
      r.id === requestId ? { ...r, status: nextStatus } : r
    ),
    messages: {
      ...state.messages,
      [requestId]: [...(state.messages[requestId] ?? []), message],
    },
  })
}

/** Team replies to a customer in their private conversation. */
export function adminReply(requestId, messageText) {
  const text = String(messageText || "").trim()
  if (!text) return

  const request = state.requests.find((r) => r.id === requestId)
  if (!request) return

  sendMessage(requestId, "team", text)
}

/* ------------------------------ helpers ------------------------------ */

export function formatTime(iso) {
  const d = new Date(iso)
  return d.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export function formatKwacha(amount) {
  return `K${Number(amount).toLocaleString("en-ZM")}`
}
