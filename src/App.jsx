import {useEffect, useState} from "react";
import {initSmoothScroll, ScrollTrigger} from "./lib/motion.js";
import {OssProvider} from "./lib/useOss.jsx";
import Preloader from "./components/Preloader.jsx";
import Nav from "./components/Nav.jsx";
import Intro from "./components/Intro.jsx";
import About from "./components/About.jsx";
import OpenSource from "./components/OpenSource.jsx";
import Work from "./components/Work.jsx";
import Skills from "./components/Skills.jsx";
import Journey from "./components/Journey.jsx";
import Recognition from "./components/Recognition.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stop = initSmoothScroll();

    // Native sticky positioning throws off ScrollTrigger's measurements, so
    // switch it off for the instant a refresh takes.
    const root = document.documentElement;
    const before = () => root.classList.add("measuring");
    const after = () => root.classList.remove("measuring");
    ScrollTrigger.addEventListener("refreshInit", before);
    ScrollTrigger.addEventListener("refresh", after);

    // Re-measure whenever the page changes height after load (late fonts, live data).
    const main = document.querySelector("main");
    let height = main.offsetHeight;
    let timer;
    const ro = new ResizeObserver(() => {
      if (Math.abs(main.offsetHeight - height) < 2) return;
      height = main.offsetHeight;
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 250);
    });
    ro.observe(main);

    return () => {
      ro.disconnect();
      clearTimeout(timer);
      stop();
      ScrollTrigger.removeEventListener("refreshInit", before);
      ScrollTrigger.removeEventListener("refresh", after);
    };
  }, []);

  useEffect(() => {
    if (ready) ScrollTrigger.refresh();
  }, [ready]);

  return (
    <OssProvider>
      <Preloader onDone={() => setReady(true)} />
      <Nav ready={ready} />
      <main>
        <Intro ready={ready} />
        <About />
        <OpenSource />
        <Work />
        <Skills />
        <Journey />
        <Recognition />
        <Contact />
      </main>
    </OssProvider>
  );
}
