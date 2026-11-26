import { categories } from "../../data/categories"
import { Icon } from "../icons"

/** Step 2 — brand / type selection; options change with the chosen category. */
export function BrandStep({ draft, patch, error }) {
  const selected = categories.find((c) => c.id === draft.categoryId)
  if (!selected) return null

  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="chamfer-sm flex h-11 w-11 items-center justify-center border border-edge bg-panel-2">
          <Icon name={selected.icon} strokeWidth={1.4} className="h-5 w-5 text-silver" />
        </span>
        <div>
          <p className="font-display text-sm font-semibold tracking-wide text-ink">
            {selected.name}
          </p>
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
            Select a brand / type
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {(selected.subcategories ?? []).map((sub) => {
          const active = draft.subcategory === sub
          return (
            <button
              key={sub}
              type="button"
              onClick={() => patch({ subcategory: sub })}
              className={`chamfer-sm border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                active
                  ? "border-silver/70 bg-silver text-[#0a0b0e]"
                  : "border-edge bg-panel-2 text-muted hover:border-silver/40 hover:text-ink"
              }`}
            >
              {sub}
            </button>
          )
        })}
      </div>
      {error && <p className="mt-3 text-xs text-rose-400">{error}</p>}
    </div>
  )
}
