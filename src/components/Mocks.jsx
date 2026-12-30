import {Lock, Play} from "./Icons.jsx";

// Small illustrative interfaces for the Work section. They show the idea behind
// each piece of work; none of them is a screenshot of a real product.

const policyRows = [
  {t: "10:42:07", op: "Read", path: "src\\server.ts", v: "allow"},
  {t: "10:42:09", op: "Bash", path: "npm test", v: "allow"},
  {
    t: "10:42:15",
    op: "Write",
    path: "C:\\Users\\dev\\.ssh\\config",
    v: "block",
    why: "rule: protect-credentials"
  },
  {
    t: "10:42:21",
    op: "Bash",
    path: "type \\\\fileserver\\share\\keys.env",
    v: "block",
    why: "network share outside the workspace"
  },
  {
    t: "10:42:30",
    op: "Write",
    path: "D:\\link\\drivers\\etc\\hosts",
    v: "block",
    why: "junction resolves to C:\\Windows\\System32"
  }
];

function Bar({title, meta}) {
  return (
    <div className="mock-bar">
      <span className="mock-live" />
      {title}
      <b>{meta}</b>
    </div>
  );
}

function PolicyMock() {
  return (
    <div className="mock mock-policy">
      <Bar title="Agent activity" meta="coding agent · live" />
      <ol className="policy-rows">
        {policyRows.map((r, i) => (
          <li key={r.t} className={r.v} style={{"--i": i}}>
            <time>{r.t}</time>
            <span className="op">{r.op}</span>
            <code>{r.path}</code>
            <em>{r.v === "block" ? "Blocked" : "Allowed"}</em>
            {r.why && <small>{r.why}</small>}
          </li>
        ))}
      </ol>
      <div className="policy-rule">
        <div>
          <b>New rule</b>
          Block writes to <code>*.pem</code>
        </div>
        <span>Needs administrator approval</span>
      </div>
    </div>
  );
}

const DRIFT = new Set([23, 58, 61, 97, 131, 149]);
const MISSING = new Set([44, 112]);

function ParityMock() {
  const cells = Array.from({length: 170}, (_, i) => {
    const kind = MISSING.has(i)
      ? "x"
      : DRIFT.has(i)
        ? "d"
        : `m m${(i * 7 + (i >> 2)) % 4}`;
    return (
      <i
        key={i}
        className={kind}
        style={{"--i": (i % 17) + Math.floor(i / 17)}}
      />
    );
  });
  return (
    <div className="mock mock-parity">
      <Bar title="Daily parity report" meta="CloudWatch ⇄ CtrlB" />
      <div className="parity-grid">{cells}</div>
      <div className="parity-legend">
        <span className="m">match</span>
        <span className="d">drift</span>
        <span className="x">missing</span>
        <b>170 signals compared</b>
      </div>
      <div className="parity-foot">
        <div>
          <strong>240+</strong>
          alarms translated to PromQL rules
        </div>
        <div>
          <strong>~60%</strong>
          of the CloudWatch bill being retired
        </div>
      </div>
    </div>
  );
}

const connectors = [
  "Attio",
  "BigQuery",
  "LinkedIn Ads",
  "Amplitude",
  "Gong",
  "Fireflies",
  "Fathom"
];

function DealRoomMock() {
  return (
    <div className="mock mock-deal">
      <Bar title="Deal Room" meta="buyer view" />
      <div className="deal-body">
        <div className="deal-otp">
          <small>Enter the code we emailed you</small>
          <div className="otp">
            {[4, 8, 2, 9, 1, 6].map((d, i) => (
              <i key={i} style={{"--i": i}}>
                {d}
              </i>
            ))}
          </div>
        </div>
        <ul className="deal-files">
          <li>
            <Lock />
            <span>Proposal.pdf</span>
            <em>secure link</em>
          </li>
          <li>
            <Play />
            <span>Product walkthrough.mp4</span>
            <span className="deal-bar">
              <i />
            </span>
          </li>
        </ul>
        <div className="deal-slack">
          <div className="deal-bubble">
            <b>Seller, in Slack</b>
            Sent the revised pricing. Happy to walk through it.
          </div>
          <div className="deal-arrow">↳ delivered to the buyer's Deal Room</div>
        </div>
      </div>
      <div className="deal-chips">
        {connectors.map(c => (
          <span key={c}>{c}</span>
        ))}
      </div>
    </div>
  );
}

const nodes = [
  "classify_intent",
  "resolve_schema",
  "run_pandas_ops",
  "retrieve_embeddings",
  "synthesize_answer",
  "decide_chart"
];

const regions = [
  ["West", 18],
  ["South", 11],
  ["East", 7],
  ["North", 4]
];

function QueryMock() {
  return (
    <div className="mock mock-query">
      <Bar title="IntelliQuery" meta="sales_data.csv" />
      <div className="query-q">Which region grew fastest last quarter?</div>
      <ol className="query-nodes">
        {nodes.map((n, i) => (
          <li key={n} style={{"--i": i}}>
            {n}
          </li>
        ))}
      </ol>
      <div className="query-a">
        <p>
          <em>West</em> grew fastest, up 18% quarter on quarter.
        </p>
        <div className="query-bars">
          {regions.map(([label, v], i) => (
            <div key={label} style={{"--v": v / 18, "--i": i}}>
              <i />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="query-src">
        Source: sales_data.csv · groupby(region) · pct_change
      </div>
    </div>
  );
}

const MOCKS = {
  policy: PolicyMock,
  parity: ParityMock,
  dealroom: DealRoomMock,
  query: QueryMock
};

export default function Mock({kind}) {
  const Component = MOCKS[kind];
  return (
    <figure className="work-figure">
      <Component />
      <figcaption>
        Illustration of the idea, not a product screenshot
      </figcaption>
    </figure>
  );
}
