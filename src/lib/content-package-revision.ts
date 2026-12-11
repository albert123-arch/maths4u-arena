import { contentPackageSchema } from "./content-package-schema";

/** A revision may correct teaching data within existing lesson and question identities. */
export function reviseQuestionBank(source: unknown, revision: { version: string; questions: { id: string }[]; lessons?: { id: string }[]; assets?: unknown[] }) {
  const previous = contentPackageSchema.parse(source);
  const changed = new Map(revision.questions.map(question => [question.id, question]));
  const lessons = new Map(revision.lessons?.map(lesson => [lesson.id, lesson]));
  if (changed.size !== revision.questions.length || lessons.size !== (revision.lessons?.length ?? 0)
    || !changed.size && !lessons.size || revision.version === previous.version) throw Error("BANK_REVISION_INVALID");
  if ([...changed.keys()].some(uid => !previous.questions.some(q => q.id === uid))) throw Error("BANK_REVISION_UNKNOWN_QUESTION");
  if ([...lessons.keys()].some(id => !previous.lessons.some(lesson => lesson.id === id))) throw Error("BANK_REVISION_UNKNOWN_LESSON");
  const current = contentPackageSchema.parse({
    ...previous,
    version: revision.version,
    lessons: previous.lessons.map(lesson => lessons.get(lesson.id) ?? lesson),
    questions: previous.questions.map(q => changed.get(q.id) ?? q),
    ...(revision.assets && { assets: revision.assets }),
  });
  for (const [index, before] of previous.lessons.entries()) {
    if (!lessons.has(before.id)) continue;
    const after = current.lessons[index];
    if (after.key !== before.key) throw Error("BANK_REVISION_LESSON_IDENTITY_CHANGED: " + before.id);
    if (JSON.stringify(before) === JSON.stringify(after)) throw Error("BANK_REVISION_NO_CHANGE: " + before.id);
  }
  for (const [index, before] of previous.questions.entries()) {
    const after = current.questions[index];
    if (!changed.has(before.id)) continue;
    const identity = (q: typeof before) => [q.id, q.family_uid, q.lesson, q.collection, q.variant_index, q.marks, q.difficulty, q.provenance,
      q.fields.map(field => [field.key, field.type]),
      q.parts.map(part => [part.label, part.marking_criteria.map(mark => [mark.code, mark.marks])])];
    if (JSON.stringify(identity(before)) !== JSON.stringify(identity(after))) throw Error("BANK_REVISION_IDENTITY_CHANGED: " + before.id);
    if (JSON.stringify(before) === JSON.stringify(after)) throw Error("BANK_REVISION_NO_CHANGE: " + before.id);
  }
  return { previous, current, changed };
}


/** An owner-approved teaching edition adds lessons/checks and retires only named
 * training checks. The complete authored examination bank is retained verbatim.
 * Retired identities remain available in the preceding immutable release. */
export function reviseLearningChapter(source: unknown, edition: {
  version: string;
  lessons: unknown[];
  questions: unknown[];
  retiredQuestions: string[];
  preserveRetiredProgress?: boolean;
  preserveAllQuestions?: boolean;
  practicePool?: boolean;
  assets?: unknown[];
}) {
  const previous = contentPackageSchema.parse(source);
  const retired = new Set(edition.retiredQuestions);
  if ((!retired.size && !edition.preserveAllQuestions) || (retired.size > 0 && edition.preserveAllQuestions) || retired.size !== edition.retiredQuestions.length
    || edition.version === previous.version) throw Error("CHAPTER_EDITION_INVALID");
  for (const id of retired) {
    const question = previous.questions.find(q => q.id === id);
    if (!question || question.collection === "exam" || question.provenance)
      throw Error("CHAPTER_EDITION_PROTECTED_QUESTION: " + id);
  }
  const current = contentPackageSchema.parse({
    ...previous, ...(edition.practicePool && {practice_pool:true}), version: edition.version, lessons: edition.lessons,
    questions: [...previous.questions.filter(q => !retired.has(q.id)), ...edition.questions],
    ...(edition.assets?.length && { assets: [...(previous.assets ?? []), ...edition.assets] }),
  });
  for (const lesson of previous.lessons) {
    const next = current.lessons.find(l => l.id === lesson.id);
    if (!next || next.key !== lesson.key) throw Error("CHAPTER_EDITION_LESSON_IDENTITY_CHANGED");
  }
  const previousIds = new Set(previous.questions.map(q => q.id));
  const added = current.questions.filter(q => !previousIds.has(q.id));
  if (added.length !== edition.questions.length) throw Error("CHAPTER_EDITION_QUESTION_COLLISION");
  for (const before of previous.questions.filter(q => !retired.has(q.id))) {
    if (JSON.stringify(current.questions.find(q => q.id === before.id)) !== JSON.stringify(before))
      throw Error("CHAPTER_EDITION_PROTECTED_CONTENT_CHANGED");
  }
  return { previous, current, changed: new Map(added.map(q => [q.id, q])), retired, preserveRetiredProgress: edition.preserveRetiredProgress === true };
}
