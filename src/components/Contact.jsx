import {useEffect, useLayoutEffect, useRef, useState} from "react";
import {gsap, reduceMotion, revealOnEnter, scrollTo} from "../lib/motion.js";
import {contact, person} from "../data.js";
import Rich from "./Rich.jsx";
import {Arrow, ArrowUpRight, Check, Copy} from "./Icons.jsx";
import "../styles/contact.css";

const links = [
  {label: "GitHub", url: person.links.github},
  {label: "LinkedIn", url: person.links.linkedin},
  {label: "LeetCode", url: person.links.leetcode},
  {label: "Codeforces", url: person.links.codeforces},
  {label: "Résumé", url: person.resume}
];

function useLocalTime(timeZone) {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone,
      hour12: false
    }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 20000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return time;
}

export default function Contact() {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);
  const time = useLocalTime(person.timezone);

  useLayoutEffect(() => {
    if (reduceMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.from(".contact h2 .line > span", {
        yPercent: 112,
        duration: 1.3,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: {trigger: ".contact h2", start: "top 86%", once: true}
      });
      revealOnEnter(root.current);
    }, root);
    return () => ctx.revert();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  return (
    <>
      <span id="contact" className="anchor" />
      <section
        className="contact grain"
        ref={root}
        data-nav="dark"
        data-section="contact"
      >
        <div className="contact-aurora" />
        <div className="contact-in">
          <div className="kicker" data-rv>
            Contact
          </div>
          <h2 className="display">
            {contact.heading.map(line => (
              <span className="line" key={line}>
                <span>
                  <Rich text={line} />
                </span>
              </span>
            ))}
          </h2>
          <p className="contact-sub" data-rv>
            {contact.sub}
          </p>

          <div className="contact-mail" data-rv>
            <a className="pill" href={`mailto:${person.email}`}>
              <span className="dot">
                <Arrow />
              </span>
              {person.email}
            </a>
            <button className="contact-copy" onClick={copy} aria-live="polite">
              {copied ? <Check /> : <Copy />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <ul className="contact-links" data-rv>
            {links.map(l => (
              <li key={l.label}>
                <a
                  className="link"
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.label} <ArrowUpRight />
                </a>
              </li>
            ))}
          </ul>

          <div className="script contact-sign" data-rv>
            {person.first}
          </div>
        </div>

        <footer className="foot">
          <span>
            © {new Date().getFullYear()} {person.name}
          </span>
          <span>
            {person.location} · {time} IST
          </span>
          <button onClick={() => scrollTo(0, {duration: 2.4})}>
            Back to top ↑
          </button>
        </footer>
      </section>
    </>
  );
}
