import {useLayoutEffect, useRef, useState} from "react";
import {gsap, reduceMotion, revealOnEnter} from "../lib/motion.js";
import {useCap, useStickEnd} from "../lib/hooks.js";
import {skills} from "../data.js";
import Mark, {markKind} from "./Mark.jsx";
import "../styles/skills.css";

const {families, elements} = skills;
const familyLabel = Object.fromEntries(families.map(f => [f.id, f.label]));

export default function Skills() {
  const root = useRef(null);
  const [family, setFamily] = useState(null);
  const [current, setCurrent] = useState(1);
  useCap(root);
  useStickEnd(root);

  useLayoutEffect(() => {
    if (reduceMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.from(".el", {
        opacity: 0,
        y: 34,
        rotateX: -50,
        duration: 0.9,
        ease: "power3.out",
        stagger: {each: 0.022, from: "start"},
        scrollTrigger: {trigger: ".table", start: "top 82%", once: true},
        clearProps: "transform,opacity"
      });
      revealOnEnter(root.current);
    }, root);
    return () => ctx.revert();
  }, []);

  const pick = id => {
    const next = family === id ? null : id;
    setFamily(next);
    if (next) setCurrent(elements.findIndex(e => e.family === next));
  };

  const el = elements[current];

  return (
    <>
      <span id="skills" className="anchor" />
      <section
        className="skills stick-end"
        ref={root}
        data-nav="light"
        data-section="skills"
      >
        <div className="cap" />
        <div className="skills-in">
          <header className="skills-head">
            <div>
              <div className="kicker" data-rv>
                Skills
              </div>
              <h2 className="display" data-rv>
                The stack, <em>element by element.</em>
              </h2>
            </div>
            <p data-rv>
              {elements.length} elements in {families.length} families. Hover a
              tile to see where I've used it, or pick a family to light it up.
            </p>
          </header>

          <div
            className="families"
            role="group"
            aria-label="Filter by family"
            data-rv
          >
            {families.map(f => (
              <button
                key={f.id}
                className={`family f-${f.id} ${family === f.id ? "is-on" : ""}`}
                aria-pressed={family === f.id}
                onClick={() => pick(f.id)}
              >
                <i />
                {f.label}
              </button>
            ))}
          </div>

          <div className="skills-body">
            <div className={`table ${family ? "is-filtered" : ""}`}>
              {elements.map((e, i) => (
                <button
                  key={e.sym}
                  className={`el f-${e.family} ${i === current ? "is-current" : ""} ${
                    family && family !== e.family ? "is-dim" : ""
                  }`}
                  onPointerEnter={() => setCurrent(i)}
                  onFocus={() => setCurrent(i)}
                  onClick={() => setCurrent(i)}
                  aria-label={`${e.name}, ${familyLabel[e.family]}`}
                >
                  <span className="el-no">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`el-mark is-${markKind(e)}`}>
                    <Mark el={e} />
                  </span>
                  <span className="el-sym">{e.sym}</span>
                  <span className="el-name">{e.name}</span>
                </button>
              ))}
            </div>

            <aside className={`detail f-${el.family}`} aria-live="polite">
              <div className={`detail-art is-${markKind(el)}`} key={el.sym}>
                <Mark el={el} />
              </div>
              <div className="detail-text" key={`${el.sym}-t`}>
                <div className="detail-no">
                  No. {String(current + 1).padStart(2, "0")} ·{" "}
                  {familyLabel[el.family]}
                </div>
                <h3 className="display">{el.name}</h3>
                {el.note && <p>{el.note}</p>}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
