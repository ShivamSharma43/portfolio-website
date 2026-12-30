import {useEffect, useRef, useState} from "react";
import {gsap, reduceMotion} from "../lib/motion.js";
import portrait from "../assets/img/portrait-hero.webp";
import Wordmark from "./Wordmark.jsx";
import "../styles/preloader.css";

/** Holds the page until the fonts and the hero portrait are in, then lifts away. */
export default function Preloader({onDone}) {
  const el = useRef(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.src = portrait;
    const wait = Promise.all([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      img.decode ? img.decode().catch(() => {}) : Promise.resolve()
    ]);
    const cap = new Promise(r => setTimeout(r, 3500));
    const floor = new Promise(r => setTimeout(r, reduceMotion ? 0 : 700));

    Promise.all([Promise.race([wait, cap]), floor]).then(() => {
      if (cancelled) return;
      if (reduceMotion) {
        setGone(true);
        onDone();
        return;
      }
      gsap
        .timeline({onComplete: () => setGone(true)})
        .to(el.current.querySelector(".pre-word-in"), {
          yPercent: -220,
          duration: 0.6,
          ease: "power3.in"
        })
        .add(onDone, 0.45)
        .to(
          el.current,
          {yPercent: -100, duration: 0.9, ease: "power4.inOut"},
          0.4
        );
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;
  return (
    <div className="pre" ref={el} aria-hidden="true">
      <div className="pre-word">
        <span className="pre-word-in">
          <Wordmark />
        </span>
      </div>
      <div className="pre-bar" />
    </div>
  );
}
