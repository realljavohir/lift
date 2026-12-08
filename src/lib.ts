import { useEffect, useState } from "react";

export const PHONE_DISPLAY = "+998 97 475 03 22";
export const PHONE_TEL = "tel:+998974750322";

export const PHONE2_DISPLAY = "+998 97 724 96 93";
export const PHONE2_TEL = "tel:+998977249693";

export const MAPS_DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&destination=Tashkent%2C+Uzbekistan";

export const IMAGES = {
  heroA:
    "https://images.pexels.com/photos/14183118/pexels-photo-14183118.jpeg?auto=compress&cs=tinysrgb&w=1260&h=1900&dpr=1",
  heroB:
    "https://images.pexels.com/photos/1652542/pexels-photo-1652542.jpeg?auto=compress&cs=tinysrgb&w=1260&h=1900&dpr=1",
  heroBg:
    "https://images.pexels.com/photos/26241922/pexels-photo-26241922.jpeg?auto=compress&cs=tinysrgb&w=1920",
  about:
    "https://images.pexels.com/photos/12407009/pexels-photo-12407009.jpeg?auto=compress&cs=tinysrgb&w=1260&h=1900&dpr=1",
  aboutWide:
    "https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=1600",
  parts:
    "https://images.pexels.com/photos/37668423/pexels-photo-37668423.jpeg?auto=compress&cs=tinysrgb&w=1600",
  contact:
    "https://images.pexels.com/photos/28951257/pexels-photo-28951257.jpeg?auto=compress&cs=tinysrgb&w=1600",
} as const;

export function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setY(window.scrollY));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return y;
}

export function usePointer() {
  const [p, setP] = useState({ x: 0.5, y: 0.5 });
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: PointerEvent) => {
      setP({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return p;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}
