import { motion } from "framer-motion";
import { Quote, Phone, MapPin, Clock, ArrowRight, ArrowUpRight } from "lucide-react";
import { MAPS_DIRECTIONS, PHONE2_DISPLAY, PHONE2_TEL, PHONE_DISPLAY, PHONE_TEL } from "../lib";
import { SectionHeading } from "./SectionHeading";
import { Magnetic, revealContainer, revealItem } from "../motion";
import type { T } from "../i18n";

export function Reviews({ t }: { t: T["reviews"] }) {
  return (
    <section className="relative bg-neutral-50 py-20 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading tag={t.tag} title={t.title} />
        <motion.div
          variants={revealContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10%" }}
          className="mt-10 grid gap-4 sm:mt-16 sm:gap-6 lg:grid-cols-3"
        >
          {t.items.map((r, i) => (
            <motion.figure
              key={i}
              variants={revealItem}
              className="group relative flex flex-col rounded-3xl bg-white p-6 ring-1 ring-neutral-200/70 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-25px_rgba(0,0,0,0.25)] hover:ring-gold-400/60 sm:p-9"
            >
              <Quote
                size={36}
                className="text-gold-500/25 transition-colors duration-500 group-hover:text-gold-500/60"
                strokeWidth={1.5}
              />
              <blockquote className="mt-5 flex-1 text-[15px] leading-[1.8] text-neutral-700">
                {r.text}
              </blockquote>
              <figcaption className="mt-7 border-t border-neutral-100 pt-5">
                <div className="h-4 w-px bg-gold-500" />
                <div className="mt-3 text-sm font-semibold text-neutral-900">
                  {r.role}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function HoursContactFooter({ t }: { t: T }) {
  return (
    <>
      <section id="hours" className="relative bg-neutral-50 pb-20 sm:pb-36">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-12%" }}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            className="overflow-hidden rounded-[2rem] bg-neutral-950 ring-1 ring-white/10"
          >
            <div className="grid gap-0 sm:grid-cols-2">
              <div className="border-b border-white/10 p-6 sm:border-b-0 sm:border-r sm:p-9">
                <div className="flex items-center gap-3 text-neutral-400">
                  <Clock size={18} className="text-gold-500" strokeWidth={1.8} />
                  <span className="text-xs uppercase tracking-[0.25em]">{t.hours.row1}</span>
                </div>
                <div className="mt-4 font-display text-2xl font-semibold text-white">
                  {t.hours.row1v}
                </div>
              </div>
              <div className="p-6 sm:p-9">
                <div className="flex items-center gap-3 text-neutral-400">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-xs uppercase tracking-[0.25em]">{t.hours.row2}</span>
                </div>
                <div className="mt-4 font-display text-2xl font-semibold text-gold-400">
                  {t.hours.row2v}
                </div>
              </div>
            </div>
            <div className="border-t border-white/10 bg-white/[0.03] px-6 py-4 text-sm text-neutral-400 sm:px-9 sm:py-5">
              {t.hours.note}
            </div>
          </motion.div>
        </div>
      </section>

      <footer id="contact" className="relative overflow-hidden bg-neutral-950">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-gold-600/10 blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-2">
          <div>
            <SectionHeading tag={t.contact.tag} title={t.contact.title} align="left" dark />
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="mt-6 max-w-md text-lg leading-[1.7] text-neutral-400"
            >
              {t.contact.subtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="mt-9 sm:mt-11"
            >
              <Magnetic>
                <a
                  href={PHONE_TEL}
                  className="group inline-flex items-center gap-3 rounded-full bg-gold-500 px-9 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-neutral-950 shadow-[0_20px_50px_-12px_rgba(202,163,74,0.55)] transition-colors duration-300 hover:bg-gold-400"
                >
                  {t.contact.cta}
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div
            variants={revealContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-10%" }}
            className="space-y-3 sm:space-y-4"
          >
            <motion.a
              variants={revealItem}
              href={PHONE_TEL}
              className="group flex items-center gap-5 rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10 backdrop-blur-md transition-all duration-300 hover:bg-white/[0.08] hover:ring-gold-500/40"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/10 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-neutral-950">
                <Phone size={20} strokeWidth={1.8} />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.25em] text-neutral-500">
                  {t.contact.phoneLabel}
                </span>
                <span className="mt-1 block text-lg font-medium text-white" dir="ltr">
                  {PHONE_DISPLAY}
                </span>
              </span>
              <ArrowUpRight size={18} className="ml-auto text-neutral-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-400" />
            </motion.a>

            <motion.a
              variants={revealItem}
              href={PHONE2_TEL}
              className="group flex items-center gap-5 rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10 backdrop-blur-md transition-all duration-300 hover:bg-white/[0.08] hover:ring-gold-500/40"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/10 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-neutral-950">
                <Phone size={20} strokeWidth={1.8} />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.25em] text-neutral-500">
                  {t.contact.phoneLabel} 2
                </span>
                <span className="mt-1 block text-lg font-medium text-white" dir="ltr">
                  {PHONE2_DISPLAY}
                </span>
              </span>
              <ArrowUpRight size={18} className="ml-auto text-neutral-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-400" />
            </motion.a>

            <motion.a
              variants={revealItem}
              href={MAPS_DIRECTIONS}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5 rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10 backdrop-blur-md transition-all duration-300 hover:bg-white/[0.08] hover:ring-gold-500/40"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/10 text-gold-400 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-neutral-950">
                <MapPin size={20} strokeWidth={1.8} />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.25em] text-neutral-500">
                  {t.contact.addressLabel}
                </span>
                <span className="mt-1 block text-lg font-medium text-white">
                  {t.contact.address}
                </span>
              </span>
              <ArrowUpRight size={18} className="ml-auto text-neutral-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-400" />
            </motion.a>

            <motion.div
              variants={revealItem}
              className="overflow-hidden rounded-2xl ring-1 ring-white/10"
            >
              <img
                src="https://images.pexels.com/photos/28951257/pexels-photo-28951257.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt={t.contact.address}
                className="aspect-[16/7] w-full object-cover opacity-70 transition-opacity duration-500 hover:opacity-90 sm:aspect-[21/9]"
                loading="lazy"
              />
            </motion.div>
          </motion.div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-neutral-500 sm:flex-row">
            <div className="text-xs uppercase tracking-[0.25em] text-neutral-400">
              {t.footer.tagline}
            </div>
            <div>© {new Date().getFullYear()} Devqala Lift Servis. {t.footer.rights}</div>
          </div>
        </div>
      </footer>
    </>
  );
}
