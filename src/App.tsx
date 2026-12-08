import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Reviews, HoursContactFooter } from "./components/Sections";
import { CursorRing } from "./components/CursorRing";
import { translations, type Lang } from "./i18n";

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem("devqala-lang");
    if (saved === "uz" || saved === "en" || saved === "ru") return saved;
  } catch {
    // storage unavailable (private mode / blocked) — fall back to browser language
  }
  const nav = navigator.language.toLowerCase();
  if (nav.startsWith("ru")) return "ru";
  if (nav.startsWith("uz")) return "uz";
  return "uz";
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const t = translations[lang];

  useEffect(() => {
    try {
      localStorage.setItem("devqala-lang", lang);
    } catch {
      // ignore: storage unavailable
    }
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-neutral-950 font-sans antialiased selection:bg-gold-500/30 selection:text-white">
      <CursorRing />
      <Nav t={t} lang={lang} setLang={setLang} />
      <AnimatePresence mode="wait">
        <motion.main
          key={lang}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Hero t={t.hero} />
          <About t={t.about} />
          <Services t={t} />
          <Reviews t={t.reviews} />
          <HoursContactFooter t={t} />
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
