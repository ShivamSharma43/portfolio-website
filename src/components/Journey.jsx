import {useLayoutEffect, useRef, useState} from "react";
import {ScrollTrigger, scrollTo} from "../lib/motion.js";
import {useCap, useStickEnd, anchorTop} from "../lib/hooks.js";
import {useOss, fill} from "../lib/useOss.jsx";
import {journey} from "../data.js";
import "../styles/journey.css";

const n = journey.length;

// Dial geometry. Angles are clockwise from twelve o'clock.
const C = 300;
const R = 208;
const A0 = -128;
const A1 = 128;
const angleOf = i => A0 + ((A1 - A0) * i) / (n - 1);
const point = (deg, r) => {
  const rad = (deg * Math.PI) / 180;
  return [C + r * Math.sin(rad), C - r * Math.cos(rad)];
};
const CIRC = 2 * Math.PI * R;

export default function Journey() {
  const root = useRef(null);
  const oss = useOss();
  const [active, setActive] = useState(0);
  useCap(root);
  useStickEnd(root);

  useLayoutEffect(() => {
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: self => {
        const i = Math.min(n - 1, Math.floor(self.progress * n));
        setActive(prev => (prev === i ? prev : i));
      }
    });
    return () => st.kill();
  }, []);

  const goTo = i => {
    const travel = root.current.offsetHeight - window.innerHeight;
    scrollTo(anchorTop("journey") + (travel * (i + 0.5)) / n, {duration: 1.1});
  };

  const item = journey[active];
  const sweep = ((angleOf(active) - A0) / 360) * CIRC;

  return (
    <>
      <span id="journey" className="anchor" />
      <section
        className="journey scene stick-end"
        ref={root}
        data-nav="light"
        data-section="journey"
        style={{"--n": n}}
      >
        <div className="cap" />
        <div className="stage">
          <div className="journey-in">
            <div className="dial">
              <svg viewBox="0 0 600 600" aria-hidden="true">
                <circle className="dial-ring" cx={C} cy={C} r={R} />
                <circle
                  className="dial-sweep"
                  cx={C}
                  cy={C}
                  r={R}
                  strokeDasharray={`${sweep} ${CIRC}`}
                  transform={`rotate(${A0 - 90} ${C} ${C})`}
                />
                {journey.map((j, i) => {
                  const a = angleOf(i);
                  const [x1, y1] = point(a, R + 12);
                  const [x2, y2] = point(a, R + 26);
                  const [tx, ty] = point(a, R + 54);
                  const [dx, dy] = point(a, R);
                  return (
                    <g
                      key={i}
                      className={`dial-tick ${i === active ? "is-on" : i < active ? "is-done" : ""}`}
                    >
                      <line x1={x1} y1={y1} x2={x2} y2={y2} />
                      <circle cx={dx} cy={dy} r="4.5" />
                      <text
                        x={tx}
                        y={ty}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        {j.year}
                      </text>
                    </g>
                  );
                })}
                <g
                  className="dial-knob"
                  style={{transform: `rotate(${angleOf(active)}deg)`}}
                >
                  <circle cx={C} cy={C - R} r="11" />
                </g>
              </svg>

              <div className="dial-center">
                <div className="dial-year display" key={active}>
                  {item.year}
                </div>
                <div className="dial-count">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(n).padStart(2, "0")}
                </div>
              </div>

              <div className="dial-hits">
                {journey.map((j, i) => {
                  const [x, y] = point(angleOf(i), R + 40);
                  return (
                    <button
                      key={i}
                      style={{
                        left: `${(x / 600) * 100}%`,
                        top: `${(y / 600) * 100}%`
                      }}
                      onClick={() => goTo(i)}
                      aria-label={`${j.year}: ${j.title}`}
                      aria-current={i === active ? "step" : undefined}
                    />
                  );
                })}
              </div>
            </div>

            <div className="journey-text">
              <div className="kicker">Journey</div>
              <h2 className="display">
                Education and <em>experience.</em>
              </h2>

              <article className="journey-item" key={active}>
                <div className="journey-kicker">
                  {item.kicker}
                  {item.current && <span>Now</span>}
                </div>
                <h3 className="display">{item.title}</h3>
                <div className="journey-place">{item.place}</div>
                <p>{fill(item.text, oss)}</p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
