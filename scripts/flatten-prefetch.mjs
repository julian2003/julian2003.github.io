// Runs after `next build`. The static export writes prefetch data for dynamic pages in nested folders
// (out/hard-surface/__next.$d$section/__PAGE__.txt), but the browser requests flat names
// (out/hard-surface/__next.$d$section.__PAGE__.txt). Static hosts don't map one to the other,
// so this copies each nested file to its flat name. Without it, links still work but prefetching 404s.
import { cpSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const out = new URL("../out", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
let copied = 0;

function filesIn(dir) {
  return readdirSync(dir).flatMap(name => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? filesIn(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const file of filesIn(p)) {
        const flat = [name, ...relative(p, file).split(sep)].join(".");
        cpSync(file, join(dir, flat));
        copied++;
      }
    } else walk(p);
  }
}

walk(out);
console.log(`flatten-prefetch: copied ${copied} prefetch files to flat names`);
