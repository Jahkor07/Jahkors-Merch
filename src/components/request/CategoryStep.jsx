import { categories } from "../../data/categories"
import { Icon } from "../icons"

/** Step 1 — pick a category. */
export function CategoryStep({ draft, patch, error }) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {categories.map((category) => {
          const active = draft.categoryId === category.id
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => patch({ categoryId: category.id, subcategory: "" })}
              className={`chamfer group flex flex-col items-center gap-3 border px-3 py-6 transition-all duration-300 ${
                active
                  ? "border-silver/70 bg-panel-2"
                  : "border-edge bg-panel hover:border-silver/40"
              }`}
            >
              <Icon
                name={category.icon}
                strokeWidth={1.4}
                className={`h-8 w-8 transition-colors ${active ? "text-silver" : "text-muted group-hover:text-silver"}`}
              />
              <span
                className={`font-display text-sm font-semibold tracking-wide ${
                  active ? "text-ink" : "text-muted"
                }`}
              >
                {category.name}
              </span>
            </button>
          )
        })}
      </div>
      {error && <p className="mt-3 text-xs text-rose-400">{error}</p>}
    </div>
  )
}
