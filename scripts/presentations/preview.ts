import { execFile } from "node:child_process";
import { realpath } from "node:fs/promises";
import { startPreview } from "./server";

async function launch() {
  const root = await realpath(process.env.ARENA_PRESENTATION_ROOT || "E:/my folder/arena presentations");
  const { url, stop } = await startPreview(root, true);
  const timer = setTimeout(stop, 2 * 60 * 60 * 1000);
  timer.unref();
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
  console.log("Arena · Two-hour private preview. Press Ctrl+C to stop.");
  const printLink = () => console.log("One-time link for this computer\n" + url);
  if (process.platform !== "win32" || process.argv.includes("--print-url")) return printLink();
  execFile("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", "Start-Process -FilePath $env:ARENA_PILOT_LINK"],
    { windowsHide: true, env: { ...process.env, ARENA_PILOT_LINK: url } }, err => { if (err) printLink(); });
}

launch().catch(() => {
  console.error("Unable to start the preview. Check the folder in ARENA_PRESENTATION_ROOT.");
  process.exitCode = 1;
});
