"use client";

import { useRef, useState } from "react";
import type { contentPackageStatus, planContentPackage } from "@/lib/content-packages";
import { Button } from "./controls";
import { api } from "./ui";
import release from "./content-revisions-0580-pin.json";

type Registry = Awaited<ReturnType<typeof contentPackageStatus>>;
type Package = (typeof release)[number];
type Edition = Package["editions"][number];
type Report = Awaited<ReturnType<typeof planContentPackage>>;
const path = "admin/content-packages";
const lockName = "arena-content-revisions-0580";

function isLatest(item: Package, row: Registry[number] | undefined) {
  const latest = item.editions.at(-1)!;
  return row?.state === "PUBLISHED" && row.installedReceiptMatches &&
    row.installedVersion === latest.version && row.installedFingerprint === latest.fingerprint;
}

function readRelease(registry: Registry) {
  const byKey = new Map(registry.map(row => [row.key, row]));
  return release.map(item => {
    const latest = item.editions.at(-1)!;
    const row = byKey.get(item.key);
    if (row?.coursePath !== "/courses/maths4u-0580" || row.state !== "PUBLISHED" || !row.installedReceiptMatches ||
        row.version !== latest.version || row.fingerprint !== latest.fingerprint) {
      throw new Error(`${item.key} has a different release or lacks a published installation receipt.`);
    }
    const chain = [item.previous, ...item.editions];
    const current = chain.findIndex(edition => edition.version === row.installedVersion && edition.fingerprint === row.installedFingerprint);
    if (current < 0) throw new Error(`${item.key} has an unexpected installed edition.`);
    return { item, title: row.title, chain, current, questions: row.questions };
  });
}

function checkReport(report: Report, key: string, edition: Edition, previous: Package["previous"], total: number, state: string) {
  if (report.key !== key || report.version !== edition.version || report.fingerprint !== edition.fingerprint ||
      report.state !== state || report.installed?.state !== "PUBLISHED" || report.installed.version !== previous.version ||
      report.installed.fingerprint !== previous.fingerprint || report.create !== edition.create || report.update !== edition.update ||
      report.skip !== total - edition.create - edition.update || report.retire !== 0 || report.retiredProgress !== 0) {
    throw new Error(`${key} ${edition.version} returned an unexpected ${state} report.`);
  }
}

export function ContentRevisions0580({ registry, onBusy, onRefresh, disabled }: {
  registry: Registry; onBusy: (busy: boolean) => void; onRefresh: () => void; disabled: boolean;
}) {
  const running = useRef(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const completed = release.filter(item => isLatest(item, registry.find(row => row.key === item.key))).length;

  async function publish() {
    if (disabled || running.current) return;
    running.current = true;
    setBusy(true);
    onBusy(true);
    setError("");
    setStatus("Checking published chapter receipts…");
    try {
      await navigator.locks.request(lockName, { ifAvailable: true }, async lock => {
        if (!lock) throw new Error("The 0580 release is open in another tab.");
        const chapters = readRelease(await api<Registry>(path));
        for (const [index, { item, title, chain, current, questions }] of chapters.entries()) {
          for (const [offset, edition] of item.editions.slice(current).entries()) {
            setStatus(`Chapter ${index + 10} · ${title} · applying ${edition.version}`);
            const suffix = edition === item.editions.at(-1) ? "" : `?version=${edition.version}`;
            const previous = chain[current + offset];
            const report = await api<Report>(`${path}/${item.key}/dry-run${suffix}`, "POST");
            checkReport(report, item.key, edition, previous, questions, "DRY_RUN");
            const applied = await api<Report>(`${path}/${item.key}/apply${suffix}`, "POST", { token: report.token });
            checkReport(applied, item.key, edition, previous, questions, "APPLIED");
          }
        }
        const final = await api<Registry>(path);
        if (!release.every(item => isLatest(item, final.find(row => row.key === item.key)))) {
          throw new Error("The published receipts do not match the 0580 release.");
        }
        setStatus("All 29 updated chapters are published and their receipts match the release.");
      });
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "The release could not be confirmed.");
    } finally {
      running.current = false;
      setBusy(false);
      onBusy(false);
      onRefresh();
    }
  }

  return <section className="card stack" aria-labelledby="release-0580-title">
    <div><h2 id="release-0580-title">0580 chapter updates</h2>
      <p>{completed} of {release.length} updated chapters published</p></div>
    <div className="row"><Button disabled={disabled || busy || completed === release.length} onClick={() => void publish()}>
      Check and publish the 0580 updates
    </Button></div>
    {status && <p role="status">{status}</p>}
    {error && <p role="alert">{error}</p>}
  </section>;
}
