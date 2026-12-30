import {useOss} from "../lib/useOss.jsx";
import {Merge} from "./Icons.jsx";
import kufri from "../assets/img/wall-kufri.webp";
import langza from "../assets/img/wall-langza.webp";
import pooh from "../assets/img/wall-pooh.webp";
import rail from "../assets/img/wall-rail.webp";
import ridge from "../assets/img/wall-ridge.webp";
import sky from "../assets/img/wall-sky.webp";

const PrCard = ({pr}) =>
  pr ? (
    <div className="hc hc-pr">
      <div className="hc-pr-top">
        <span className="hc-merged">
          <Merge /> Merged
        </span>
        <em>{pr.repo}</em>
      </div>
      <div className="hc-pr-title">{pr.title}</div>
      <div className="hc-pr-foot">
        <span>#{pr.number}</span>
        <span className="add">+{pr.additions}</span>
        <span className="del">−{pr.deletions}</span>
      </div>
    </div>
  ) : null;

const PhotoCard = ({src, wide}) => (
  <div className={`hc hc-photo ${wide ? "is-wide" : ""}`}>
    <img src={src} alt="" loading="eager" decoding="async" />
  </div>
);

const TermCard = () => (
  <div className="hc hc-term">
    <div className="hc-term-bar">
      <i />
      <i />
      <i />
      <span>policy check</span>
    </div>
    <div className="hc-term-body">
      <div>
        <b>$</b> write C:\Users\dev\.ssh\config
      </div>
      <div className="bad">✕ blocked · protect-credentials</div>
      <div>
        <b>$</b> read src\server.ts
      </div>
      <div className="ok">✓ allowed</div>
      <div>
        <b>$</b> write \\share\keys.env
      </div>
      <div className="bad">✕ blocked · network share</div>
    </div>
  </div>
);

const StatCard = ({merged, repos}) => (
  <div className="hc hc-stat">
    <div className="hc-stat-num">{merged.toLocaleString("en-US")}</div>
    <div className="hc-stat-cap">
      pull requests merged
      <br />
      across {repos} repositories
    </div>
  </div>
);

const ChartCard = ({weekly}) => {
  const max = Math.max(...weekly.map(w => w.n), 1);
  return (
    <div className="hc hc-chart">
      <div className="hc-chart-cap">Merges per week</div>
      <div className="hc-chart-bars">
        {weekly.slice(-14).map(w => (
          <i
            key={w.week}
            style={{height: `${Math.max(6, (w.n / max) * 100)}%`}}
          />
        ))}
      </div>
    </div>
  );
};

const AskCard = () => (
  <div className="hc hc-ask">
    <div className="hc-ask-q">Which region grew fastest last quarter?</div>
    <div className="hc-ask-a">
      <b>West</b>, up 18% quarter on quarter.
    </div>
    <div className="hc-ask-src">sales_data.csv · groupby(region)</div>
  </div>
);

/** The drifting wall of cards behind the portrait. Purely decorative. */
export default function HeroCards() {
  const oss = useOss();
  const prs = oss.latest;

  const set = k => [
    <PhotoCard key={`${k}ph0`} src={kufri} />,
    <PrCard key={`${k}p0`} pr={prs[0]} />,
    <PhotoCard key={`${k}ph1`} src={rail} />,
    <TermCard key={`${k}t`} />,
    <PhotoCard key={`${k}ph2`} src={sky} wide />,
    <StatCard key={`${k}s`} merged={oss.merged} repos={oss.repos} />,
    <PhotoCard key={`${k}ph3`} src={langza} />,
    <PrCard key={`${k}p1`} pr={prs[2]} />,
    <PhotoCard key={`${k}ph4`} src={pooh} />,
    <ChartCard key={`${k}c`} weekly={oss.weekly} />,
    <PhotoCard key={`${k}ph5`} src={ridge} />,
    <AskCard key={`${k}a`} />
  ];

  return (
    <div className="hero-cards" aria-hidden="true">
      <div className="hero-cards-tilt">
        <div className="hero-cards-track">
          {set("a")}
          {set("b")}
        </div>
      </div>
    </div>
  );
}
