import fs from "node:fs";
import path from "node:path";

// Hostinger copies the whole disposable build checkout into each version.
// Production server.js delegates to dist/server.js, which has its own modules.
// Never apply this to a developer checkout, a deployed version or another site.
export function finishHostedBuild(host = process, disk = fs) {
  const root = host.cwd();
  if (host.platform !== "linux" ||
      !/^\/home\/u\d+\/domains\/arena\.maths4u\.sbs\/hbuilds\/source\/repository$/.test(root)) return;
  if (disk.realpathSync(root) !== root) throw new Error("Unexpected Arena build root.");
  const checked = (name, directory) => {
    const target = path.posix.resolve(root, name);
    const stat = disk.lstatSync(target);
    if (disk.realpathSync(target) !== target || !(directory ? stat.isDirectory() : stat.isFile())) {
      throw new Error("Unexpected Arena build path: " + name);
    }
    return target;
  };
  for (const file of ["dist/hostinger-build.json", "dist/server.js", "dist/.next/BUILD_ID",
    "dist/node_modules/next/package.json", "dist/runtime/setup.cjs", "dist/node_modules/prisma/build/index.js"]) {
    checked(file, false);
  }
  const generated = [checked(".next", true), checked("node_modules", true)];
  for (const target of generated) disk.rmSync(target, { recursive: true });
  console.log("Arena builder intermediates removed. The audited dist and source files are ready to publish.");
}
