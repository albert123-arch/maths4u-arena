import { db } from "./prisma";
import { contentPackage, packageAncestors } from "./content-package-content";
import { packageVersionMappings, packageReleaseMembers, packageFingerprint } from "./content-packages";
import { notationProgressPolicy } from "./content-progress-policy";
import { digest } from "./security";
import { ensure } from "./errors";

export type CompatibleCheckVersion = { versionId: string; contentVersions: Set<string> };
type Member = { uid: string; taskId: string; versionId: string };
function members(value: unknown): Member[] {
  const list = (value as { members?: unknown } | null)?.members;
  return Array.isArray(list) ? list.filter((m): m is Member => !!m && typeof m.uid === "string" && typeof m.taskId === "string" && typeof m.versionId === "string") : [];
}

/** Read aliases only: immutable checks/answers/work items are never rewritten. */
export async function packageCheckVersionAliases(key: string, allowed: ReadonlySet<string>, version?: string) {
  const pack=contentPackage(key,version),ancestors=packageAncestors(pack);
  // Every immutable predecessor keeps its original grade and chronology.
  const policy=[...ancestors.map(previous=>({fromVersion:previous.version,fromFingerprint:digest(JSON.stringify(previous))})),
    ...notationProgressPolicy(ancestors.at(-1)??pack)];
  const aliases = new Map<string, CompatibleCheckVersion>();
  if (!policy.length || !allowed.size) return aliases;
  // Retain the current receipt, fingerprint and identity guards for grading.
  const state=await db().contentPackage.findUnique({where:{key},select:{version:true,fingerprint:true,state:true}});
  ensure(state&&state.state!=="ARCHIVED"&&state.fingerprint===packageFingerprint(contentPackage(key,state.version)),404,"NOT_FOUND");
  const current=state.version===pack.version?await packageVersionMappings(key,version)
    :new Map([...(await packageReleaseMembers(pack))].map(([uid,member])=>[uid,member.versionId]));
  const currentVersions = await db().taskVersion.findMany({ where: { id: { in: [...current.values()].filter(id => allowed.has(id)) } }, select: { id: true, taskId: true, sourceUid: true } });
  for (const revision of policy) {
    const receipt = await db().contentRelease.findUnique({ where: { key: `pkg:${key}:${revision.fromVersion}` } });
    if (receipt?.state !== "APPLIED" || receipt.fingerprint !== revision.fromFingerprint) continue;
    const approved = members(receipt.details);
    const oldVersions = await db().taskVersion.findMany({ where: { id: { in: approved.map(m => m.versionId) } }, select: { id: true, taskId: true, sourceUid: true } });
    for (const old of oldVersions) {
      const member = approved.find(m => m.versionId === old.id && m.taskId === old.taskId && m.uid === old.sourceUid);
      const latest = member && currentVersions.find(v => v.id === current.get(member.uid) && v.taskId === old.taskId && v.sourceUid === old.sourceUid);
      if (!latest) continue;
      const alias = aliases.get(old.id) ?? { versionId: latest.id, contentVersions: new Set<string>() };
      alias.contentVersions.add(revision.fromVersion);
      aliases.set(old.id, alias);
    }
  }
  return aliases;
}
