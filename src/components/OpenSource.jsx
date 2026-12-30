import {useEffect, useLayoutEffect, useRef, useState} from "react";
import {
  ScrollTrigger,
  clamp,
  smoothstep,
  scrollTo,
  reduceMotion
} from "../lib/motion.js";
import {useCap, anchorTop} from "../lib/hooks.js";
import {useOss} from "../lib/useOss.jsx";
import {ossGroups, person} from "../data.js";
import {ArrowUpRight, Merge} from "./Icons.jsx";
import "../styles/opensource.css";

const avatars = import.meta.glob("../assets/orgs/*.webp", {
  eager: true,
  import: "default"
});
const avatar = owner => avatars[`../assets/orgs/${owner.toLowerCase()}.webp`];

// Scroll budget, as fractions of the scene: title, then the cards, then a short rest.
const INTRO = 0.14;
const SPAN = 0.8;

function OrgCard({group, meta, index, onPick}) {
  const max = Math.max(...group.repos.map(r => r.merged), 1);
  const owners = [...new Set(group.repos.map(r => r.owner))].slice(0, 5);
  const roomForPrs =
    group.repos.length <= 2 ? 3 : group.repos.length <= 4 ? 2 : 1;

  return (
    <article className={`cf-card t-${meta.theme}`} onClick={onPick}>
      <header className="cf-chrome">
        <i />
        <i />
        <i />
        <span>{meta.host}</span>
        <b>{String(index + 1).padStart(2, "0")}</b>
      </header>

      <div className="cf-body">
        <div className="cf-left">
          <div className="cf-avatars">
            {owners.map(o => (
              <img
                key={o}
                src={avatar(o)}
                alt=""
                width="64"
                height="64"
                loading="lazy"
              />
            ))}
          </div>
          <h3 className="display">{meta.name}</h3>
          <p className="cf-projects">{meta.projects}</p>
          <div className="cf-count">
            <span className="display">{group.merged}</span>
            <small>
              pull requests
              <br />
              merged
            </small>
          </div>
        </div>

        <div className="cf-right">
          <div className="cf-label">By repository</div>
          <ul className="cf-bars">
            {group.repos.slice(0, 6).map(r => (
              <li key={r.name}>
                <span>{r.short}</span>
                <i style={{"--w": r.merged / max}} />
                <b>{r.merged}</b>
              </li>
            ))}
          </ul>
          <div className="cf-label">Latest merged</div>
          <ul className="cf-prs">
            {group.latest.slice(0, roomForPrs).map(pr => (
              <li key={pr.url}>
                <Merge />
                <span>{pr.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default function OpenSource() {
  const root = useRef(null);
  const oss = useOss();
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const progress = useRef(0);
  const groups = oss.groups.filter(g => g.merged > 0 && ossGroups[g.id]);
  const n = groups.length;
  useCap(root);

  const layout = () => {
    const el = root.current;
    if (!el) return;
    const p = progress.current;
    const cards = el.querySelectorAll(".cf-card");
    if (!cards.length) return;
    const intro = smoothstep(0, INTRO, p);
    const t = clamp((p - INTRO) / SPAN) * (n - 1);
    const base = Math.floor(t);
    // Each card rests in the middle for a stretch before the next one swings in.
    const pos = Math.min(n - 1, base + smoothstep(0.2, 0.8, t - base));
    const w = cards[0].offsetWidth;
    const narrow = window.innerWidth < 900;
    const gap = w * (narrow ? 0.86 : 0.62);
    const lift = (1 - intro) * window.innerHeight * 0.5;

    cards.forEach((card, i) => {
      const d = i - pos;
      const a = Math.abs(d);
      const x = d * gap * (0.3 + 0.7 * intro);
      const rot = -clamp(d, -1, 1) * (narrow ? 34 : 46);
      const z =
        -Math.min(a, 1) * (narrow ? 160 : 260) - Math.max(0, a - 1) * 150;
      card.style.transform = `translate3d(${x.toFixed(1)}px, ${lift.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rot.toFixed(2)}deg)`;
      card.style.zIndex = String(60 - Math.round(a * 10));
      card.style.opacity = (clamp(1.75 - a * 0.5) * clamp(intro * 1.5)).toFixed(
        3
      );
      card.style.setProperty("--dim", clamp(a * 0.34, 0, 0.62).toFixed(3));
      card.style.pointerEvents = a < 2.2 ? "auto" : "none";
    });

    el.style.setProperty("--intro", intro.toFixed(4));
    const idx = clamp(Math.round(pos), 0, n - 1);
    if (idx !== activeRef.current) {
      activeRef.current = idx;
      setActive(idx);
    }
  };

  useLayoutEffect(() => {
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: "top top",
      end: "bottom bottom",
      scrub: reduceMotion ? true : 0.5,
      onUpdate: self => {
        progress.current = self.progress;
        layout();
      },
      onRefresh: self => {
        progress.current = self.progress;
        layout();
      }
    });
    window.addEventListener("resize", layout);
    layout();
    return () => {
      st.kill();
      window.removeEventListener("resize", layout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  // Card contents can change when live data lands; keep transforms in place.
  useEffect(layout);

  const goTo = i => {
    const el = root.current;
    const travel = el.offsetHeight - window.innerHeight;
    scrollTo(
      anchorTop("open-source") +
        travel * (INTRO + (SPAN * i) / Math.max(1, n - 1)) +
        2,
      {duration: 1.2}
    );
  };

  const group = groups[active] || groups[0];
  const meta = ossGroups[group.id];

  return (
    <>
      <span id="open-source" className="anchor" />
      <section
        className="oss scene"
        ref={root}
        data-nav="dark"
        data-section="open-source"
        style={{"--n": n}}
      >
        <div className="cap" />
        <div className="stage">
          <div className="oss-floor" />

          <h2 className="oss-title display">
            Things I've fixed <em>upstream.</em>
          </h2>

          <header className="oss-top">
            <div className="kicker">Open source</div>
            <div className="oss-tally">
              <b>{oss.merged.toLocaleString("en-US")}</b> merged ·{" "}
              <b>{oss.open}</b> in review · <b>{oss.repos}</b> repositories
            </div>
            <div className="oss-counter">
              <span key={active}>{String(active + 1).padStart(2, "0")}</span>
              <i>/ {String(n).padStart(2, "0")}</i>
            </div>
          </header>

          <div className="cf">
            {groups.map((g, i) => (
              <OrgCard
                key={g.id}
                group={g}
                meta={ossGroups[g.id]}
                index={i}
                onPick={() => goTo(i)}
              />
            ))}
          </div>

          <footer className="oss-caption" key={group.id}>
            <div className="oss-caption-name">
              <div className="kicker plain">{meta.projects}</div>
              <h3 className="display">{meta.name}</h3>
            </div>
            <p>{meta.blurb}</p>
            <div className="oss-caption-links">
              <a
                className="link"
                href={meta.url}
                target="_blank"
                rel="noreferrer"
              >
                See all {group.merged} on GitHub <ArrowUpRight />
              </a>
              <a
                className="link soft"
                href={person.links.tracker}
                target="_blank"
                rel="noreferrer"
              >
                Every merged PR, refreshed daily <ArrowUpRight />
              </a>
            </div>
          </footer>

          <div className="oss-dots" role="tablist" aria-label="Organisations">
            {groups.map((g, i) => (
              <button
                key={g.id}
                role="tab"
                aria-selected={i === active}
                aria-label={ossGroups[g.id].name}
                className={i === active ? "is-on" : ""}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
