import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { LANGS, type Lang, type T } from "../i18n";
import { PHONE_TEL } from "../lib";
import { LogoLockup } from "./LogoMark";

const SECTIONS = ["home", "about", "services", "parts", "contact"] as const;
const ANCHORS: Record<(typeof SECTIONS)[number], keyof T["nav"]> = {
  home: "home",
  about: "about",
  services: "services",
  parts: "parts",
  contact: "contact",
};

export function Nav({ t, lang, setLang }: { t: T; lang: Lang; setLang: (l: Lang) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = SECTIONS.map((s) => ({ href: `#${s}`, label: t.nav[ANCHORS[s]] }));

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-neutral-950/85 shadow-lg backdrop-blur-xl ring-1 ring-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="text-white">
            <LogoLockup name="Devqala" sub="Lift Servis" />
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-[13px] font-medium uppercase tracking-[0.16em] text-neutral-300 transition-colors duration-300 hover:text-white"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center rounded-full ring-1 ring-white/15 backdrop-blur-md sm:flex">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-widest transition-colors duration-300 ${
                    lang === l.code
                      ? "bg-gold-500 text-neutral-950"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <a
              href={PHONE_TEL}
              className="hidden items-center gap-2 rounded-full bg-white/[0.06] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white ring-1 ring-white/15 backdrop-blur-md transition-colors duration-300 hover:bg-white/15 md:inline-flex"
            >
              <Phone size={13} />
              {t.nav.call}
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Menu"
              className="flex h-11 w-11 items-center justify-center rounded-full text-white ring-1 ring-white/15 backdrop-blur-md transition-colors hover:bg-white/10 lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-neutral-950/98 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between px-6 py-4">
              <LogoLockup name="Devqala" sub="Lift Servis" />
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="flex h-11 w-11 items-center justify-center rounded-full text-white ring-1 ring-white/15"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="mt-10 flex flex-col gap-2 px-6">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                  className="border-b border-white/10 py-5 font-display text-3xl font-semibold text-white transition-colors hover:text-gold-400"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-10 flex items-center justify-between px-6">
              <div className="flex items-center rounded-full ring-1 ring-white/15">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold tracking-widest ${
                      lang === l.code
                        ? "bg-gold-500 text-neutral-950"
                        : "text-neutral-400"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-950"
              >
                <Phone size={13} />
                {t.nav.call}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
