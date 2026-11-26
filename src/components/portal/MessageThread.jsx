import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { Icon } from "../icons"
import { Logo } from "../Logo"
import { sendMessage, formatTime } from "../../services/store"

function Bubble({ message }) {
  const isTeam = message.from === "team"
  return (
    <motion.li
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`flex ${isTeam ? "justify-start" : "justify-end"}`}
    >
      <div className={`flex max-w-[85%] items-end gap-2.5 sm:max-w-[70%] ${isTeam ? "" : "flex-row-reverse"}`}>
        {isTeam && (
          <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-edge bg-panel-2">
            <Logo size={18} />
          </span>
        )}
        <div>
          <div
            className={`chamfer-sm px-4 py-2.5 text-sm leading-relaxed ${
              isTeam
                ? "border border-edge bg-panel-2 text-ink"
                : "bg-gradient-to-b from-[#E6C98A] via-[#C9A45C] to-[#A98544] text-[#101010]"
            }`}
          >
            {message.text}
          </div>
          <p className={`mt-1 text-[9px] uppercase tracking-[0.15em] text-muted ${isTeam ? "" : "text-right"}`}>
            {isTeam ? "Jahkors Merch" : "You"} · {formatTime(message.at)}
          </p>
        </div>
      </div>
    </motion.li>
  )
}

/** Private client ↔ sourcing team conversation for one request. */
export function MessageThread({ request }) {
  const messages = request.messages ?? []
  const [text, setText] = useState("")
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef(null)
  const replyTimer = useRef(null)

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages.length, typing])

  useEffect(() => () => clearTimeout(replyTimer.current), [])

  function submit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    sendMessage(request.id, "client", trimmed)
    setText("")
    // Demo touch: the team acknowledges new pending requests automatically.
    if (request.status === "Pending") {
      setTyping(true)
      replyTimer.current = setTimeout(() => {
        setTyping(false)
        sendMessage(
          request.id,
          "team",
          "Thanks — noted by our sourcing team. We'll reply here as soon as your ZMW quote is ready."
        )
      }, 1600)
    }
  }

  return (
    <div className="chamfer border border-edge bg-panel">
      <div className="flex items-center justify-between border-b border-edge px-5 py-4">
        <h3 className="font-display text-xs font-bold uppercase tracking-[0.25em] text-silver">
          Private Conversation
        </h3>
        <span className="text-[10px] uppercase tracking-[0.15em] text-muted">
          Only you & Jahkors Merch
        </span>
      </div>

      <ul
        ref={scrollRef}
        className="max-h-[420px] space-y-4 overflow-y-auto px-5 py-5"
      >
        {messages.map((m) => (
          <Bubble key={m.id} message={m} />
        ))}
        {typing && (
          <li className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center border border-edge bg-panel-2">
              <Logo size={18} />
            </span>
            <span className="chamfer-sm border border-edge bg-panel-2 px-4 py-2.5 text-xs text-muted">
              Jahkors Merch is typing…
            </span>
          </li>
        )}
      </ul>

      <form onSubmit={submit} className="flex gap-2 border-t border-edge p-4">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Message the sourcing team…"
          className="w-full border border-edge bg-panel-2/60 px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 outline-none transition-colors focus:border-silver/60"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="chamfer-sm flex h-11 w-11 shrink-0 items-center justify-center bg-gradient-to-b from-[#E6C98A] via-[#C9A45C] to-[#A98544] text-[#101010] transition-all hover:brightness-110"
        >
          <Icon name="arrowRight" className="h-4 w-4" />
        </button>
      </form>
    </div>
  )
}