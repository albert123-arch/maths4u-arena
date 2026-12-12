"use client";

import { useRef, useState } from "react";
import type { contentPackageStatus, planContentPackage } from "@/lib/content-packages";
import { Button } from "./controls";
import { api } from "./ui";
import release from "./content-revisions-night-pin.json";

type Registry = Awaited<ReturnType<typeof contentPackageStatus>>;
type Report = Awaited<ReturnType<typeof planContentPackage>>;
type Edition = (typeof release)[number]["editions"][number];
type Pin = Pick<Edition, "version" | "fingerprint">;
const path = "admin/content-packages";

function editionQueue(registry: Registry) {
  const rows = new Map(registry.map(row => [row.key, row]));
  return release.map(item => {
    const chain = [item.previous, ...item.editions];
    const latest = chain.at(-1)!;
    const row = rows.get(item.key);
    if (row?.state !== "PUBLISHED" || !row.installedReceiptMatches ||
        row.version !== latest.version || row.fingerprint !== latest.fingerprint) {
      throw new Error(`${item.key} has an unexpected release or publication state.`);
    }
    const index = chain.findIndex(edition => edition.version === row.installedVersion && edition.fingerprint === row.installedFingerprint);
    if (index < 0) throw new Error(`${item.key} has an unexpected installed edition.`);
    return { key: item.key, title: row.title, steps: item.editions.slice(index).map((edition, offset) =>
      ({ edition, previous: chain[index + offset] })) };
  });
}

function verifyReport(report: Report, key: string, edition: Edition, installed: Pin, state: "DRY_RUN" | "ALREADY_APPLIED") {
  const replay = state === "ALREADY_APPLIED";
  if (report.key !== key || report.version !== edition.version || report.fingerprint !== edition.fingerprint ||
      report.state !== state || report.installed?.state !== "PUBLISHED" ||
      report.installed.version !== installed.version || report.installed.fingerprint !== installed.fingerprint ||
      report.create !== (replay ? 0 : edition.create) || report.update !== (replay ? 0 : edition.update) ||
      report.skip !== (replay ? edition.create + edition.update + edition.skip : edition.skip) ||
      report.retire !== (replay ? 0 : edition.retire) || report.retiredProgress !== 0) {
    throw new Error(`${key} ${edition.version} did not match the expected ${state} result.`);
  }
}

function endpoint(key: string, action: "dry-run" | "apply", edition: Edition) {
  return `${path}/${key}/${action}?version=${encodeURIComponent(edition.version)}`;
}

export function ContentRevisionsOneRun({ registry, onBusy, onRefresh, disabled }: {
  registry: Registry; onBusy: (busy: boolean) => void; onRefresh: () => void; disabled: boolean;
}) {
  const running = useRef(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [preflight, setPreflight] = useState(false);
  const completed = release.filter(item => {
    const final = item.editions.at(-1) ?? item.previous;
    return registry.some(row => row.key === item.key && row.state === "PUBLISHED" && row.installedReceiptMatches &&
      row.installedVersion === final.version && row.installedFingerprint === final.fingerprint);
  }).length;

  async function run(apply: boolean) {
    if (disabled || running.current) return;
    running.current = true;
    onBusy(true);
    setError("");
    setPreflight(false);
    setStatus("Checking published chapter receipts…");
    try {
      await navigator.locks.request("arena-curriculum-0862-0606-9231", { ifAvailable: true }, async lock => {
        if (!lock) throw new Error("The curriculum release is open in another tab.");
        const queue = editionQueue(await api<Registry>(path));
        const pending = queue.reduce((total, item) => total + item.steps.length, 0);
        for (const chapter of queue) {
          const first = chapter.steps[0];
          if (!first) continue;
          setStatus(`Checking ${chapter.title} · ${first.edition.version}`);
          const dryRun = await api<Report>(endpoint(chapter.key, "dry-run", first.edition), "POST");
          verifyReport(dryRun, chapter.key, first.edition, first.previous, "DRY_RUN");
        }
        if (!apply) {
          setPreflight(true);
          setStatus(`Starting editions verified. ${pending} editions ready to apply.`);
          return;
        }
        let appliedCount = 0;
        for (const chapter of queue) {
          for (const { edition, previous } of chapter.steps) {
            setStatus(`${appliedCount} of ${pending} applied · ${chapter.title} · ${edition.version}`);
            const dryRun = await api<Report>(endpoint(chapter.key, "dry-run", edition), "POST");
            verifyReport(dryRun, chapter.key, edition, previous, "DRY_RUN");
            const result = await api<Report>(endpoint(chapter.key, "apply", edition), "POST", { token: dryRun.token });
            if (result.state !== "APPLIED" || result.fingerprint !== edition.fingerprint) {
              throw new Error(`${chapter.key} ${edition.version} did not return an application receipt.`);
            }
            const replay = await api<Report>(endpoint(chapter.key, "dry-run", edition), "POST");
            verifyReport(replay, chapter.key, edition, edition, "ALREADY_APPLIED");
            appliedCount++;
          }
        }
        if (editionQueue(await api<Registry>(path)).some(item => item.steps.length)) {
          throw new Error("Some published receipts do not match the curriculum release.");
        }
        setStatus(`All ${release.length} curriculum packages are published and the receipts match.`);
      });
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "The curriculum release could not be confirmed.");
    } finally {
      running.current = false;
      onBusy(false);
      onRefresh();
    }
  }

  return <section className="card stack" aria-labelledby="release-one-run-title">
    <div><h2 id="release-one-run-title">0862, 0606 and 9231 curriculum update · 13 December 2026</h2>
      <p>{completed} of {release.length} packages at their published release editions</p></div>
    <div className="row">
      <Button variant="outline" disabled={disabled || completed === release.length} onClick={() => void run(false)}>Check curriculum update</Button>
      <Button disabled={disabled || !preflight || completed === release.length} onClick={() => void run(true)}>Apply curriculum update</Button>
    </div>
    {status && <p role="status">{status}</p>}
    {error && <p role="alert">{error}</p>}
  </section>;
}
