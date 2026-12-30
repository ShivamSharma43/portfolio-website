// Turns the raw export from github.com/ShivamSharma43/oss-contributions into the
// small shape the page needs. Used both at build time (scripts/snapshot-oss.mjs)
// and in the browser, where the live file replaces the bundled snapshot.

export const OSS_LIVE_URL =
  "https://shivamsharma43.github.io/oss-contributions/data/contributions.json";

const GROUP_OF = {
  microsoft: "microsoft",
  googlecloudplatform: "google",
  elastic: "elastic",
  apache: "apache"
};

export const GROUP_ORDER = [
  "microsoft",
  "google",
  "elastic",
  "apache",
  "others"
];

function weekStart(iso) {
  const d = new Date(iso);
  const day = (d.getUTCDay() + 6) % 7; // Monday = 0
  d.setUTCDate(d.getUTCDate() - day);
  return d.toISOString().slice(0, 10);
}

export function aggregate(raw) {
  const repoMeta = new Map(raw.repos.map(r => [r.name, r]));
  const merged = raw.pullRequests.filter(p => p.state === "merged");
  const open = raw.pullRequests.filter(p => p.state === "open");

  const groups = new Map(
    GROUP_ORDER.map(id => [id, {id, merged: 0, repos: new Map(), latest: []}])
  );
  const weekly = new Map();
  let additions = 0;
  let deletions = 0;

  for (const pr of merged) {
    const owner = pr.repo.split("/")[0];
    const g = groups.get(GROUP_OF[owner.toLowerCase()] || "others");
    g.merged += 1;
    g.repos.set(pr.repo, (g.repos.get(pr.repo) || 0) + 1);
    additions += pr.additions || 0;
    deletions += pr.deletions || 0;
    const wk = weekStart(pr.mergedAt);
    weekly.set(wk, (weekly.get(wk) || 0) + 1);
  }

  const byRecent = [...merged].sort((a, b) =>
    a.mergedAt < b.mergedAt ? 1 : -1
  );
  const slim = pr => ({
    repo: pr.repo,
    number: pr.number,
    title: pr.title,
    url: pr.url,
    mergedAt: pr.mergedAt,
    additions: pr.additions,
    deletions: pr.deletions
  });
  for (const pr of byRecent) {
    const g = groups.get(
      GROUP_OF[pr.repo.split("/")[0].toLowerCase()] || "others"
    );
    if (g.latest.length < 3) g.latest.push(slim(pr));
  }

  return {
    updatedAt: raw.updatedAt,
    merged: merged.length,
    open: open.length,
    repos: new Set(merged.map(p => p.repo)).size,
    additions,
    deletions,
    weekly: [...weekly.entries()].sort().map(([week, n]) => ({week, n})),
    latest: byRecent.slice(0, 8).map(slim),
    groups: GROUP_ORDER.map(id => {
      const g = groups.get(id);
      return {
        id,
        merged: g.merged,
        latest: g.latest,
        repos: [...g.repos.entries()]
          .sort((a, b) => b[1] - a[1])
          .map(([name, n]) => {
            const meta = repoMeta.get(name) || {};
            return {
              name,
              short: name.split("/")[1],
              owner: name.split("/")[0],
              merged: n,
              stars: meta.stars ?? null,
              language: meta.language ?? null,
              url: meta.url || `https://github.com/${name}`
            };
          })
      };
    })
  };
}

export async function fetchLive(signal) {
  const res = await fetch(OSS_LIVE_URL, {signal, cache: "no-cache"});
  if (!res.ok) throw new Error(`oss data ${res.status}`);
  return aggregate(await res.json());
}
