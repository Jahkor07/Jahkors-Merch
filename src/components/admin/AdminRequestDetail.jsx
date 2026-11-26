import { useState } from "react"
import { motion } from "framer-motion"
import { StatusBadge, StatusTimeline } from "../ui/StatusBadge"
import { QuoteBuilder } from "./QuoteBuilder"
import { StatusControls } from "./StatusControls"
import { Button } from "../ui/Button"
import { Icon } from "../icons"
import { adminReply, formatTime, formatKwacha } from "../../services/store"

/** Team-side thread: read-only history + a real reply box. */
function AdminThread({ request, messages }) {
  const [text, setText] = useState("")

  function submit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    adminReply(request.id, trimmed)
    setText("")
  }

  return (
    <div className="chamfer border border-edge bg-panel">
      <div className="flex items-center justify-between border-b border-edge px-5 py-4">
        <h3 className="font-display text-xs font-bold uppercase tracking-[0.25em] text-silver">
          Conversation
        </h3>
        <span className="text-[10px] uppercase tracking-[0.15em] text-muted">
          Replies post to the client portal
        </span>
      </div>
      <ul className="max-h-[320px] space-y-3 overflow-y-auto px-5 py-5">
        {messages.map((m) => {
          const isTeam = m.from === "team"
          return (
            <li key={m.id} className={`flex ${isTeam ? "justify-end" : "justify-start"}`}>
              <div className={`flex max-w-[80%] items-end gap-2.5 ${isTeam ? "flex-row-reverse" : ""}`}>
                {!isTeam && (
                  <span className="chamfer-sm flex h-7 w-7 shrink-0 items-center justify-center border border-edge bg-panel-2 font-display text-[9px] font-bold text-silver">
                    Client
                  </span>
                )}
                <div>
                  <div
                    className={`chamfer-sm px-4 py-2.5 text-sm leading-relaxed ${
                      isTeam
                        ? "bg-gradient-to-b from-[#f5f7fa] via-[#c3cad5] to-[#98a2b3] text-[#0a0b0e]"
                        : "border border-edge bg-panel-2 text-ink"
                    }`}
                  >
                    {m.text}
                  </div>
                  <p className={`mt-1 text-[9px] uppercase tracking-[0.15em] text-muted ${isTeam ? "text-right" : ""}`}>
                    {isTeam ? "You (team)" : "Client"} · {formatTime(m.at)}
                  </p>
                </div>
              </div>
            </li>
          )
        })}
        {messages.length === 0 && (
          <li className="py-6 text-center text-xs text-muted">No messages yet.</li>
        )}
      </ul>
      <form onSubmit={submit} className="flex gap-2 border-t border-edge p-4">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Reply to the client…"
          className="w-full border border-edge bg-panel-2/60 px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 outline-none transition-colors focus:border-silver/60"
        />
        <button
          type="submit"
          aria-label="Send reply"
          className="chamfer-sm flex h-11 w-11 shrink-0 items-center justify-center bg-gradient-to-b from-[#f5f7fa] via-[#c3cad5] to-[#98a2b3] text-[#0a0b0e] transition-all hover:brightness-110"
        >
          <Icon name="arrowRight" className="h-4 w-4" />
        </button>
      </form>
    </div>
  )
}

/** Full team-side detail panel for one request. */
export function AdminRequestDetail({ request, messages, onBack }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="space-y-5"
    >
      {/* Header */}
      <div className="chamfer border border-edge bg-panel p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="mr-1 border border-edge px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted transition-colors hover:text-ink lg:hidden"
            >
              ← Back
            </button>
          )}
          <span className="font-display text-xs font-bold tracking-[0.2em] text-silver">
            {request.id}
          </span>
          <StatusBadge status={request.status} />
          <span className="ml-auto text-[10px] uppercase tracking-[0.15em] text-muted">
            Opened {formatTime(request.createdAt)}
          </span>
        </div>
        <h2 className="mt-3 font-display text-xl font-bold text-ink sm:text-2xl">
          {request.subcategory || request.category}
        </h2>
        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">
          {request.category}
          {request.subcategory ? ` · ${request.subcategory}` : ""} ·{" "}
          {request.condition} · Budget {formatKwacha(request.budget)} ZMW
        </p>
        {request.specs && (
          <div className="mt-3 border-l-2 border-edge pl-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Specifications
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{request.specs}</p>
          </div>
        )}
        {request.notes && (
          <div className="mt-3 border-l-2 border-edge pl-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Additional Notes
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{request.notes}</p>
          </div>
        )}
      </div>

      {/* Lifecycle */}
      <div className="chamfer border border-edge bg-panel px-5 py-6 sm:px-8">
        <h3 className="mb-6 font-display text-xs font-bold uppercase tracking-[0.25em] text-silver">
          Order Tracking
        </h3>
        <StatusTimeline status={request.status} />
      </div>

      {/* Quote builder (Pending) or issued quote summary */}
      {request.status === "Pending" ? (
        <QuoteBuilder request={request} />
      ) : request.quote ? (
        <div className="chamfer border border-edge bg-panel-2/50 p-5 sm:p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-muted">
            Issued Quote · ZMW
          </p>
          <p className="mt-1 font-display text-3xl font-bold text-chrome">
            {formatKwacha(request.quote.total ?? request.quote.productPrice)}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted">{request.quote.note}</p>
          <dl className="mt-4 space-y-1.5 border-t border-edge/70 pt-4 text-xs">
            {request.quote.product && (
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Product</dt>
                <dd className="text-right font-medium text-ink">{request.quote.product}</dd>
              </div>
            )}
            <div className="flex justify-between gap-3">
              <dt className="text-muted">Product / Shipping / Fee</dt>
              <dd className="text-right font-medium text-ink">
                {formatKwacha(request.quote.productPrice)} /{" "}
                {formatKwacha(request.quote.shipping ?? 0)} /{" "}
                {formatKwacha(request.quote.serviceFee ?? 0)}
              </dd>
            </div>
          </dl>
        </div>
      ) : null}

      {/* Status controls */}
      <StatusControls request={request} />

      {/* Reply thread */}
      <AdminThread request={request} messages={messages} />
    </motion.div>
  )
}