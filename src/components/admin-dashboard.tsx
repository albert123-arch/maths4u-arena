"use client";
/* eslint-disable @next/next/no-location-assign-relative-destination -- Signing out discards account-specific state. */

import { TutorSandbox } from "./tutor-sandbox";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import type { AdminOverviewDto } from "@/lib/admin-overview";
import { Button, ButtonLink, Select } from "./controls";
import { ActorContext, api, DateLabel, ErrorNotice, Loading, useResource } from "./ui";
import { ThemePicker } from "./theme-picker";
import { ViewButton } from "./view-controls";
import { useView } from "./view-state";

type OverviewResource = ReturnType<typeof useResource<AdminOverviewDto>>;
const OverviewContext = createContext<OverviewResource | null>(null);
const count = (n: number) => n.toLocaleString("en-GB");
const overviewPath = () => "admin/overview?timeZone=" + encodeURIComponent(Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
function bytes(n: number | null) { if (n === null) return "Not available"; return `${(n / 1024 ** 3).toLocaleString("en-GB", { maximumFractionDigits: 1 })} GiB`; }
function date(value: string, timeZone: string) { return new Date(value).toLocaleDateString("en-GB", { timeZone, weekday: "long", day: "numeric", month: "long" }); }

function AdminTopbar() {
  const actor = useContext(ActorContext), lens = useView(), root = useRef<HTMLElement>(null), [error, setError] = useState<unknown>(null);
  useEffect(() => {
    function close(event: PointerEvent | KeyboardEvent) {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;
      if (event instanceof PointerEvent && root.current?.contains(event.target as Node)) return;
      root.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(item => { item.open = false; if (event instanceof KeyboardEvent) item.querySelector("summary")?.focus(); });
    }
    document.addEventListener("pointerdown", close); document.addEventListener("keydown", close);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", close); };
  }, []);
  return <header className="arena-admin-topbar" ref={root}><div className="arena-admin-topbar-inner"><Link href="/admin" className="arena-admin-brand"><span aria-hidden="true">m</span>Maths4U <b>Admin</b></Link><div className="arena-admin-topbar-actions"><Link href="/teacher" className="arena-admin-teacher-link">My teacher dashboard</Link>
    <details className="arena-admin-menu arena-admin-view-menu" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) e.currentTarget.open = false; }}><summary><svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg><span>View as<span className="arena-admin-desktop-ellipsis">…</span></span></summary><div className="arena-admin-menu-panel"><p className="arena-admin-meta">Preview a role</p><ViewButton role="TEACHER">View as teacher</ViewButton><ViewButton role="STUDENT">View as student</ViewButton><p className="arena-admin-meta">Preview answers are not saved. To inspect a real account, open Users & roles.</p><Link className="arena-admin-link" href="/admin/users">Users & roles →</Link></div></details>
    <details className="arena-admin-menu arena-admin-account-menu" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) e.currentTarget.open = false; }}><summary aria-label="Account menu"><svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 21v-2a7.5 7.5 0 0 1 15 0v2"/></svg></summary><div className="arena-admin-menu-panel"><strong>{actor?.displayName ?? "Administrator"}</strong>{actor && <p className="arena-admin-meta">{actor.username}</p>}<Link href="/teacher">My teacher dashboard</Link><Link href="/student">My learning</Link><Link href="/access">My access</Link><fieldset className="view-form-fields" disabled={!!lens}><ThemePicker /></fieldset><Button variant="text" disabled={!!lens} onClick={async () => { setError(null); try { await api("auth/logout", "POST"); window.location.assign("/login"); } catch (e) { setError(e); } }}>Sign out</Button><ErrorNotice error={error} /></div></details>
  </div></div></header>;
}

