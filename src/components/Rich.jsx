import {segments} from "../lib/motion.js";

/** Renders copy where *asterisks* mark the italic accent. */
export default function Rich({text}) {
  return segments(text).map((s, i) =>
    s.em ? <em key={i}>{s.text}</em> : <span key={i}>{s.text}</span>
  );
}

/** The same, split into words so each can be revealed on its own. */
export function Words({text}) {
  const out = [];
  segments(text).forEach((s, i) => {
    s.text
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word, j) => {
        out.push(
          <span className="w" key={`${i}-${j}`}>
            {s.em ? <em>{word}</em> : word}
          </span>,
          " "
        );
      });
  });
  return out;
}
