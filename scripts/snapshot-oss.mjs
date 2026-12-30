// Refreshes src/data/oss-snapshot.json, the fallback the page renders with
// before (or instead of) the live open-source data.
//   npm run snapshot
import {writeFile, mkdir} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {dirname, resolve} from "node:path";
import {aggregate, OSS_LIVE_URL} from "../src/lib/oss.js";

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, "../src/data/oss-snapshot.json");

const res = await fetch(OSS_LIVE_URL);
if (!res.ok) throw new Error(`Could not fetch ${OSS_LIVE_URL}: ${res.status}`);
const data = aggregate(await res.json());

await mkdir(dirname(out), {recursive: true});
await writeFile(out, JSON.stringify(data, null, 2) + "\n");
console.log(
  `snapshot: ${data.merged} merged, ${data.open} open, ${data.repos} repos (${data.updatedAt})`
);