type NavItem = { key: string; label: string; href: string; detail?: string | number | null };
function navGroups(d: AdminOverviewDto | null): { title?: string; items: NavItem[] }[] {
  const decisions = d && d.decisions.every(item => item.count !== null) ? d.decisions.reduce((n, item) => n + (item.count ?? 0), 0) : undefined;
  return [
    { items: [{ key: "overview", label: "Overview", href: "/admin" }, { key: "decisions", label: "Needs your decision", href: "/admin/decisions", detail: decisions }, { key: "task-reports", label: "Question reports", href: "/admin/task-reports", detail: d?.decisions.find(item => item.id === "task-reports")?.count }, { key: "teacher-submissions", label: "Teacher submissions", href: "/admin/teacher-submissions", detail: d?.decisions.find(item=>item.id==="teacher-submissions")?.count }] },
    { title: "Content", items: [{ key: "content-packages", label: "Content packages", href: "/admin/content-packages", detail: d?.content.draftPackages ? `${d.content.draftPackages} draft` : null }, { key: "courses", label: "Courses & theory", href: "/admin/courses" }, { key: "library", label: "Problem bank", href: "/library" }, { key: "olympiads", label: "Olympiads", href: "/olympiads" }, { key: "materials", label: "Content tools", href: "/admin/materials" }, { key: "exam-archive", label: "Exam archive", href: "/exam-archive" }, { key: "archive-bank", label: "Cambridge archive", href: "/admin/archive-bank", detail: d?.content.cambridgeArchive }, { key: "archive", label: "Archive & sources", href: "/admin/archive" }, { key: "presentations", label: "Presentations", href: "/admin/archive-bank?presentations=1#classroom-presentations", detail: d?.content.presentations }] },
    { title: "People", items: [{ key: "users", label: "Users & roles", href: "/admin/users", detail: d?.users.total }, { key: "access", label: "Plans & access", href: "/admin/access" }] },
    { title: "Platform", items: [{ key: "import", label: "Import & status", href: "/admin/import" }, { key: "audit", label: "Audit log", href: "/admin/audit" }] },
  ];
}

export function AdminWorkspace({ section, children }: { section: string; children: ReactNode }) {
  const r = useResource<AdminOverviewDto>(overviewPath()), router = useRouter(), groups = navGroups(r.data);
  const refresh = r.refresh;
  useEffect(() => { window.addEventListener("arena:admin-report-updated", refresh); return () => window.removeEventListener("arena:admin-report-updated", refresh); }, [refresh]);
  const search = useSyncExternalStore(callback => { window.addEventListener("popstate", callback); return () => window.removeEventListener("popstate", callback); }, () => window.location.search, () => "");
  const actualSection = section === "archive-bank" && new URLSearchParams(search).get("presentations") === "1" ? "presentations" : section;
  const selected = groups.flatMap(group => group.items).find(item => item.key === actualSection)?.href ?? "/admin";
  return <OverviewContext.Provider value={r}><div className="admin-workspace" lang="en"><AdminTopbar /><div className="arena-admin-layout"><aside className="arena-admin-sidebar"><nav aria-label="Administration">{groups.map((group, i) => <div className="arena-admin-nav-group" key={group.title ?? i}>{group.title && <h2>{group.title}</h2>}{group.items.map(item => <Link key={item.key} href={item.href} prefetch={item.key === "exam-archive" ? false : undefined} className="arena-admin-nav-link" aria-current={actualSection === item.key ? "page" : undefined}><span>{item.label}</span>{item.detail !== null && item.detail !== undefined && <span className={item.key === "decisions" || item.key === "task-reports" ? "arena-admin-nav-count" : "arena-admin-nav-detail"}>{typeof item.detail === "number" ? count(item.detail) : item.detail}</span>}</Link>)}</div>)}</nav></aside>
    <div className="arena-admin-main"><label className="arena-admin-mobile-navigation">Admin section<Select value={selected} onChange={e => router.push(e.target.value)}>{groups.map((group, i) => <optgroup key={group.title ?? i} label={group.title ?? "Overview"}>{group.items.map(item => <option value={item.href} key={item.key}>{item.label}</option>)}</optgroup>)}</Select></label>{children}</div>
  </div></div></OverviewContext.Provider>;
}

function CardHeading({ title, children, badge }: { title: string; children?: ReactNode; badge?: number }) { return <div className="arena-admin-card-heading"><h2>{title}{badge !== undefined && <span className="arena-admin-nav-count">{count(badge)}</span>}</h2>{children}</div>; }
function Row({ label, children, tone }: { label: string; children: ReactNode; tone?: string }) { return <div className="arena-admin-stat-row"><span>{label}</span><strong data-tone={tone}>{children}</strong></div>; }
function Metric({ label, value, note, children }: { label: string; value: string | number; note?: string; children?: ReactNode }) { return <section className="arena-admin-card arena-admin-metric"><h3>{label}</h3><strong className={typeof value === "number" ? "arena-admin-metric-value" : "arena-admin-metric-unavailable"}>{typeof value === "number" ? count(value) : value}</strong>{note && <p className="arena-admin-meta">{note}</p>}{children}</section>; }

