import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown, Phone } from "lucide-react";
import { IMAGES, PHONE_TEL } from "../lib";
import { Magnetic } from "../motion";
import type { T } from "../i18n";

export function Hero({ t }: { t: T["hero"] }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "24%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, reduced ? 1.08 : 1.2]);
  const midY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-14%"]);
  const frontY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-[100svh] flex items-end overflow-hidden bg-neutral-950"
    >
      {/* Layer 1 — deep background */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y: bgY, scale: bgScale }}
      >
        <img
          src={IMAGES.heroBg}
          alt=""
          className="h-full w-full object-cover opacity-40"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/70 via-neutral-950/40 to-neutral-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,10,10,0.55)_100%)]" />
      </motion.div>

      {/* Layer 2 — floating tower visual */}
      <motion.div
        className="pointer-events-none absolute right-[-18%] sm:right-[2%] top-[4%] h-[46vh] w-[70vw] max-w-[520px] opacity-55 will-change-transform sm:opacity-90 sm:h-[62vh] sm:w-[46vw]"
        style={{ y: midY }}
      >
        <motion.div
          initial={{ opacity: 0, y: 60, filter: "blur(14px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.6, ease: [0.19, 1, 0.22, 1], delay: 0.3 }}
          className="relative h-full w-full"
        >
          <img
            src={IMAGES.heroA}
            alt=""
            className="h-full w-full rounded-3xl object-cover shadow-[0_60px_120px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/10"
            loading="eager"
          />
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gold-500/0 via-gold-500/0 to-gold-500/10" />
        </motion.div>
      </motion.div>

      {/* Layer 2b — small glass card */}
      <motion.div
        className="pointer-events-none absolute hidden lg:block right-[38%] top-[30%] w-56 will-change-transform"
        style={{ y: midY }}
      >
        <motion.div
          initial={{ opacity: 0, y: 80, rotate: 4 }}
          animate={{ opacity: 1, y: 0, rotate: -3 }}
          transition={{ duration: 1.4, ease: [0.19, 1, 0.22, 1], delay: 0.75 }}
          className="rounded-2xl bg-white/[0.06] p-5 backdrop-blur-xl ring-1 ring-white/15 shadow-2xl"
        >
          <div className="text-[10px] uppercase tracking-[0.3em] text-gold-400/90">
            24 / 7
          </div>
          <div className="mt-2 text-sm leading-relaxed text-neutral-200">
            {t.badge}
          </div>
          <div className="mt-4 flex items-end gap-1">
            {[3, 6, 4, 8, 5, 9, 6].map((h, i) => (
              <motion.span
                key={i}
                className="w-2 rounded-sm bg-gradient-to-t from-gold-600 to-gold-400"
                initial={{ height: 0 }}
                animate={{ height: h * 4 }}
                transition={{ delay: 1 + i * 0.08, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Layer 3 — copy */}
      <motion.div
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 will-change-transform sm:pb-36 sm:pt-44"
        style={{ y: frontY, opacity: fade }}
      >
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mb-7 inline-flex items-center gap-3 rounded-full bg-white/[0.06] px-5 py-2 text-[11px] uppercase tracking-[0.3em] text-gold-400 ring-1 ring-white/15 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-400" />
          {t.badge}
        </motion.p>

        <h1 className="font-display max-w-3xl text-[13vw] font-semibold leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-[92px]">
          {[t.title1, t.title2].map((line, li) => (
            <span key={li} className="block overflow-hidden pb-1">
              <motion.span
                className="block will-change-transform"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 1.1,
                  delay: 0.25 + li * 0.13,
                  ease: [0.19, 1, 0.22, 1],
                }}
              >
                {li === 1 ? (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600">
                    {line}
                  </span>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.19, 1, 0.22, 1] }}
          className="mt-6 max-w-xl text-base leading-[1.7] text-neutral-300 sm:mt-8 sm:text-lg"
        >
          {t.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.88, ease: [0.19, 1, 0.22, 1] }}
          className="mt-8 flex flex-wrap items-center gap-4 sm:mt-11 sm:gap-5"
        >
          <Magnetic>
            <a
              href="#services"
              className="group inline-flex items-center gap-3 rounded-full bg-gold-500 px-9 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-neutral-950 shadow-[0_20px_50px_-12px_rgba(202,163,74,0.55)] transition-colors duration-300 hover:bg-gold-400"
            >
              {t.cta}
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-950 transition-transform duration-300 group-hover:scale-150" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-3 rounded-full px-9 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white ring-1 ring-white/25 backdrop-blur-md transition-colors duration-300 hover:bg-white/10"
            >
              <Phone size={16} strokeWidth={2.2} />
              {t.cta2}
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 sm:bottom-8"
      >
        <motion.div
          animate={reduced ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-neutral-400"
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
