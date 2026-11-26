import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useSearchParams } from "react-router-dom"
import { useStore, formatTime, formatKwacha } from "../services/store"
import { StatusBadge } from "../components/ui/StatusBadge"
import { AdminRequestDetail } from "../components/admin/AdminRequestDetail"
import { Button } from "../components/ui/Button"
import { Icon } from "../components/icons"
import { Logo, Wordmark } from "../components/Logo"
import { ORDER_STATUSES } from "../data/site"

/*
 * Phase 4 — Team Dashboard.
 * Passcode-gated placeholder for real auth (swap the gate for a login
 * endpoint later; everything behind it is already endpoint-shaped).
 * Demo passcode: jahkors2026 (stored in sessionStorage for the session).
 */

const ADMIN_PASSCODE = "jahkors2026"
const SESSION_KEY = "jahkors-admin-auth"

function LoginGate({ onUnlock }) {
  const [value, setValue] = useState("")
  const [error, setError] = useState(false)

  function submit(e) {
    e.preventDefault()
    if (value.trim() === ADMIN_PASSCODE) {
      sessionStorage.setItem(SESSION_KEY, "1")
      onUnlock()
    } else {
      setError(true)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-5">
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="chamfer w-full max-w-sm border border-edge bg-panel p-8"
      >
        <div className="flex items-center gap-3">
          <Logo size={40} className="chamfer-sm" />
          <Wordmark compact />
        </div>
        <h1 className="mt-6 font-display text-xl font-bold tracking-tight text-ink">
          Team Access
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Enter the team passcode to open the sourcing dashboard.
        </p>
        <input
          type="password"
          value={value}
          onChange={(e) => { setValue(e.target.value); setError(false) }}
          placeholder="Passcode"
          autoFocus
          className="mt-5 w-full border border-edge bg-panel-2/60 px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-colors focus:border-silver/60"
        />
        {error && (
          <p className="mt-2 text-xs text-rose-400">Incorrect passcode — try again.</p>
        )}
        <Button className="mt-5 w-full" onClick={submit}>
          Unlock Dashboard
          <Icon name="arrowRight" className="h-4 w-4" />
        </Button>
        <p className="mt-4 text-center text-[10px] uppercase tracking-[0.2em] text-muted/60">
          Demo passcode: jahkors2026
        </p>
      </motion.form>
    </main>
  )
}

function RequestRow({ request, active, onSelect, messages }) {
  const needsQuote = request.status === "Pending"
  return (
    <button
      type="button"
      onClick={() => onSelect(request.id)}
      className={`block w-full border-b border-edge/60 px-5 py-4 text-left transition-colors last:border-0 ${
        active ? "bg-panel-2" : "hover:bg-panel-2/50"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-display text-[11px] font-bold tracking-[0.15em] text-silver">
          {request.id}
        </span>
        <StatusBadge status={request.status} />
      </div>
      <p className="mt-1.5 truncate text-sm font-medium text-ink">
        {request.subcategory ? `${request.subcategory} · ` : ""}{request.category}
      </p>
      <p className="mt-1 flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-muted">
        Budget {formatKwacha(request.budget)} ZMW
        {needsQuote && (
          <span className="flex items-center gap-1 text-amber-400">
            <span className="h-1.5 w-1.5 rotate-45 bg-current" />
            Needs quote
          </span>
        )}
        <span className="ml-auto normal-case tracking-normal">
          {messages.length} msg
        </span>
      </p>
    </button>
  )
}

export function AdminPage() {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(SESSION_KEY) === "1"
  )
  const state = useStore()
  const [params, setParams] = useSearchParams()
  const [filter, setFilter] = useState("All")

  const requests = useMemo(() => {
    const list = [...state.requests]
    return filter === "All" ? list : list.filter((r) => r.status === filter)
  }, [state.requests, filter])

  const selectedId = params.get("r")
  const selected = state.requests.find((r) => r.id === selectedId) ?? null
  const active = selected ?? requests[0] ?? null

  const counts = useMemo(() => {
    const map = { All: state.requests.length }
    ORDER_STATUSES.forEach((s) => {
      map[s] = state.requests.filter((r) => r.status === s).length
    })
    return map
  }, [state.requests])

  if (!unlocked) return <LoginGate onUnlock={() => setUnlocked(true)} />

  const select = (id) => setParams({ r: id })
  const clear = () => setParams({})

  return (
    <main className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-silver">
            Team Dashboard
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Sourcing Operations
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            Build quotes, advance orders through the lifecycle and reply to
            clients — every action posts an update to their private thread.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button href="/portal" variant="ghost" size="sm">
            Client View
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              sessionStorage.removeItem(SESSION_KEY)
              setUnlocked(false)
            }}
          >
            Lock
          </Button>
        </div>
      </motion.div>

      {/* Status filter bar */}
      <div className="mt-8 flex flex-wrap gap-2">
        {["All", ...ORDER_STATUSES].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`chamfer-sm border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
              filter === f
                ? "border-silver/70 bg-silver text-[#0a0b0e]"
                : "border-edge bg-panel-2 text-muted hover:border-silver/40 hover:text-ink"
            }`}
          >
            {f} ({counts[f] ?? 0})
          </button>
        ))}
      </div>

      {state.requests.length === 0 ? (
        <div className="chamfer mt-10 border border-dashed border-edge bg-panel/50 p-12 text-center">
          <p className="font-display text-lg font-semibold text-ink">No requests yet</p>
          <p className="mt-2 text-sm text-muted">
            Client requests submitted through /request will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-[340px_1fr]">
          <div className={selectedId ? "hidden lg:block" : ""}>
            <div className="chamfer border border-edge bg-panel">
              <div className="flex items-center justify-between border-b border-edge px-5 py-4">
                <h2 className="font-display text-xs font-bold uppercase tracking-[0.25em] text-silver">
                  Queue
                </h2>
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
                  {requests.length} shown
                </span>
              </div>
              <ul className="max-h-[560px] overflow-y-auto lg:max-h-[calc(100vh-380px)]">
                {requests.map((r) => (
                  <li key={r.id}>
                    <RequestRow
                      request={r}
                      active={active?.id === r.id}
                      onSelect={select}
                      messages={state.messages[r.id] ?? []}
                    />
                  </li>
                ))}
                {requests.length === 0 && (
                  <li className="px-5 py-8 text-center text-xs text-muted">
                    No requests with status “{filter}”.
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className={selectedId ? "" : "hidden lg:block"}>
            <AnimatePresence mode="wait">
              {active && (
                <AdminRequestDetail
                  key={active.id}
                  request={active}
                  messages={state.messages[active.id] ?? []}
                  onBack={clear}
                />
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </main>
  )
}