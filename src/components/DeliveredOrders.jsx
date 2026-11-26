import { motion } from "framer-motion"
import { deliveredOrders } from "../data/orders"
import { SectionHeading } from "./ui/SectionHeading"
import { Icon } from "./icons"

function OrderCard({ order, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="chamfer group border border-edge bg-panel transition-colors duration-300 hover:border-silver/50"
    >
      {/* Screenshot placeholder — swap in real imported product photos via `image` */}
      <div className="relative aspect-[4/3] overflow-hidden bg-panel-2">
        {order.image ? (
          <img
            src={order.image}
            alt={order.product}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${order.tint}`}>
            <div className="bg-dotgrid absolute inset-0 opacity-30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Icon
                name={order.icon}
                strokeWidth={1.2}
                className="h-14 w-14 text-silver/70 transition-all duration-500 group-hover:scale-110 group-hover:text-silver"
              />
            </div>
          </div>
        )}
        <span className="chamfer-sm absolute left-3 top-3 border border-edge bg-base/80 px-2.5 py-1 font-display text-[9px] font-bold uppercase tracking-[0.2em] text-silver backdrop-blur">
          #{order.id}
        </span>
        <span className="absolute right-3 top-3 flex items-center gap-1 border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-emerald-400 backdrop-blur">
          <Icon name="check" className="h-3 w-3" strokeWidth={2.4} />
          Delivered
        </span>
      </div>

      <div className="px-5 py-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-muted">
          {order.category} · {order.date}
        </p>
        <h3 className="mt-1.5 font-display text-sm font-semibold leading-snug text-ink">
          {order.product}
        </h3>
        <div className="mt-3 flex items-center justify-between border-t border-edge/70 pt-3">
          <span className="text-xs text-muted">{order.client}</span>
          <span className="font-display text-sm font-bold text-chrome">
            {order.price} <span className="text-[10px] font-medium text-muted">ZMW</span>
          </span>
        </div>
      </div>
    </motion.article>
  )
}

export function DeliveredOrders() {
  return (
    <section id="delivered" className="relative scroll-mt-24 overflow-hidden py-24">
      <div className="absolute inset-0 bg-panel-2/40" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Proof of Delivery"
          title="Featured Delivered Orders"
          subtitle="A look at recent sourcing wins — quoted in ZMW, paid in full, and delivered through the Jahkors Merch portal."
        />
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {deliveredOrders.map((order, i) => (
            <OrderCard key={order.id} order={order} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
