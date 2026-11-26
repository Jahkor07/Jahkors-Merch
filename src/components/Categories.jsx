import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { categories } from "../data/categories"
import { SectionHeading } from "./ui/SectionHeading"
import { Icon } from "./icons"

const MotionLink = motion(Link)

function CategoryArtwork({ item }) {
  return (
    <div className={`absolute inset-0 overflow-hidden bg-gradient-to-br ${item.tint}`}>
      <div className="bg-dotgrid absolute inset-0 opacity-20" />

      <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/[0.08]" />
      <div className="absolute -right-5 -top-9 h-40 w-40 rounded-full border border-white/[0.08]" />
      <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full border border-white/[0.06]" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-full border border-silver/20 bg-base/20 shadow-[0_0_70px_rgba(201,164,92,0.08)] backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-silver/50">
          <Icon
            name={item.icon}
            strokeWidth={1.2}
            className="h-14 w-14 text-silver/80 transition-colors duration-500 group-hover:text-silver"
          />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-px w-0 bg-silver transition-all duration-700 group-hover:w-full" />
    </div>
  )
}

function CategoryCard({ category, index }) {
  const featured = category.featured

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -5 }}
      className={`group relative overflow-hidden border border-edge bg-panel transition-colors duration-300 hover:border-silver/50 ${
        featured ? "sm:col-span-2" : ""
      }`}
    >
      {featured ? (
        <div className="grid sm:grid-cols-2">
          <div className="relative min-h-[200px] overflow-hidden">
            {category.image ? (
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <CategoryArtwork item={category} />
            )}
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-silver">
              Explore category
            </span>

            <h3 className="mt-3 font-display text-2xl font-bold text-ink">
              {category.name}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              {category.blurb}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {category.subcategories.map((sub) => (
                <Link
                  key={sub}
                  to={`/request?category=${category.id}&sub=${encodeURIComponent(sub)}`}
                  className="border border-edge bg-panel-2 px-3 py-2 text-[10px] font-medium uppercase tracking-wider text-muted transition-colors hover:border-silver/50 hover:text-ink"
                >
                  {sub}
                </Link>
              ))}
            </div>

            <Link
              to={`/request?category=${category.id}`}
              className="mt-6 inline-flex w-fit items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-silver transition-all hover:gap-5"
            >
              Request this category
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="relative aspect-[16/9] overflow-hidden">
            {category.image ? (
              <img
                src={category.image}
                alt={category.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <CategoryArtwork item={category} />
            )}

            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-base/80 to-transparent" />
            <span className="absolute bottom-4 left-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-silver">
              Explore category
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 p-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">
                {category.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {category.blurb}
              </p>
            </div>

            <Link
              to={`/request?category=${category.id}`}
              aria-label={`Request ${category.name}`}
              className="flex h-10 w-10 shrink-0 items-center justify-center border border-edge text-silver transition-all duration-300 hover:border-silver hover:bg-silver hover:text-[#101010]"
            >
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
        </>
      )}
    </motion.article>
  )
}

function CustomRequestCard({ index }) {
  return (
    <MotionLink
      to="/request"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -4 }}
      className="group flex flex-col justify-between gap-5 border border-dashed border-edge bg-panel/50 p-6 transition-colors hover:border-silver/50 sm:col-span-2 sm:flex-row sm:items-center sm:p-8"
    >
      <div>
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-silver">
          Have something else in mind?
        </span>
        <h3 className="mt-3 font-display text-xl font-bold text-ink">
          Let's find it for you.
        </h3>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
          Tell us what you are looking for and we'll help you explore your sourcing options.
        </p>
      </div>

      <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-edge text-silver transition-all duration-300 group-hover:border-silver group-hover:bg-silver group-hover:text-[#101010]">
        <Icon name="arrowRight" className="h-5 w-5" />
      </span>
    </MotionLink>
  )
}

export function Categories() {
  return (
    <section id="categories" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="site-container">
        <SectionHeading
          eyebrow="Explore Jahkors"
          title="What Are You Looking For?"
          subtitle="From everyday technology to your next favourite fit, tell us what you need and let us help you source it."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <CategoryCard
              key={category.id}
              category={category}
              index={index}
            />
          ))}

          <CustomRequestCard index={categories.length} />
        </div>
      </div>
    </section>
  )
}