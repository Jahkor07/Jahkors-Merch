import { useSearchParams } from "react-router-dom"
import { motion } from "framer-motion"
import { RequestList } from "../components/portal/RequestList"
import { RequestDetail } from "../components/portal/RequestDetail"
import { Button } from "../components/ui/Button"
import { useStore } from "../services/store"

/**
 * Phase 3 — Client Portal: private sourcing inbox + order tracking.
 * Open demo access for now; authentication layers on later without rework.
 * Selection is URL-driven (?r=JM-0142) so threads are shareable/bookmarkable.
 */
export function PortalPage() {
  const state = useStore()
  const [params, setParams] = useSearchParams()

  const requests = state.requests
  const selectedId = params.get("r")
  const selected = requests.find((r) => r.id === selectedId) ?? null
  // Desktop defaults to the newest request; mobile starts on the list.
  const active = selected ?? requests[0] ?? null

  const select = (id) => setParams({ r: id })
  const clear = () => setParams({})

  return (
    <main className="mx-auto max-w-7xl px-5 pb-24 pt-32 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-silver">
              Client Portal
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Your Sourcing Inbox
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              Quotes, approvals, order tracking and private messaging — all in
              one place. No chat apps needed.
            </p>
          </div>
          <Button href="/request" variant="ghost" size="sm">
            + New Request
          </Button>
        </div>
      </motion.div>

      {requests.length === 0 ? (
        <div className="chamfer mt-10 border border-dashed border-edge bg-panel/50 p-12 text-center">
          <p className="font-display text-lg font-semibold text-ink">
            No requests yet
          </p>
          <p className="mt-2 text-sm text-muted">
            Start your first sourcing request and it will appear here.
          </p>
          <Button href="/request" className="mt-6">
            Request a Gadget
          </Button>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 lg:grid-cols-[340px_1fr]">
          {/* List: hidden on mobile once a thread is open */}
          <div className={selectedId ? "hidden lg:block" : ""}>
            <RequestList
              requests={requests}
              selectedId={active?.id}
              onSelect={select}
            />
          </div>

          {/* Detail: hidden on mobile until a thread is chosen */}
          <div className={selectedId ? "" : "hidden lg:block"}>
            {active && (
              <RequestDetail
                key={active.id}
                request={{ ...active, messages: state.messages[active.id] ?? [] }}
                onBack={clear}
              />
            )}
          </div>
        </div>
      )}
    </main>
  )
}
