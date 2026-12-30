import { spawnSync } from "node:child_process";
import { finishHostedBuild } from "./finish-hosted-build.mjs";
if (Number(process.versions.node.split('.')[0]) !== 22) {
  console.error('Build requires Node.js 22. Select Node.js 22 before running npm run build.');
  process.exit(1);
}
const environment = { ...process.env, MATHS4U_BUILD: "1", NODE_ENV: "production" };
// The build does not need runtime credentials or initial-administrator input.
for (const key of Object.keys(environment)) {
  if (/^(NEW_ADMIN_|MATHS4U_DATABASE_|MATHS4U_BOOTSTRAP_|DATABASE_URL$|DB_)/.test(key)) delete environment[key];
}
for (const command of [
  ["scripts/prepare-pdf-viewer.mjs"],
  ["scripts/prepare-mathlive.mjs"],
  ["node_modules/prisma/build/index.js", "generate"],
  // Turbopack's CSS worker exits before connecting on Hostinger; use the supported Webpack build.
  ["node_modules/next/dist/bin/next", "build", "--webpack"],
  ["scripts/prepare-standalone.mjs"],
  ["scripts/package-hostinger.mjs"],
]) {
  // Give only the Next build and its workers the heap used to verify the full catalogue.
  const env = command[0] === "node_modules/next/dist/bin/next"
    ? { ...environment, NODE_OPTIONS: [environment.NODE_OPTIONS, "--max-old-space-size=11264"].filter(Boolean).join(" ") }
    : environment;
  const result = spawnSync(process.execPath, command, { env, stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status || 1);
}
// The last child has finished the locked install and audited the complete dist.
finishHostedBuild();
