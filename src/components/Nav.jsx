import {useEffect, useRef, useState} from "react";
import {nav, person} from "../data.js";
import {scrollTo} from "../lib/motion.js";
import {anchorTop} from "../lib/hooks.js";
import {toggleTheme, useTheme} from "../lib/theme.js";
import {ArrowDown, ThemeIcon} from "./Icons.jsx";
import "../styles/nav.css";

export default function Nav({ready}) {
  const [theme, setTheme] = useState("dark");
  const [active, setActive] = useState(null);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const mode = useTheme();
  // In dark mode every section is dark, whatever it says about itself.
  const tone = mode === "dark" ? "dark" : theme;

  useEffect(() => {
    let raf = 0;

    // Read what is actually painted under the bar, so sticky sections, rising
    // caps and the clipped curtain all report the right theme without bookkeeping.
    const check = () => {
      raf = 0;
      const under = document.elementsFromPoint(window.innerWidth / 2, 34);
      for (const el of under) {
        if (el.closest(".nav")) continue;
        const host = el.closest("[data-nav]");
        if (host) {
          setTheme(host.dataset.nav);
          break;
        }
      }
      const mid = document.elementsFromPoint(
        window.innerWidth / 2,
        window.innerHeight * 0.45
      );
      for (const el of mid) {
        const host = el.closest("[data-section]");
        if (host) {
          setActive(host.dataset.section);
          break;
        }
      }
      const y = window.scrollY;
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > lastY.current && y > window.innerHeight * 0.6);
        lastY.current = y;
      }
    };

    const request = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    window.addEventListener("scroll", request, {passive: true});
    window.addEventListener("resize", request);
    const poll = setInterval(request, 500); // scrubbed scenes settle a beat after scrolling stops
    check();
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      clearInterval(poll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = id => e => {
    e.preventDefault();
    // Unlock scrolling before measuring, so the target is read from the final layout.
    document.documentElement.style.overflow = "";
    setOpen(false);
    scrollTo(id === "top" ? 0 : anchorTop(id), {duration: 1.6});
  };

  return (
    <header
      className={`nav ${tone === "light" ? "on-light" : "on-dark"} ${hidden && !open ? "is-hidden" : ""} ${ready ? "is-ready" : ""} ${open ? "is-open" : ""}`}
    >
      <a
        className="nav-logo"
        href="#top"
        onClick={go("top")}
        aria-label="Back to top"
      >
        {person.first}
      </a>

      <nav className="nav-links" aria-label="Sections">
        {nav.map(item => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={go(item.id)}
            className={active === item.id ? "is-active" : ""}
            aria-current={active === item.id ? "true" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <button
        type="button"
        className="nav-theme"
        aria-label={
          mode === "dark" ? "Switch to light mode" : "Switch to dark mode"
        }
        aria-pressed={mode === "dark"}
        title={mode === "dark" ? "Light mode" : "Dark mode"}
        onClick={e => {
          const b = e.currentTarget.getBoundingClientRect();
          toggleTheme({x: b.left + b.width / 2, y: b.top + b.height / 2});
        }}
      >
        <ThemeIcon />
      </button>

      <a
        className="nav-resume"
        href={person.resume}
        target="_blank"
        rel="noreferrer"
      >
        Résumé <ArrowDown />
      </a>

      <button
        className="nav-burger"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(v => !v)}
      >
        <span />
        <span />
      </button>

      <div className="nav-sheet" hidden={!open}>
        {nav.map((item, i) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={go(item.id)}
            style={{"--i": i}}
          >
            <small>0{i + 1}</small>
            {item.label}
          </a>
        ))}
        <a
          href={person.resume}
          target="_blank"
          rel="noreferrer"
          style={{"--i": nav.length}}
        >
          <small>↓</small>
          Résumé
        </a>
      </div>
    </header>
  );
}
