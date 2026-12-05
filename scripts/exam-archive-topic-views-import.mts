import { parseDocument } from "htmlparser2";
import { textContent } from "domutils";
import { invalidateExamArchiveCounts } from "../src/lib/exam-archive-counts";
import { readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { pathToFileURL } from "node:url";
import { db } from "../src/lib/prisma";
import { archiveTopicViewPackSchema, deriveArchiveTopicView, validateArchiveAlternativePartition } from "../src/lib/exam-archive-topic-views";
import { archiveSupportHash, archiveSupportSourceHash } from "../src/lib/exam-archive-support";
import { localArchiveSupportClient } from "./exam-archive-support-import.mjs";

type Client = ReturnType<typeof db>;
export async function importArchiveTopicViews(client: Client, input: unknown, applyHash?: string) {
  const pack = archiveTopicViewPackSchema.parse(input), hash = archiveSupportHash(pack);
  if (applyHash && applyHash !== hash) throw new Error("TOPIC_VIEW_PLAN_CHANGED");
  const result = await client.$transaction(async tx => {
    let existing = 0;
    const changes: { questionId: string; topicId: string; revision: number; contentHash: string; mappingAdded: boolean }[] = [];
    for (const row of [...pack.views].sort((a,b) => (a.questionId + a.topicId).localeCompare(b.questionId + b.topicId))) {
      await tx.$queryRawUnsafe("SELECT questionId FROM ExamArchiveInternalContent WHERE questionId=? FOR UPDATE", row.questionId);
      const question = await tx.examArchiveQuestion.findFirst({ where: { id: row.questionId, syllabus: pack.syllabus },
        select: { internalContent: true, supportRevisions: { orderBy: { revision: "desc" }, take: 1 },
          topics: { select: { topicId: true } } } });
      const topic = await tx.examArchiveTopic.findFirst({ where: { id: row.topicId, syllabus: pack.syllabus, courseKey: pack.courseKey } });
      if (!topic || !question?.internalContent) throw new Error("TOPIC_VIEW_SCOPE");
      if (archiveSupportSourceHash(question.internalContent) !== row.sourceHash) throw new Error("TOPIC_VIEW_SOURCE_CHANGED");
      const support = question.supportRevisions[0];
      if (!support || support.sourceHash !== row.sourceHash || support.contentHash !== row.supportHash) throw new Error("TOPIC_VIEW_SUPPORT_CHANGED");
      // The question must already belong to this course; new topic mappings cannot move unrelated material into it.
      const inCourse = await tx.examArchiveQuestionTopic.findFirst({ where: { questionId: row.questionId,
        topic: { courseKey: pack.courseKey, syllabus: pack.syllabus } } });
      if (!inCourse) throw new Error("TOPIC_VIEW_SCOPE");
      validateArchiveAlternativePartition(question.internalContent.statementHtml, support, pack.views.filter(v=>v.questionId===row.questionId));
      const content = deriveArchiveTopicView(question.internalContent.statementHtml, support, row.selection);
      const total = textContent(parseDocument(content.markSchemeHtml)).trim().match(/\[(\d+)\]$/);
      if (!total || Number(total[1]) !== row.marks) throw new Error("TOPIC_VIEW_MARKS_MISMATCH");
      const contentHash = archiveSupportHash({ ...row, ...content, batch: pack.key });
      const previous = await tx.examArchiveTopicViewRevision.findFirst({ where: { questionId: row.questionId, topicId: row.topicId },
        orderBy: { revision: "desc" } });
      const mappingAdded = !question.topics.some(t => t.topicId === row.topicId);
      if (previous?.contentHash === contentHash && !mappingAdded) { existing++; continue; }
      const revision = (previous?.revision ?? 0) + 1;
      changes.push({ questionId: row.questionId, topicId: row.topicId, revision, contentHash, mappingAdded });
      if (applyHash) {
        await tx.examArchiveQuestionTopic.upsert({ where: { questionId_topicId: { questionId: row.questionId, topicId: row.topicId } },
          create: { questionId: row.questionId, topicId: row.topicId }, update: {} });
        await tx.examArchiveTopicViewRevision.create({ data: {
          id: "exam_topic_view_" + archiveSupportHash([row.questionId, row.topicId, revision, contentHash]).slice(0,40),
          questionId: row.questionId, topicId: row.topicId, revision, supportRevisionId: support.id,
          sourceHash: row.sourceHash, supportHash: row.supportHash, contentHash, sectionKey: row.sectionKey, marks: row.marks,
          ...content, review: { method: "source-alternative-review", batch: pack.key, selection: row.selection, checks: row.checks },
        } });
      }
    }
    return { hash, mode: applyHash ? "applied" : "dry-run", existing, pending: applyHash ? 0 : changes.length,
      inserted: applyHash ? changes.length : 0, mappingsAdded: changes.filter(c=>c.mappingAdded).length, changes };
  }, { timeout: 120_000 });
  if (result.inserted) invalidateExamArchiveCounts();
  return result;
}
async function main() {
  const {values}=parseArgs({options:{source:{type:"string"},"env-file":{type:"string"},apply:{type:"string"}}});
  if (!values.source || !values["env-file"] || values.apply && !/^[a-f0-9]{64}$/.test(values.apply)) throw new Error("TOPIC_VIEW_USAGE");
  const client=await localArchiveSupportClient(values["env-file"]);
  try { console.log(JSON.stringify(await importArchiveTopicViews(client,JSON.parse(await readFile(values.source,"utf8")),values.apply),null,2)); }
  finally { await client.$disconnect(); }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await main().catch(error=>{
  console.error(error instanceof Error && /^(?:TOPIC_VIEW|SUPPORT)_[A-Z_]+$/.test(error.message)?error.message:"TOPIC_VIEW_IMPORT_FAILED");
  process.exitCode=1;
});
