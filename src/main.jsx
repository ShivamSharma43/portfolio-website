import {createRoot} from "react-dom/client";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource/mrs-saint-delafield";
import "lenis/dist/lenis.css";
import "./styles/global.css";
import "./styles/dark.css";
import App from "./App.jsx";

// Scroll scenes are measured from the top of the page, so always start there.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);

createRoot(document.getElementById("root")).render(<App />);
