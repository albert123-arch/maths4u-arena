import type { CheckEvent, Evidence, QuadraticTopic } from "./square-model";
export type DeviceEvent = CheckEvent & { result: Evidence; claimedBy?: string; contentVersion?: string };
export type SquareDeviceProgress = { version: string; events: DeviceEvent[] };

export function readSquareDevice(raw: string | null, topic: Pick<QuadraticTopic, "version" | "compatibleVersions" | "previousBankVersion">): SquareDeviceProgress {
  if (!raw) return { version: topic.version, events: [] };
  const d = JSON.parse(raw) as SquareDeviceProgress;
  if ((d.version !== topic.version && !topic.compatibleVersions?.includes(d.version)) || !Array.isArray(d.events) || d.events.length > 5000 || d.events.some(e => !e || !e.result || typeof e.result.correct !== "boolean" || typeof e.result.helpUsed !== "boolean" || !Number.isFinite(e.result.at) || !e.answers)) throw Error("Device results could not be read. They have not been replaced.");
  const events = d.version !== topic.version && topic.previousBankVersion
    ? d.events.map(event => ({ ...event, contentVersion: event.contentVersion ?? topic.previousBankVersion }))
    : d.events;
  return { version: topic.version, events };
}

export function firstStoredValue(storage: Pick<Storage, "getItem">, keys: string[]) {
  for (const key of keys) { const value = storage.getItem(key); if (value !== null) return value; }
  return null;
}

/** Retired teaching evidence is excluded from current mastery and account
 * imports. The caller may persist the owner-approved progress reset. A new exercise must not inherit an old check result. */
export function currentSquareDeviceEvents(device: SquareDeviceProgress, topic: Pick<QuadraticTopic, "retiredQuestions">) {
  if (!topic.retiredQuestions?.length) return device.events;
  const retired = new Set(topic.retiredQuestions);
  return device.events.filter(event => !retired.has(event.uid));
}