function SystemStatus({ d }: { d: AdminOverviewDto }) {
  const db = d.health.database, used = d.storage.usedPercent;
  return <section className="arena-admin-card arena-admin-system-status"><CardHeading title="Platform status"><span className="arena-admin-status-dot" data-ok={db.status === "ok"} aria-hidden="true" /></CardHeading><p className="arena-admin-system-message" data-tone={db.status === "ok" ? "success" : "warning"}>{db.status === "ok" ? "Database reachable" : "Database unavailable"}</p>
    <Row label="Health check" tone={db.status === "ok" ? "success" : "warning"}>{db.status === "ok" ? `${db.latencyMs === null ? "Connected" : `${db.latencyMs.toLocaleString("en-GB")} ms`}` : "Not available"}</Row>
    <Row label="Version">{d.health.build.sha ? <code>{d.health.build.sha.slice(0, 12)}</code> : "Not available"}</Row><Row label="Database backup">Not connected</Row><Row label="Files backup">Not connected</Row><Row label="Server errors, 24 h">Not connected</Row><Row label="Home page speed">Not connected</Row>
    <Row label="Disk">{d.storage.status === "available" ? `${bytes(d.storage.usedBytes)} of ${bytes(d.storage.totalBytes)}` : "Not available"}</Row>{used !== null && <div className="arena-admin-meter" role="meter" aria-label="Disk used" aria-valuenow={Math.round(used)} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${Math.min(100, Math.max(0, used))}%` }} /></div>}
    <Row label="Files (inodes)">{d.storage.inodes ? `${count(d.storage.inodes.total - d.storage.inodes.free)} of ${count(d.storage.inodes.total)}` : "Not available"}</Row>{d.storage.inodes && <div className="arena-admin-meter" role="meter" aria-label="File capacity used" aria-valuenow={Math.round(d.storage.inodes.usedPercent)} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${Math.min(100, Math.max(0, d.storage.inodes.usedPercent))}%` }} /></div>}
    <p className="arena-admin-meta arena-admin-footnote">Checked <DateLabel value={db.checkedAt} />. Backup and monitoring services are not connected.</p>
  </section>;
}

function Decisions({ d, full = false }: { d: AdminOverviewDto; full?: boolean }) {
  const available = d.decisions.filter(item => item.count !== 0), total = d.decisions.every(item => item.count !== null) ? d.decisions.reduce((n, item) => n + (item.count ?? 0), 0) : undefined;
  const labels: Record<string, string> = { "task-reports": "Report", provenance: "Content", "draft-packages": "Draft" };
  return <section className="arena-admin-card arena-admin-decisions" id="needs-your-decision"><CardHeading title="Needs your decision" badge={total}>{!full && <Link className="arena-admin-link" href="/admin/decisions">All</Link>}</CardHeading>{available.length ? <div>{available.map(item => <article className="arena-admin-decision" key={item.id}><span className="arena-admin-decision-type" data-kind={item.id}>{labels[item.id] ?? "Review"}</span><div><h3>{item.label}</h3><p className="arena-admin-meta">{item.status === "unavailable" ? "Not available" : item.count !== null ? `${count(item.count)} ${item.count === 1 ? "item needs" : "items need"} review` : "Not available"}</p></div>{item.status === "available" && <ButtonLink href={item.href} variant="outline">Review</ButtonLink>}</article>)}</div> : <p className="arena-admin-empty">No content or question reports currently need a decision.</p>}<p className="arena-admin-meta arena-admin-footnote">Only recorded drafts, provenance decisions and student reports and submitted teacher questions appear here.</p></section>;
}

