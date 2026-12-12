/* Гейт виконавця: lint змінених відносно origin/main файлів + збірка (tsc -b + vite build). */

import { execSync, spawnSync } from "node:child_process";

const git = (args) => execSync(`git ${args}`, { encoding: "utf8" }).trim();

const run = (label, cmd) => {
  console.log(`\n▶ ${label}`);
  const result = spawnSync(cmd, { stdio: "inherit", shell: true });
  if (result.status !== 0) {
    console.error(`\n✖ ${label} — червоний`);
    process.exit(result.status ?? 1);
  }
};

let base = "HEAD";
try {
  base = git("merge-base HEAD origin/main");
} catch {
  console.warn("origin/main недоступний — порівнюю з HEAD");
}

const changed = [
  ...git(`diff --name-only --diff-filter=ACMR ${base}`).split("\n"),
  ...git("ls-files --others --exclude-standard").split("\n"),
].filter((file) => /\.(ts|tsx|js|jsx|mjs)$/.test(file) && !file.startsWith("dist/"));

if (changed.length > 0) {
  run(`lint (${changed.length} змінених файлів)`, `npx eslint ${[...new Set(changed)].join(" ")}`);
} else {
  console.log("\n▶ lint — змінених файлів немає");
}

run("build (tsc -b + vite build)", "npm run build");

console.log("\n✔ гейт зелений");
