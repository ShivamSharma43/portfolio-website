import {useEffect, useLayoutEffect, useRef} from "react";
import {gsap, reduceMotion, scrollTo, lerp} from "../lib/motion.js";
import {anchorTop} from "../lib/hooks.js";
import {useOss, fill} from "../lib/useOss.jsx";
import {person, hero, curtain, stats} from "../data.js";
import portrait from "../assets/img/portrait-hero.webp";
import HeroCards from "./HeroCards.jsx";
import {Arrow} from "./Icons.jsx";
import "../styles/intro.css";

const format = (stat, v) => {
  const n = stat.decimals
    ? v.toFixed(stat.decimals)
    : Math.round(v).toLocaleString("en-US");
  return `${stat.prefix || ""}${n}${stat.suffix || ""}`;
};

// Where each stat's leader line runs, in % of the stage: from the figure to the arch.
const LEADERS = {
  cgpa: "M27 33 L33.5 33 L39.4 42",
  prs: "M28.5 70 L33.5 70 L39.4 62",
  leetcode: "M73 27 L66.5 27 L60.6 37",
  amazon: "M71.5 62 L66.5 62 L60.6 55"
};

export default function Intro({ready}) {
  const root = useRef(null);
  const oss = useOss();
  const live = useRef(oss);
  live.current = oss;
  const count = useRef({t: 0});
  const nums = useRef({});

  const target = s => (s.live ? live.current[s.live] : s.value);
  const renderCounts = () => {
    for (const s of stats) {
      const el = nums.current[s.id];
      if (el)
        el.textContent = format(s, lerp(s.from, target(s), count.current.t));
    }
  };

  // Live numbers can land after the counters have finished.
  useEffect(renderCounts, [oss.merged]);

  useLayoutEffect(() => {
    const el = root.current;
    const sheet = el.querySelector(".curtain");
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 900px)",
        mobile: "(max-width: 899px)",
        calm: "(prefers-reduced-motion: reduce)"
      },
      c => {
        const arch = c.conditions.desktop
          ? {ct: 15, cb: 13, cx: 39.5}
          : {ct: 27, cb: 27, cx: 19};
        const q = gsap.utils.selector(el);

        // The figures count up on a clock rather than with the scrollbar, so
        // stopping part-way never leaves a wrong number on screen.
        const counter = gsap.fromTo(
          count.current,
          {t: 0},
          {
            t: 1,
            duration: c.conditions.calm ? 0 : 1.7,
            ease: "power3.out",
            paused: true,
            onUpdate: renderCounts
          }
        );
        const runCounter = forward => {
          if (forward) {
            counter.restart();
          } else {
            counter.pause(0);
            count.current.t = 0;
            renderCounts();
          }
        };

        const tl = gsap.timeline({
          defaults: {ease: "none"},
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            scrub: c.conditions.calm ? true : 0.6,
            onUpdate: self => {
              sheet.dataset.nav = self.progress > 0.9 ? "light" : "dark";
            }
          }
        });

        // 0 – 22: the sheet rises over the hero
        tl.fromTo(
          sheet,
          {yPercent: 100},
          {yPercent: 0, duration: 22, ease: "power1.inOut"},
          0
        )
          .fromTo(sheet, {"--cr": 3.5}, {"--cr": 0, duration: 7}, 15)
          .to(q(".hero-inner"), {yPercent: -9, scale: 0.95, duration: 22}, 0)
          .to(q(".hero-shade"), {opacity: 0.55, duration: 22}, 0)
          .from(
            q(".curtain-copy h2 .line > span"),
            {yPercent: 115, duration: 8, stagger: 2, ease: "power2.out"},
            9
          )
          .from(q(".curtain-copy .kicker"), {opacity: 0, duration: 5}, 11)

          // 28 – 48: the sheet closes down into an arch
          .set(q(".stats"), {autoAlpha: 1}, 22.5)
          .set(q(".hero"), {autoAlpha: 0}, 22.5)
          .to(
            sheet,
            {
              "--ct": arch.ct,
              "--cb": arch.cb,
              "--cx": arch.cx,
              "--cr": 50,
              duration: 20,
              ease: "power2.inOut"
            },
            28
          )
          .to(q(".curtain-fill.arch"), {opacity: 1, duration: 16}, 30)
          .fromTo(
            q(".curtain-copy"),
            {scale: 1.32},
            {scale: 1, duration: 20, ease: "power2.inOut"},
            28
          )
          .from(
            q(".curtain-note, .curtain-sign"),
            {opacity: 0, y: 12, duration: 6, stagger: 2},
            43
          )

          // 40 – 70: figures and their leader lines
          .from(
            q(".stat"),
            {opacity: 0, y: 26, duration: 7, stagger: 3, ease: "power2.out"},
            41
          )
          .fromTo(
            q(".stats-lines path"),
            {strokeDashoffset: 1},
            {strokeDashoffset: 0, duration: 8, stagger: 3},
            41
          )
          .from(
            q(".stats-lines circle"),
            {opacity: 0, duration: 3, stagger: 3},
            47
          )
          .call(() => runCounter(tl.scrollTrigger.direction > 0), null, 43)

          // 72 – 94: the arch opens into the About page
          .to(q(".stat, .stats-lines"), {opacity: 0, duration: 6}, 72)
          .to(q(".curtain-copy"), {opacity: 0, duration: 6}, 72)
          .to(
            sheet,
            {
              "--ct": 0,
              "--cb": 0,
              "--cx": 0,
              "--cr": 0,
              duration: 18,
              ease: "power2.inOut"
            },
            76
          )
          .to(q(".curtain-fill.paper"), {opacity: 1, duration: 13}, 78)
          .to({}, {duration: 6}, 94);
      }
    );

    renderCounts();
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Entrance, once the preloader lifts.
  useEffect(() => {
    if (!ready || reduceMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap
        .timeline({defaults: {ease: "power4.out"}})
        .from(".hero-portrait img", {opacity: 0, y: 70, duration: 1.5}, 0)
        .from(".hero-glow", {opacity: 0, scale: 0.7, duration: 1.8}, 0)
        .from(".hero-cards-tilt", {opacity: 0, duration: 1.8}, 0.15)
        .from(
          ".hero-title .line > span",
          {yPercent: 112, duration: 1.2, stagger: 0.1},
          0.25
        )
        .from(
          ".hero-kicker, .hero-cta",
          {opacity: 0, y: 16, duration: 0.9, stagger: 0.12},
          0.5
        )
        .from(
          ".hero-side > *",
          {opacity: 0, y: 16, duration: 0.9, stagger: 0.12},
          0.7
        )
        .from(".hero-scroll", {opacity: 0, duration: 1}, 1.1);
    }, root);
    return () => ctx.revert();
  }, [ready]);

  // The portrait and the cards drift a little against the pointer.
  useEffect(() => {
    if (
      reduceMotion ||
      !window.matchMedia("(hover: hover) and (min-width: 900px)").matches
    )
      return undefined;
    const el = root.current;
    const px = gsap.quickTo(el.querySelector(".hero-portrait"), "x", {
      duration: 1.1,
      ease: "power3.out"
    });
    const py = gsap.quickTo(el.querySelector(".hero-portrait"), "y", {
      duration: 1.1,
      ease: "power3.out"
    });
    const cx = gsap.quickTo(el.querySelector(".hero-cards"), "x", {
      duration: 1.4,
      ease: "power3.out"
    });
    const cy = gsap.quickTo(el.querySelector(".hero-cards"), "y", {
      duration: 1.4,
      ease: "power3.out"
    });
    const move = e => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      px(nx * 18);
      py(ny * 10);
      cx(nx * -42);
      cy(ny * -16);
    };
    window.addEventListener("pointermove", move, {passive: true});
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const toWork = e => {
    e.preventDefault();
    scrollTo(anchorTop("open-source"), {duration: 2.4});
  };

  return (
    <>
      <span id="top" className="anchor" />
      <section className="intro scene" ref={root} data-section="top">
        <div className="stage">
          <div className="hero grain" data-nav="dark">
            <div className="hero-inner">
              <div className="hero-glow" />
              <HeroCards />
              <div className="hero-portrait">
                <img
                  src={portrait}
                  alt="Shivam Sharma"
                  width="1081"
                  height="1800"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>

              <div className="hero-copy">
                <div className="kicker plain hero-kicker">{hero.kicker}</div>
                <h1 className="display hero-title">
                  {person.role.map(line => (
                    <span className="line" key={line}>
                      <span>{line}</span>
                    </span>
                  ))}
                </h1>
                <a
                  className="pill hero-cta"
                  href="#open-source"
                  onClick={toWork}
                >
                  <span className="dot">
                    <Arrow />
                  </span>
                  {hero.cta}
                </a>
              </div>

              <div className="hero-side">
                <p>{fill(hero.blurb, oss)}</p>
                <div className="script hero-sign">{person.first}</div>
              </div>

              <div className="hero-scroll kicker plain">
                <i />
                Scroll
              </div>
            </div>
            <div className="hero-shade" />
          </div>

          <div className="stats" data-nav="dark">
            <svg
              className="stats-lines"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {stats.map(s => {
                const d = LEADERS[s.id];
                const end = d.split("L").pop().trim().split(" ");
                return (
                  <g key={s.id}>
                    <path d={d} pathLength="1" />
                    <circle cx={end[0]} cy={end[1]} r="0.35" />
                  </g>
                );
              })}
            </svg>
            {stats.map(s => (
              <div className={`stat stat-${s.id}`} key={s.id}>
                <div
                  className="stat-num display"
                  ref={n => (nums.current[s.id] = n)}
                >
                  {format(s, target(s))}
                </div>
                <div className="stat-cap">
                  {s.caption.map(line => (
                    <span key={line}>{line}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="curtain" data-nav="dark">
            <div className="curtain-fill blue" />
            <div className="curtain-fill arch" />
            <div className="curtain-fill paper" />
            <div className="curtain-copy">
              <div className="kicker">{curtain.kicker}</div>
              <h2 className="display">
                {curtain.headline.map((line, i) => (
                  <span className="line" key={line}>
                    <span>
                      {i === curtain.headline.length - 1 ? (
                        <em>{line}</em>
                      ) : (
                        line
                      )}
                    </span>
                  </span>
                ))}
              </h2>
              <p className="curtain-note">{fill(curtain.note, oss)}</p>
              <div className="script curtain-sign">{person.first}</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