function Activity({ d }: { d: AdminOverviewDto }) {
  const max = Math.max(1, ...d.activity.series.flatMap(point => [point.activeLearners, point.newRegistrations]));
  return <section className="arena-admin-activity" aria-labelledby="arena-admin-activity-title"><div className="arena-admin-section-heading"><h2 id="arena-admin-activity-title">Last 7 days</h2><span className="arena-admin-meta">Rolling window · {new Date(d.window.from).toLocaleDateString("en-GB", { timeZone: d.timeZone, day: "numeric", month: "short" })}–{new Date(d.window.to).toLocaleDateString("en-GB", { timeZone: d.timeZone, day: "numeric", month: "short" })}</span></div>
    <div className="arena-admin-metric-grid"><Metric label="Visitors" value="Not connected" note="Guest analytics unavailable" /><Metric label="New accounts" value={d.activity.newRegistrations} note="Registered in the last 7 days" /><Metric label="Active learners" value={d.activity.activeLearners} note="Recorded learning activity" /><Metric label="Google search" value="Not connected" note="Search Console unavailable" /></div>
    <div className="arena-admin-activity-lower"><section className="arena-admin-card arena-admin-revenue"><CardHeading title="Revenue"><Link href="/admin/access" className="arena-admin-link">Plans & access</Link></CardHeading><strong className="arena-admin-metric-unavailable">Not connected</strong><p className="arena-admin-meta">Payments and ads are not connected. AI checking has not launched.</p></section>
      <section className="arena-admin-card arena-admin-chart-card"><CardHeading title="Recorded activity" /><div className="arena-admin-chart-legend"><span><i />Active learners</span><span><i />New accounts</span></div><div className="arena-admin-chart" role="img" aria-label={d.activity.series.map(point => `${point.label}: ${point.activeLearners} active learners, ${point.newRegistrations} new accounts`).join("; ")}>{d.activity.series.map(point => <div className="arena-admin-chart-day" key={point.from}><div className="arena-admin-chart-bars"><span style={{ height: `${point.activeLearners / max * 100}%` }} title={`${point.activeLearners} active learners`} /><span style={{ height: `${point.newRegistrations / max * 100}%` }} title={`${point.newRegistrations} new accounts`} /></div><span className="arena-admin-meta">{point.label}</span></div>)}</div><details className="arena-admin-chart-details"><summary>Activity data & definition</summary><p className="arena-admin-meta">Seven consecutive 24-hour intervals ending at this check. Learners are distinct within each interval; the 7-day total counts each learner once.</p><table><caption className="arena-admin-sr-only">Recorded activity by rolling 24-hour interval</caption><thead><tr><th scope="col">Period ending</th><th scope="col">Active learners</th><th scope="col">New accounts</th></tr></thead><tbody>{d.activity.series.map(point => <tr key={point.from}><th scope="row"><DateLabel value={point.to} /></th><td>{count(point.activeLearners)}</td><td>{count(point.newRegistrations)}</td></tr>)}</tbody></table></details></section>
    </div>
  </section>;
}

function Content({ d }: { d: AdminOverviewDto }) { return <section className="arena-admin-card arena-admin-content"><CardHeading title="Content"><Link className="arena-admin-link" href="/admin/content-packages">Content packages</Link></CardHeading><div className="arena-admin-content-table"><table><caption className="arena-admin-sr-only">Courses and public questions</caption><thead><tr><th scope="col">Course</th><th scope="col">Chapters</th><th scope="col" className="arena-admin-number">Public questions</th><th scope="col">State</th><th scope="col"><span className="arena-admin-sr-only">Action</span></th></tr></thead><tbody>{d.content.courses.map(course => <tr key={course.id}><th scope="row"><Link href="/admin/courses">{course.title}</Link><p className="arena-admin-mobile-course-state arena-admin-meta">{course.archived ? "Archived" : !course.published ? "Private" : `${course.publishedChapters} published chapters`}{course.draftPackages > 0 && <> · {course.draftPackages} draft</>}</p></th><td>{count(course.publishedChapters)} published{course.draftPackages > 0 && <> · <span className="arena-admin-warning">{course.draftPackages} draft</span></>}</td><td className="arena-admin-number"><strong>{count(course.availableQuestions)}</strong></td><td><span className="arena-admin-badge" data-tone={course.archived || !course.published ? undefined : "success"}>{course.archived ? "Archived" : course.published ? "Published" : "Private"}</span></td><td><Link className="arena-admin-link" href="/admin/courses">Open<span className="arena-admin-sr-only"> {course.title}</span></Link></td></tr>)}</tbody></table></div>{!d.content.courses.length && <p className="arena-admin-empty">No courses have been created.</p>}<div className="arena-admin-content-totals"><span>Public total <strong>{count(d.content.publicQuestions)}</strong></span><Link href="/admin/archive">Private <strong>{count(d.content.privateQuestions)}</strong></Link><Link href="/admin/archive-bank">Cambridge archive <strong>{count(d.content.cambridgeArchive)}</strong> · admin only</Link><Link href="/admin/archive">Demo archive <strong>{count(d.content.demoArchive)}</strong></Link><Link href="/admin/archive">Unclassified <strong>{count(d.content.unknownQuestions)}</strong></Link></div><details className="arena-admin-definition"><summary>How content is counted</summary><p className="arena-admin-meta">Public questions count distinct question IDs available to guests. A question linked from several topics is counted once per course and once in the platform total; course rows are not added together. Saved versions are separate: {count(d.content.totalTaskVersions)} versions for {count(d.content.totalTasks)} question records. Private, unclassified and archived material is shown separately.</p></details></section>; }

