import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Clock, BadgeCheck } from "lucide-react";
import { IMAGES } from "../lib";
import { SectionHeading } from "./SectionHeading";
import { TextReveal, revealContainer, revealItem } from "../motion";
import type { T } from "../i18n";

export function About({ t }: { t: T["about"] }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", reduced ? "0%" : "8%"]);
  const badgeY = useTransform(scrollYProgress, [0, 1], ["20%", reduced ? "0%" : "-20%"]);

  const stats = [
    { icon: Clock, label: t.stat1 },
    { icon: BadgeCheck, label: t.stat2 },
    { icon: ShieldCheck, label: t.stat3 },
  ];

  return (
    <section ref={ref} id="about" className="relative overflow-hidden bg-neutral-50 py-20 sm:py-36">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-gold-200/40 blur-[140px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
            <motion.img
              src={IMAGES.about}
              alt={t.title}
              className="aspect-[4/5] w-full scale-[1.16] object-cover will-change-transform"
              style={{ y: imgY }}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/30 to-transparent" />
          </div>
          <motion.div
            style={{ y: badgeY }}
            className="absolute -bottom-6 right-4 rounded-2xl bg-neutral-950/90 px-6 py-5 text-white shadow-2xl ring-1 ring-white/10 backdrop-blur-xl sm:-right-8 sm:px-7 sm:py-6"
          >
            <div className="font-display text-4xl font-semibold text-gold-400">24/7</div>
            <div className="mt-1 text-xs uppercase tracking-[0.2em] text-neutral-300">
              {t.stat1}
            </div>
          </motion.div>
        </motion.div>

        <div>
          <SectionHeading tag={t.tag} title={t.title} align="left" />
          <motion.div
            variants={revealContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-15%" }}
            className="mt-8 space-y-4 sm:space-y-5"
          >
            <TextReveal
              as="p"
              text={t.p1}
              delay={0.1}
              className="block text-lg leading-[1.75] text-neutral-600"
            />
            <TextReveal
              as="p"
              text={t.p2}
              delay={0.2}
              className="block text-lg leading-[1.75] text-neutral-600"
            />
          </motion.div>

          <motion.ul
            variants={revealContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-10%" }}
            className="mt-8 space-y-3 sm:mt-11 sm:space-y-4"
          >
            {stats.map((s, i) => (
              <motion.li
                key={i}
                variants={revealItem}
                className="group flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-neutral-200/80 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:ring-gold-400/50"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-white">
                  <s.icon size={20} strokeWidth={1.8} />
                </span>
                <span className="font-medium text-neutral-800">{s.label}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
