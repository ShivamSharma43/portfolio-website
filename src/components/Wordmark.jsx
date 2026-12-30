import {person} from "../data.js";

/** The name as the previous portfolio wrote it: <Shivam Sharma/>. */
export default function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wordmark-b" aria-hidden="true">
        &lt;
      </span>
      <span className="wordmark-name">{person.name}</span>
      <span className="wordmark-b" aria-hidden="true">
        /&gt;
      </span>
    </span>
  );
}
