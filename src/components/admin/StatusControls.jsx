import { advanceStatus, formatKwacha } from "../../services/store"
import { Button } from "../ui/Button"
import { ORDER_STATUSES } from "../../data/site"

/**
 * Team tool: advance an order through its lifecycle.
 * Quoted → Paid happens when the client approves in the portal;
 * the team advances Paid → Ordered → Shipping → Delivered from here.
 * Each advance posts an automatic update to the client's thread.
 */
export function StatusControls({ request }) {
  const index = ORDER_STATUSES.indexOf(request.status)
  const clientAction = request.status === "Quoted"
  const done = request.status === "Delivered"
  const canAdvance =
    !done && !clientAction && request.status !== "Pending" && index >= 0
  const nextStatus = canAdvance ? ORDER_STATUSES[index + 1] : null

  return (
    <div className="chamfer border border-edge bg-panel p-5 sm:p-6">
      <h3 className="font-display text-xs font-bold uppercase tracking-[0.25em] text-silver">
        Status Controls
      </h3>

      {request.status === "Pending" && (
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Build and send a ZMW quote above — the order will move to{" "}
          <span className="text-ink">Quoted</span> automatically.
        </p>
      )}

      {clientAction && (
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Waiting on the client to approve the quote
          {request.quote ? ` of ${formatKwacha(request.quote.total ?? request.quote.productPrice)} ZMW` : ""}{" "}
          in their portal. Once they pay, the order moves to{" "}
          <span className="text-ink">Paid</span>.
        </p>
      )}

      {canAdvance && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted">
            Current: <span className="font-semibold text-ink">{request.status}</span>
            {" · "}Next: <span className="font-semibold text-ink">{nextStatus}</span>
          </p>
          <Button onClick={() => advanceStatus(request.id)}>
            Mark as {nextStatus}
          </Button>
        </div>
      )}

      {done && (
        <p className="mt-3 text-sm text-muted">
          Order delivered. The client can now leave a review from their portal.
        </p>
      )}
    </div>
  )
}