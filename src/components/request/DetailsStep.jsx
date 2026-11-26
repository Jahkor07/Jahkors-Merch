import { Field, Input, Textarea, Select } from "../ui/Field"

/** Step 3 — budget in ZMW, condition, specs and notes. */
export function DetailsStep({ draft, patch, errors }) {
  return (
    <div className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Budget in ZMW" error={errors.budget}>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-display text-sm font-bold text-silver">
              ZMW
            </span>
            <Input
              type="number"
              min="0"
              value={draft.budget}
              onChange={(e) => patch({ budget: e.target.value })}
              placeholder="e.g. 25000"
              className="pl-16"
            />
          </div>
        </Field>

        <Field label="Condition" error={errors.condition}>
          <Select
            value={draft.condition}
            onChange={(e) => patch({ condition: e.target.value })}
          >
            <option value="">Select condition…</option>
            <option>New</option>
            <option>Used</option>
            <option>Refurbished</option>
          </Select>
        </Field>
      </div>

      <Field label="Specs or preferences" hint="Optional but helps us quote faster">
        <Textarea
          value={draft.specs}
          onChange={(e) => patch({ specs: e.target.value })}
          placeholder="Model, storage, colour, size, links to the exact product…"
        />
      </Field>

      <Field label="Additional notes" hint="Optional">
        <Textarea
          value={draft.notes}
          onChange={(e) => patch({ notes: e.target.value })}
          placeholder="Anything else we should know…"
        />
      </Field>
    </div>
  )
}
