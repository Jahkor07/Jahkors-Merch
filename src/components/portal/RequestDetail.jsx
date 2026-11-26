import { StatusBadge, StatusTimeline } from "../ui/StatusBadge"
import { QuoteCard } from "./QuoteCard"
import { MessageThread } from "./MessageThread"
import { formatTime } from "../../services/store"

/** Full detail panel for one sourcing request. */
export function RequestDetail({ request, onBack }) {
  return (
    <div className="space-y-5">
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
          {request.condition} · Budget K
          {Number(request.budget).toLocaleString("en-ZM")} ZMW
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

      {/* Order lifecycle */}
      <div className="chamfer border border-edge bg-panel px-5 py-6 sm:px-8">
        <h3 className="mb-6 font-display text-xs font-bold uppercase tracking-[0.25em] text-silver">
          Order Tracking
        </h3>
        <StatusTimeline status={request.status} />
      </div>

      {/* Quote */}
      {request.quote ? (
        <QuoteCard request={request} />
      ) : (
        <div className="chamfer border border-dashed border-edge bg-panel/50 p-5 text-sm text-muted">
          Your ZMW quote is being prepared — quotes usually land within 48
          hours. Watch this space and the conversation below.
        </div>
      )}

      {/* Private inbox */}
      <MessageThread request={request} />
    </div>
  )
}
