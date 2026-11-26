import { Button } from "../ui/Button"
import { Icon } from "../icons"
import { approveQuote, formatKwacha } from "../../services/store"

/** ZMW quotation panel: product, price, shipping, service fee, total. */
export function QuoteCard({ request }) {
  const { quote, status } = request
  const open = status === "Quoted"
  const accepted = ["Paid", "Ordered", "Shipping", "Delivered"].includes(status)
  const total = quote.total ?? quote.productPrice

  return (
    <div className="chamfer border border-edge bg-panel-2/50 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-muted">
            {accepted ? "Approved Quote" : "Your Quote"} · ZMW
          </p>
          <p className="mt-1 font-display text-3xl font-bold text-chrome">
            {formatKwacha(total)}
          </p>
          {quote.note && (
            <p className="mt-2 max-w-md text-xs leading-relaxed text-muted">
              {quote.note}
            </p>
          )}
        </div>
        <div className="flex flex-col items-end gap-3">
          {open && (
            <>
              <Button onClick={() => approveQuote(request.id)} size="sm">
                Approve & Pay in Full
              </Button>
              <p className="text-[10px] uppercase tracking-[0.15em] text-muted">
                Valid until {quote.validUntil}
              </p>
            </>
          )}
          {accepted && (
            <span className="flex items-center gap-1.5 border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
              <Icon name="check" className="h-3 w-3" strokeWidth={2.4} />
              Paid in Full
            </span>
          )}
        </div>
      </div>

      <dl className="mt-5 space-y-1.5 border-t border-edge/70 pt-4 text-xs">
        {quote.product && (
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Product</dt>
            <dd className="text-right font-medium text-ink">{quote.product}</dd>
          </div>
        )}
        {quote.productPrice != null && (
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Product Price</dt>
            <dd className="text-right font-medium text-ink">{formatKwacha(quote.productPrice)}</dd>
          </div>
        )}
        {quote.shipping != null && (
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Shipping Cost</dt>
            <dd className="text-right font-medium text-ink">{formatKwacha(quote.shipping)}</dd>
          </div>
        )}
        {quote.serviceFee != null && (
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Service Fee</dt>
            <dd className="text-right font-medium text-ink">{formatKwacha(quote.serviceFee)}</dd>
          </div>
        )}
        <div className="flex justify-between gap-3 border-t border-edge/70 pt-2">
          <dt className="font-semibold uppercase tracking-[0.18em] text-silver">Total</dt>
          <dd className="text-right font-display font-bold text-chrome">
            {formatKwacha(total)} ZMW
          </dd>
        </div>
      </dl>
    </div>
  )
}
