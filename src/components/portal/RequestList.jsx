import { StatusBadge } from "../ui/StatusBadge"
import { formatTime } from "../../services/store"

/** Sidebar list of all sourcing requests (demo access — no login yet). */
export function RequestList({ requests, selectedId, onSelect }) {
  return (
    <div className="chamfer border border-edge bg-panel">
      <div className="flex items-center justify-between border-b border-edge px-5 py-4">
        <h2 className="font-display text-xs font-bold uppercase tracking-[0.25em] text-silver">
          My Requests
        </h2>
        <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
          {requests.length} total
        </span>
      </div>
      <ul className="max-h-[520px] overflow-y-auto lg:max-h-[calc(100vh-320px)]">
        {requests.map((request) => {
          const active = request.id === selectedId
          return (
            <li key={request.id}>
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
                  {request.subcategory ? `${request.subcategory} · ` : ""}
                  {request.category}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-muted">
                  Budget K{Number(request.budget).toLocaleString("en-ZM")} ZMW ·{" "}
                  {formatTime(request.createdAt)}
                </p>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
