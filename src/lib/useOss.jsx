import {createContext, useContext, useEffect, useState} from "react";
import snapshot from "../data/oss-snapshot.json";
import {fetchLive} from "./oss.js";

const OssContext = createContext(snapshot);

/** Starts from the bundled snapshot and swaps in today's numbers once they load. */
export function OssProvider({children}) {
  const [data, setData] = useState(snapshot);

  useEffect(() => {
    const ctrl = new AbortController();
    fetchLive(ctrl.signal)
      .then(live => {
        // Never go backwards if the live file is somehow older than the build.
        if (live.merged >= snapshot.merged) setData(live);
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  return <OssContext.Provider value={data}>{children}</OssContext.Provider>;
}

export const useOss = () => useContext(OssContext);

/** Fills {merged}, {open} and {repos} placeholders in copy. */
export function fill(text, oss) {
  return text
    .replace("{merged}", oss.merged.toLocaleString("en-US"))
    .replace("{open}", oss.open.toLocaleString("en-US"))
    .replace("{repos}", oss.repos.toLocaleString("en-US"));
}
