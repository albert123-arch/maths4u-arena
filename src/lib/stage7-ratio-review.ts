import type { StudyCheckpoint } from "./study-lesson-model";

const root = "/courses/maths4u-0862-stage-7/topics/lower-0862-s7-";
const ratio = root + "ratio-proportion";
const transfer = root + "explain-with-models";
const probability = root + "probability-experiments";
export const ratioWholeCheck = "ratio-whole";
export const ratioWholeRetry = "ratio-whole-fresh";

export const ratioPrerequisite = { title: "Refresh fractions of a whole", href: root + "fraction-links#equivalent" };
export const ratioLabLink = { title: "Use the parts of a ratio to share a whole", href: ratio + "#share" };
export const ratioCheckLink = { title: "Return to the original ratio check", href: ratio + "#study-check-" + ratioWholeCheck };
export const ratioRetryLink = { title: "Try a fresh question without help", href: ratio + "#study-check-" + ratioWholeRetry };
export const ratioTransferLink = { title: "Find the whole from just one colour", href: transfer + "#study-check-audit-total-from-one-colour" };
export const ratioProbabilityLink = { title: "Use the whole to find a probability", href: probability + "#study-check-s1-try-1" };
export const ratioMixedLink = {
  title: "Use both shares to make a decision about the camera clips",
  href: ratio + "?item=lower-0862-s7-ratio-proportion-camera-0#practice",
};

export const ratioStudyTrail: Record<string, { version: string; section: string; links: { title: string; href: string }[] }> = {
  "lower-0862-s7-fraction-links": { version: "1.1.0", section: "equivalent", links: [ratioLabLink] },
  "lower-0862-s7-ratio-proportion": {
    version: "1.1.0", section: "share",
    links: [ratioPrerequisite, { title: "See when to revisit this skill", href: "#review" }],
  },
  "lower-0862-s7-explain-with-models": { version: "1.0.0", section: "count-the-whole", links: [ratioCheckLink, ratioProbabilityLink] },
  "lower-0862-s7-probability-experiments": { version: "1.0.0", section: "theory", links: [ratioCheckLink, ratioMixedLink] },
};

export function ratioReviewSuggestion(checks: Record<string, StudyCheckpoint>) {
  const original = checks[ratioWholeCheck], fresh = checks[ratioWholeRetry];
  const latest = fresh && (!original || fresh.checkedAt >= original.checkedAt) ? fresh : original;
  if (!latest) return;
  if (latest.correct && !latest.helpUsed) return { reviewAt: latest.checkedAt + 7 * 24 * 60 * 60 * 1000 };
  return { reviewAt: null };
}
