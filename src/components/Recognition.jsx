import {useLayoutEffect, useRef, useState} from "react";
import {gsap, reduceMotion, revealOnEnter} from "../lib/motion.js";
import {useCap} from "../lib/hooks.js";
import {recognition} from "../data.js";
import Rich from "./Rich.jsx";
import {ArrowUpRight} from "./Icons.jsx";
import "../styles/recognition.css";

const {items} = recognition;

/**
 * Ratings and grades count up to their value. Ranks and labels ("Top 500",
 * "2×") are shown as they are: counting those up would put a wrong figure on
 * screen. The first value is written before the browser paints, so the final
 * number never shows for a frame ahead of the count.
 */
function Figure({value}) {
  const el = useRef(null);
  useLayoutEffect(() => {
    const m = value.match(/^([\d,]+(?:\.\d+)?)(\+?)$/);
    if (!m || reduceMotion) return undefined;
    const [, num, post] = m;
    const target = parseFloat(num.replace(/,/g, ""));
    const decimals = (num.split(".")[1] || "").length;
    const state = {v: target * 0.72};
    const write = () => {
      if (!el.current) return;
      const shown = decimals
        ? state.v.toFixed(decimals)
        : Math.round(state.v).toLocaleString("en-US");
      el.current.textContent = `${shown}${post}`;
    };
    write();
    const tween = gsap.to(state, {
      v: target,
      duration: 1,
      ease: "power3.out",
      onUpdate: write
    });
    return () => tween.kill();
  }, [value]);
  return <span ref={el}>{value}</span>;
}

export default function Recognition() {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  useCap(root);

  useLayoutEffect(() => {
    if (reduceMotion) return undefined;
    const ctx = gsap.context(() => revealOnEnter(root.current), root);
    return () => ctx.revert();
  }, []);

  const item = items[active];

  return (
    <>
      <span id="recognition" className="anchor" />
      <section
        className="recog"
        ref={root}
        data-nav="dark"
        data-section="recognition"
      >
        <div className="cap" />
        <div className="recog-in">
          <div className="recog-left">
            <div className="kicker" data-rv>
              Recognition
            </div>
            <div className="recog-count" data-rv>
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </div>
            <div className="recog-stage">
              <div
                className={`recog-figure display ${item.figure.length > 6 ? "is-long" : ""}`}
                key={active}
              >
                <Figure value={item.figure} />
              </div>
            </div>
            <p className="recog-caption" key={`c${active}`}>
              {item.caption}
            </p>
          </div>

          <div className="recog-right">
            <h2 className="display" data-rv>
              <Rich text={recognition.heading} />
            </h2>
            <ol className="recog-list">
              {items.map((it, i) => {
                const Tag = it.url ? "a" : "div";
                const link = it.url
                  ? {href: it.url, target: "_blank", rel: "noreferrer"}
                  : {tabIndex: 0};
                return (
                  <li key={it.title} data-rv>
                    <Tag
                      {...link}
                      className={`recog-row ${i === active ? "is-on" : ""}`}
                      onPointerEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                    >
                      <span className="recog-no">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="recog-title">{it.title}</span>
                      <span className="recog-meta">{it.meta}</span>
                      <span className="recog-go">
                        {it.url && <ArrowUpRight />}
                      </span>
                    </Tag>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
