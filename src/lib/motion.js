import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ease: "power3.out"});

export const reduceMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isDesktop = () => window.matchMedia("(min-width: 900px)").matches;

let lenis = null;

export function initSmoothScroll() {
  if (reduceMotion) return () => {};
  lenis = new Lenis({lerp: 0.11, wheelMultiplier: 1, smoothWheel: true});
  lenis.on("scroll", ScrollTrigger.update);
  const tick = time => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
    lenis = null;
  };
}

/** Scroll to an element, a selector or a y position. */
export function scrollTo(target, opts = {}) {
  if (lenis) {
    lenis.scrollTo(target, {duration: 1.4, ...opts});
    return;
  }
  const y =
    typeof target === "number"
      ? target
      : (typeof target === "string"
          ? document.querySelector(target)
          : target
        )?.getBoundingClientRect().top +
        window.scrollY +
        (opts.offset || 0);
  window.scrollTo({top: y, behavior: reduceMotion ? "auto" : "smooth"});
}

export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const lerp = (a, b, t) => a + (b - a) * t;
/** 0 below `a`, 1 above `b`, smooth in between. */
export const smoothstep = (a, b, v) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export {gsap, ScrollTrigger};

/** Fades elements marked with data-rv up into place the first time they scroll into view. */
export function revealOnEnter(scope, selector = "[data-rv]") {
  const els = gsap.utils.toArray(selector, scope);
  if (!els.length || reduceMotion) return;
  gsap.set(els, {opacity: 0, y: 26});
  ScrollTrigger.batch(els, {
    start: "top 92%",
    once: true,
    onEnter: batch =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        stagger: 0.08,
        ease: "power3.out",
        overwrite: true
      })
  });
}

/** "*word*" marks italics in the copy; returns [{ text, em }] segments. */
export function segments(text) {
  return text
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map(part =>
      part.startsWith("*")
        ? {text: part.slice(1, -1), em: true}
        : {text: part, em: false}
    );
}
