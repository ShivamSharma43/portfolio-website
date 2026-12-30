import {useLayoutEffect, useRef} from "react";
import {gsap, reduceMotion, revealOnEnter} from "../lib/motion.js";
import {useStickEnd} from "../lib/hooks.js";
import {about, person} from "../data.js";
import Rich, {Words} from "./Rich.jsx";
import {ArrowDown, ArrowUpRight} from "./Icons.jsx";
import portrait from "../assets/img/portrait-about.webp";
import kufri from "../assets/img/postcard-kufri.webp";
import pooh from "../assets/img/postcard-pooh.webp";
import langza from "../assets/img/postcard-langza.webp";
import "../styles/about.css";

const postcards = [
  {src: kufri, alt: "Shivam in Kufri, Himachal Pradesh", tilt: -7},
  {src: pooh, alt: "Shivam in Pooh, Himachal Pradesh", tilt: 4},
  {src: langza, alt: "Shivam in Langza, Himachal Pradesh", tilt: -3}
];

export default function About() {
  const root = useRef(null);
  useStickEnd(root);

  useLayoutEffect(() => {
    if (reduceMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-statement .w",
        {opacity: 0.13},
        {
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-statement",
            start: "top 84%",
            end: "top 30%",
            scrub: 0.5
          }
        }
      );

      gsap
        .timeline({
          scrollTrigger: {trigger: ".about-arch", start: "top 82%", once: true}
        })
        .from(".about-arch-shape", {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 1.5,
          ease: "power4.out"
        })
        .from(
          ".about-arch-shape img",
          {yPercent: 16, duration: 1.7, ease: "power4.out"},
          0
        )
        .from(".about-arch-cap", {opacity: 0, duration: 0.8}, 0.6);

      gsap.utils.toArray(".postcard").forEach((card, i) => {
        gsap.fromTo(
          card,
          {y: 90 + i * 40},
          {
            y: -30 - i * 24,
            ease: "none",
            scrollTrigger: {
              trigger: ".about-off",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6
            }
          }
        );
      });

      revealOnEnter(root.current);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <span id="about" className="anchor" />
      <section
        className="about stick-end"
        ref={root}
        data-nav="light"
        data-section="about"
      >
        <div className="about-main">
          <figure className="about-arch">
            <div className="about-arch-shape">
              <img
                src={portrait}
                alt="Shivam Sharma"
                width="1524"
                height="1400"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="about-arch-cap kicker plain">
              {person.name} · {person.location}
            </figcaption>
          </figure>

          <div className="about-text">
            <div className="kicker">About me</div>
            <p className="about-statement display">
              <Words text={about.statement} />
            </p>

            <div className="about-cols">
              {about.paragraphs.map(p => (
                <p key={p} data-rv>
                  {p}
                </p>
              ))}
            </div>

            <dl className="about-facts">
              {about.facts.map(f => (
                <div key={f.label} data-rv>
                  <dt>{f.value}</dt>
                  <dd>{f.label}</dd>
                </div>
              ))}
            </dl>

            <div className="about-actions" data-rv>
              <a
                className="pill dark"
                href={person.resume}
                target="_blank"
                rel="noreferrer"
              >
                <span className="dot">
                  <ArrowDown />
                </span>
                Résumé
              </a>
              <a
                className="link"
                href={person.links.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <ArrowUpRight />
              </a>
              <a
                className="link"
                href={person.links.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>

        <div className="about-off">
          <div className="about-off-text">
            <div className="kicker" data-rv>
              {about.postcards.kicker}
            </div>
            <p className="display" data-rv>
              <Rich text={about.postcards.line} />
            </p>
          </div>
          <div className="about-off-cards">
            {postcards.map(p => (
              <div className="postcard" key={p.src}>
                <div className="postcard-in" style={{"--tilt": `${p.tilt}deg`}}>
                  <img
                    src={p.src}
                    alt={p.alt}
                    width="900"
                    height="1125"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