function PeopleAndAudit({ d }: { d: AdminOverviewDto }) { return <div className="arena-admin-bottom-grid"><section className="arena-admin-card arena-admin-users"><CardHeading title="Users & access" /><p className="arena-admin-user-total"><strong>{count(d.users.total)}</strong> users</p><div className="arena-admin-user-roles"><span>Students {count(d.users.students)}</span><span>Teachers {count(d.users.teachers)}</span><span>Admins {count(d.users.administrators)}</span></div><p className="arena-admin-meta">An account may have more than one role.</p><Row label="Active accounts">{count(d.users.active)}</Row><Row label="Blocked / archived">{count(d.users.blocked)} / {count(d.users.archived)}</Row><Row label="Granted subscriptions">{count(d.users.activeSubscriptions)} active</Row><Row label="Expiring in 7 days">{count(d.users.expiringSubscriptions7d)}</Row><Row label="Plus with AI checking">Not launched</Row><div className="arena-admin-actions"><ButtonLink href="/admin/users">Users & roles</ButtonLink><ButtonLink href="/admin/access">Plans & access</ButtonLink></div></section>
  <section className="arena-admin-card arena-admin-audit"><CardHeading title="Audit log"><Link className="arena-admin-link" href="/admin/audit">Full log</Link></CardHeading>{!d.audit.length ? <p className="arena-admin-empty">No audit events have been recorded.</p> : d.audit.map(event => <article className="arena-admin-audit-row" key={event.id}><span className="arena-admin-meta"><DateLabel value={event.createdAt} /></span><div><p><strong>{event.actor.displayName}</strong> · {event.action.replaceAll("_", " ").toLowerCase()}</p>{event.targetId && <p className="arena-admin-meta arena-admin-audit-target">{event.targetId}</p>}</div></article>)}</section>
</div>; }

function TutorRelease({ further = false }: { further?: boolean }) {
  const [status, setStatus] = useState("");
  async function check() {
    setStatus("Checking access and provider…");
    try {
      const rows = await api<{ title: string; result: string }[]>("admin/tutor-release", "POST", { check: further ? "9231" : "both" });
      setStatus((further ? "Further Mathematics access verified. " : "Learner and both cards verified for lessons and Practice. ") +
        rows.map(row => row.title + " — " + row.result).join(". "));
    } catch {
      setStatus("Could not verify the grant and lesson content. Check the server configuration.");
    }
  }
  return <section className="arena-admin-card stack">
    <h2>{further ? "9231 · Tutor coverage" : "Tutor connection"}</h2>
    <p>Checks the approved account and sends {further ? "one sample per paper" : "two sample steps"} to OpenAI.
      Uses API credit once per grant. These checks count against the owner’s allowance only.</p>
    <Button disabled={!!status} onClick={check}>{further ? "Check all four papers" : "Check both tutor cards"}</Button>
    <p role="status">{status}</p>
  </section>;
}

export function AdminDashboard({ decisionsOnly = false }: { decisionsOnly?: boolean }) {
  const shared = useContext(OverviewContext), fallback = useResource<AdminOverviewDto>(shared ? null : overviewPath()), r = shared ?? fallback;
  if (r.error) return <div className="arena-admin-overview-error"><h1>Platform administration</h1><ErrorNotice error={r.error} /><Button onClick={r.refresh}>Try again</Button></div>;
  if (!r.data) return <Loading />;
  const d = r.data;
  return <div className="admin-dashboard"><header className="arena-admin-page-heading"><h1>{decisionsOnly ? "Needs your decision" : "Platform administration"}</h1><p className="arena-admin-meta">{date(d.generatedAt, d.timeZone)} · Maths4U Arena</p></header>{decisionsOnly ? <Decisions d={d} full /> : <><div className="arena-admin-top-grid"><SystemStatus d={d} /><Decisions d={d} /></div><Activity d={d} /><Content d={d} /><PeopleAndAudit d={d} />{d.tutorSimulation && <TutorSandbox/>}{d.tutorRelease && <><TutorRelease/><TutorRelease further/></>}</>}<details className="arena-admin-definition arena-admin-data-notes"><summary>Data sources & availability</summary>{d.limitations.map((limitation, i) => <p className="arena-admin-meta" key={i}>{limitation}</p>)}<p className="arena-admin-meta">Updated <DateLabel value={d.generatedAt} /> · <Button variant="text" onClick={r.refresh}>Refresh data</Button></p></details></div>;
}
