import { motion } from "framer-motion";
import { ArrowUpRight, Cog } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Magnetic, revealContainer, revealItem } from "../motion";
import type { T } from "../i18n";

export function Services({ t }: { t: T }) {
  return (
    <>
      <section id="services" className="relative bg-neutral-950 py-20 sm:py-36">
        <div className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-gold-600/10 blur-[160px]" />
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading tag={t.services.tag} title={t.services.title} dark />
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
            className="mx-auto mt-6 max-w-2xl text-center text-lg leading-[1.7] text-neutral-400"
          >
            {t.services.subtitle}
          </motion.p>

          <motion.div
            variants={revealContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-8%" }}
            className="mt-10 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
          >
            {t.services.items.map((s, i) => (
              <motion.article key={s.n} variants={revealItem}>
                <Magnetic strength={0.12} className="h-full">
                  <article className="group relative flex h-full flex-col rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/[0.07] hover:ring-gold-500/40 hover:shadow-[0_30px_60px_-20px_rgba(202,163,74,0.25)] sm:p-8">
                    <div className="flex items-start justify-between">
                      <span className="font-display text-sm tracking-[0.25em] text-gold-500/80">
                        {s.n}
                      </span>
                      <ArrowUpRight
                        size={20}
                        className="text-neutral-600 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-400"
                      />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-white sm:mt-8 sm:text-2xl">
                      {s.t}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-neutral-400">
                      {s.d}
                    </p>
                    <div className="mt-auto pt-5 sm:pt-8">
                      <div className="h-px w-full bg-white/10">
                        <div className="h-px w-0 bg-gold-500 transition-all duration-700 ease-out group-hover:w-full" />
                      </div>
                    </div>
                    <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </article>
                </Magnetic>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="parts" className="relative overflow-hidden bg-neutral-900 py-20 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="overflow-hidden rounded-[2rem] ring-1 ring-white/10">
              <img
                src="https://images.pexels.com/photos/37668423/pexels-photo-37668423.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt={t.parts.title}
                className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl bg-gold-500 px-6 py-4 text-neutral-950 shadow-xl">
              <Cog size={22} strokeWidth={1.8} />
              <span className="text-sm font-semibold uppercase tracking-[0.15em]">
                {t.parts.tag}
              </span>
            </div>
          </motion.div>

          <div className="order-1 lg:order-2">
            <SectionHeading tag={t.parts.tag} title={t.parts.title} align="left" dark />
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="mt-6 text-lg leading-[1.7] text-neutral-400"
            >
              {t.parts.subtitle}
            </motion.p>
            <motion.ul
              variants={revealContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-10%" }}
              className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {t.parts.items.map((p) => (
                <motion.li
                  key={p}
                  variants={revealItem}
                  className="flex items-center gap-3 rounded-xl bg-white/[0.04] px-4 py-3.5 text-[15px] text-neutral-200 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/[0.08] hover:ring-gold-500/30"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                  {p}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </section>
    </>
  );
}
