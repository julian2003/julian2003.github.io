// Publishes the site: builds it, then force-pushes out/ to the gh-pages branch,
// which GitHub Pages serves at https://julian2003.github.io/.
// Run it from your own terminal (`npm run deploy`) so git can use your GitHub sign-in.
import { execSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const repo = "https://github.com/julian2003/julian2003.github.io.git";
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: "inherit", env: { ...process.env, NEXT_PUBLIC_SITE_URL: "https://julian2003.github.io" } });

run("npm run build");
writeFileSync("out/.nojekyll", ""); // serve the _next folder as-is
run("git init -q -b gh-pages", "out");
run("git config core.longpaths true", "out");
run("git config core.autocrlf false", "out");
run("git add -A", "out");
run(`git commit -q --allow-empty -m "Deploy ${new Date().toISOString()}"`, "out");
run(`git push -f ${repo} gh-pages`, "out");
console.log("Deployed. Live in about a minute at https://julian2003.github.io/");
