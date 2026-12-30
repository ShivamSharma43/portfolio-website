import {logos} from "../lib/logos.js";
import {icons} from "../lib/icons.js";
import Glyph from "./Glyphs.jsx";

/**
 * The picture for one skill: its full-colour logo where there is one, a
 * single-colour brand mark otherwise, and a drawn glyph for ideas that have no
 * logo at all (SQL, system design and so on).
 */
export default function Mark({el}) {
  const logo = el.logo && logos[el.logo];
  if (logo) {
    return (
      <svg
        viewBox={`0 0 ${logo.w} ${logo.h}`}
        aria-hidden="true"
        dangerouslySetInnerHTML={{__html: logo.body}}
      />
    );
  }
  const icon = el.icon && icons[el.icon];
  if (icon) {
    return (
      <svg viewBox="0 0 24 24" fill={icon.hex} aria-hidden="true">
        <path d={icon.path} />
      </svg>
    );
  }
  return el.glyph ? <Glyph name={el.glyph} /> : null;
}

export const markKind = el =>
  el.logo && logos[el.logo]
    ? "logo"
    : el.icon && icons[el.icon]
      ? "logo"
      : "glyph";
