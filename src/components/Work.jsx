import {useEffect, useLayoutEffect, useRef, useState} from "react";
import {
  gsap,
  ScrollTrigger,
  scrollTo,
  reduceMotion,
  revealOnEnter
} from "../lib/motion.js";
import {useStickEnd, useMedia, anchorTop} from "../lib/hooks.js";
import {work, moreBuilds} from "../data.js";
import Mock from "./Mocks.jsx";
import {ArrowUpRight} from "./Icons.jsx";
import quickmart from "../assets/img/preview-quickmart.webp";
import numisnest from "../assets/img/preview-numisnest.webp";
import trends from "../assets/img/preview-trends.webp";
import "../styles/work.css";

const previews = {quickmart, numisnest, trends};
const n = work.length;

function MoreBuilds() {
  const list = useRef(null);
  const frame = useRef(null);
  const [hover, setHover] = useState(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (min-width: 900px)").matches)
      return undefined;
    const x = gsap.quickTo(frame.current, "x", {
      duration: 0.6,
      ease: "power3.out"
    });
    const y = gsap.quickTo(frame.current, "y", {
      duration: 0.6,
      ease: "power3.out"
    });
    const move = e => {
      const r = list.current.getBoundingClientRect();
      x(e.clientX - r.left);
      y(e.clientY - r.top);
    };
    const el = list.current;
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);

  const shown = hover != null ? moreBuilds[hover].preview : null;

  return (
    <div className="builds">
      <header className="builds-head">
        <div className="kicker" data-rv>
          More builds
        </div>
        <h3 className="display" data-rv>
          Other things <em>I've built.</em>
        </h3>
      </header>

      <ul
        className="builds-list"
        ref={list}
        onPointerLeave={() => setHover(null)}
      >
        {moreBuilds.map((b, i) => (
          <li key={b.name} onPointerEnter={() => setHover(i)} data-rv>
            <span className="builds-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="builds-name display">{b.name}</span>
            <span className="builds-what">{b.what}</span>
            <span className="builds-stack">{b.stack}</span>
            <span className="builds-links">
              {b.live && (
                <a
                  className="link"
                  href={b.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live <ArrowUpRight />
                </a>
              )}
              <a
                className="link"
                href={b.code}
                target="_blank"
                rel="noreferrer"
              >
                Code <ArrowUpRight />
              </a>
            </span>
          </li>
        ))}
        <div
          className={`builds-preview ${shown ? "is-on" : ""}`}
          ref={frame}
          aria-hidden="true"
        >
          {Object.entries(previews).map(([key, src]) => (
            <img
              key={key}
              src={src}
              alt=""
              loading="lazy"
              className={shown === key ? "is-on" : ""}
            />
          ))}
        </div>
      </ul>
    </div>
  );
}

export default function Work() {
  const root = useRef(null);
  const scene = useRef(null);
  const desktop = useMedia("(min-width: 900px)");
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(() => new Set());
  useStickEnd(root);

  // Large screens: one pinned stage, the entries swap as you scroll.
  useLayoutEffect(() => {
    if (!desktop) return undefined;
    const st = ScrollTrigger.create({
      trigger: scene.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: self => {
        const at = Math.min(n - 1e-4, self.progress * n);
        const i = Math.floor(at);
        scene.current.style.setProperty("--seg", (at - i).toFixed(4));
        setActive(prev => (prev === i ? prev : i));
      }
    });
    return () => st.kill();
  }, [desktop]);

  // Small screens: entries sit in the page and wake up as they come into view.
  useEffect(() => {
    if (desktop) return undefined;
    const io = new IntersectionObserver(
      entries => {
        const hits = entries
          .filter(e => e.isIntersecting)
          .map(e => e.target.dataset.id);
        if (hits.length) setSeen(prev => new Set([...prev, ...hits]));
      },
      {threshold: 0.25}
    );
    scene.current.querySelectorAll(".work-item").forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [desktop]);

  useLayoutEffect(() => {
    if (reduceMotion) return undefined;
    const ctx = gsap.context(() => revealOnEnter(root.current), root);
    return () => ctx.revert();
  }, []);

  const goTo = i => {
    if (!desktop) return;
    const travel = scene.current.offsetHeight - window.innerHeight;
    scrollTo(anchorTop("work") + (travel * (i + 0.5)) / n, {duration: 1.2});
  };

  const state = (item, i) => {
    if (!desktop) return seen.has(item.id) ? "is-on" : "";
    return i === active ? "is-on" : i < active ? "is-before" : "is-after";
  };

  return (
    <>
      <span id="work" className="anchor" />
      <section
        className="work stick-end"
        ref={root}
        data-nav="dark"
        data-section="work"
      >
        <div className="work-scene scene" ref={scene} style={{"--n": n}}>
          <div className="stage">
            <header className="work-top">
              <div className="kicker">Work</div>
              <div className="work-counter">
                <span key={active}>{String(active + 1).padStart(2, "0")}</span>
                <i>/ {String(n).padStart(2, "0")}</i>
              </div>
            </header>

            <div className="work-items">
              {work.map((item, i) => (
                <article
                  className={`work-item ${state(item, i)}`}
                  key={item.id}
                  data-id={item.id}
                >
                  <div className="work-copy">
                    <div className="kicker plain work-kicker">
                      {item.kicker}
                    </div>
                    <h3 className="display">{item.title}</h3>
                    <p className="work-tagline serif-em">{item.tagline}</p>
                    <div className="work-meta">{item.meta}</div>
                    {item.sections.map(s => (
                      <div className="work-section" key={s.label}>
                        <h4>{s.label}</h4>
                        <p>{s.text}</p>
                      </div>
                    ))}
                    <ul className="work-tags">
                      {item.tags.map(t => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    {item.link && (
                      <a
                        className="pill work-link"
                        href={item.link.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span className="dot">
                          <ArrowUpRight />
                        </span>
                        {item.link.label}
                      </a>
                    )}
                  </div>
                  <div className="work-mock">
                    <Mock kind={item.mock} />
                  </div>
                </article>
              ))}
            </div>

            <ol className="work-index">
              {work.map((item, i) => (
                <li
                  key={item.id}
                  className={
                    i === active ? "is-on" : i < active ? "is-done" : ""
                  }
                >
                  <button onClick={() => goTo(i)}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {item.index}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <MoreBuilds />
      </section>
    </>
  );
}
