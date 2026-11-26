import { useState } from "react"
import { addQuote, formatKwacha } from "../../services/store"
import { Button } from "../ui/Button"
import { Field, Input, Textarea } from "../ui/Field"

/**
 * Team tool: compose a ZMW quote for a Pending request.
 * Total is computed live; submitting sets status → Quoted and
 * posts the quote summary to the client's private thread.
 */
export function QuoteBuilder({ request }) {
  const [form, setForm] = useState({
    product: request.specs || request.subcategory || request.category,
    productPrice: "",
    shipping: "",
    serviceFee: "",
    note: "",
  })
  const [error, setError] = useState("")

  const patch = (changes) => {
    setForm((f) => ({ ...f, ...changes }))
    setError("")
  }

  const num = (v) => Number(v) || 0
  const total = num(form.productPrice) + num(form.shipping) + num(form.serviceFee)
  const overBudget = total > request.budget

  function submit() {
    if (num(form.productPrice) <= 0) {
      setError("Enter a product price in ZMW.")
      return
    }
    const validUntil = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10)
    addQuote(request.id, {
      product: form.product.trim(),
      productPrice: num(form.productPrice),
      shipping: num(form.shipping),
      serviceFee: num(form.serviceFee),
      note: form.note.trim(),
      validUntil,
    })
  }

  return (
    <div className="chamfer border border-edge bg-panel p-5 sm:p-6">
      <h3 className="font-display text-xs font-bold uppercase tracking-[0.25em] text-silver">
        Build Quote
      </h3>
      <p className="mt-1 text-[11px] uppercase tracking-[0.15em] text-muted">
        Client budget: {formatKwacha(request.budget)} ZMW
      </p>

      <div className="mt-5 grid gap-5">
        <Field label="Product description">
          <Input
            value={form.product}
            onChange={(e) => patch({ product: e.target.value })}
            placeholder="e.g. iPhone 14 Pro · 256GB · Deep Purple"
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Product price" hint="ZMW">
            <Input
              type="number"
              min="0"
              value={form.productPrice}
              onChange={(e) => patch({ productPrice: e.target.value })}
              placeholder="19500"
            />
          </Field>
          <Field label="Shipping" hint="ZMW">
            <Input
              type="number"
              min="0"
              value={form.shipping}
              onChange={(e) => patch({ shipping: e.target.value })}
              placeholder="1600"
            />
          </Field>
          <Field label="Service fee" hint="ZMW">
            <Input
              type="number"
              min="0"
              value={form.serviceFee}
              onChange={(e) => patch({ serviceFee: e.target.value })}
              placeholder="400"
            />
          </Field>
        </div>

        <Field label="Note to client" hint="Optional">
          <Textarea
            rows={2}
            value={form.note}
            onChange={(e) => patch({ note: e.target.value })}
            placeholder="e.g. Brand new, sealed — includes shipping and clearance."
          />
        </Field>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-edge/70 pt-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
            Total (live)
          </p>
          <p className={`font-display text-2xl font-bold ${overBudget ? "text-amber-400" : "text-chrome"}`}>
            {formatKwacha(total)} ZMW
          </p>
          {overBudget && (
            <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-amber-400">
              Above client budget
            </p>
          )}
        </div>
        <Button onClick={submit}>
          Send Quote to Client
        </Button>
      </div>
      {error && <p className="mt-3 text-xs text-rose-400">{error}</p>}
    </div>
  )
}