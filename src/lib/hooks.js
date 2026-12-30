import {useEffect, useLayoutEffect, useState} from "react";
import {ScrollTrigger} from "./motion.js";

/** Keeps --h on a `.stick-end` section equal to its height, which its sticky offset needs. */
export function useStickEnd(ref) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const set = () => el.style.setProperty("--h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
}

/** Flattens a section's curved `.cap` as the section rises to the top of the viewport. */
export function useCap(ref) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "top 8%",
      scrub: true,
      onUpdate: self =>
        el.style.setProperty("--cap", (1 - self.progress).toFixed(4))
    });
    return () => st.kill();
  }, [ref]);
}

export function useMedia(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener("change", on);
    on();
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

/** The natural document offset of an anchor placed before a (possibly sticky) section. */
export function anchorTop(id) {
  const el = document.getElementById(id);
  return el ? el.getBoundingClientRect().top + window.scrollY : 0;
}
