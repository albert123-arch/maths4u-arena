import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {archiveTopicViewPackSchema,deriveArchiveTopicView} from "../src/lib/exam-archive-topic-views";
import {archiveSupportHash} from "../src/lib/exam-archive-support";
import {importArchiveTopicViews} from "../scripts/exam-archive-topic-views-import.mjs";
import {localArchiveSupportClient} from "../scripts/exam-archive-support-import.mjs";

const envFile=process.env.ARENA_ARCHIVE_SUPPORT_TEST_ENV;
const packFile=process.env.ARENA_ARCHIVE_TOPIC_VIEWS_TEST_PACK;
test("reviewed alternatives append topic views atomically; full paper, source and learner history remain intact",{
  skip:!envFile||!packFile,timeout:120_000,
},async()=>{
  const client=await localArchiveSupportClient(envFile!);
  try{
    const pack=archiveTopicViewPackSchema.parse(JSON.parse(await readFile(packFile!,"utf8")));
    const ids=[...new Set(pack.views.map(v=>v.questionId))];
    const original=await client.examArchiveQuestion.findMany({where:{id:{in:ids}},orderBy:{id:"asc"},
      include:{internalContent:true,papers:{orderBy:{paperId:"asc"}}}});
    const supportBefore=await client.examArchiveSupportRevision.findMany({orderBy:{id:"asc"}});
    const linksBefore=await client.examArchiveQuestionTopic.findMany({orderBy:[{questionId:"asc"},{topicId:"asc"}]});
    const viewsBefore=await client.examArchiveTopicViewRevision.findMany({orderBy:{id:"asc"}});
    const protectedCounts=()=>Promise.all([client.task.count(),client.taskVersion.count(),client.taskText.count(),
      client.taskPart.count(),client.partText.count(),client.examArchiveQuestion.count(),client.examArchivePaper.count(),
      client.examArchivePaperQuestion.count(),client.examArchiveInternalContent.count(),client.examArchiveSource.count(),
      client.examArchiveTopic.count(),client.work.count(),client.workItem.count(),client.attempt.count(),
      client.answer.count(),client.review.count(),client.learningProgress.count(),client.user.count(),client.examArchiveGrant.count()]);
    const before=await protectedCounts();
    const dry=await importArchiveTopicViews(client,pack);
    const apply=await importArchiveTopicViews(client,pack,dry.hash);
    assert.equal(apply.inserted,dry.pending);
    const repeat=await importArchiveTopicViews(client,pack,dry.hash);
    assert.equal(repeat.inserted,0);assert.equal(repeat.existing,pack.views.length);
    assert.deepEqual(await client.examArchiveQuestion.findMany({where:{id:{in:ids}},orderBy:{id:"asc"},
      include:{internalContent:true,papers:{orderBy:{paperId:"asc"}}}}),original);
    assert.deepEqual(await client.examArchiveSupportRevision.findMany({orderBy:{id:"asc"}}),supportBefore);
    assert.deepEqual(await protectedCounts(),before);
    const links=await client.examArchiveQuestionTopic.findMany({orderBy:[{questionId:"asc"},{topicId:"asc"}]});
    const linkKeys=new Set(links.map(l=>l.questionId+":"+l.topicId));
    for(const link of linksBefore)assert(linkKeys.has(link.questionId+":"+link.topicId),"Every original mapping is retained");
    assert.equal(links.length-linksBefore.length,apply.mappingsAdded);
    const saved=await client.examArchiveTopicViewRevision.findMany({orderBy:{id:"asc"}});
    assert.deepEqual(saved.filter(v=>viewsBefore.some(old=>old.id===v.id)),viewsBefore);
    for(const entry of pack.views){
      const row=saved.filter(v=>v.questionId===entry.questionId&&v.topicId===entry.topicId).sort((a,b)=>b.revision-a.revision)[0];
      const question=original.find(q=>q.id===entry.questionId)!;
      const support=supportBefore.filter(s=>s.questionId===entry.questionId).sort((a,b)=>b.revision-a.revision)[0];
      const derived=deriveArchiveTopicView(question.internalContent!.statementHtml,support,entry.selection);
      for(const field of ["statementHtml","answerHtml","hintHtml","solutionHtml","markSchemeHtml","parts"] as const)assert.deepEqual(row[field],derived[field]);
      assert.equal(row.supportRevisionId,support.id);
      assert.equal(row.marks,14);assert(linkKeys.has(entry.questionId+":"+entry.topicId));
      if(entry.sectionKey==="either")assert(!/eigenvalue|matrix|non-singular/.test(row.statementHtml));
      else assert(!/quartic|fourth power|sum of the roots/.test(row.statementHtml));
    }
    async function rejects(input:unknown,message:RegExp){
      await assert.rejects(importArchiveTopicViews(client,input,archiveSupportHash(input)),message);
      assert.deepEqual(await client.examArchiveTopicViewRevision.findMany({orderBy:{id:"asc"}}),saved);
      assert.deepEqual(await client.examArchiveQuestionTopic.findMany({orderBy:[{questionId:"asc"},{topicId:"asc"}]}),links);
    }
    await assert.rejects(importArchiveTopicViews(client,pack,"0".repeat(64)),/TOPIC_VIEW_PLAN_CHANGED/);
    const source=structuredClone(pack);for(const row of source.views.filter(v=>v.questionId===ids[0]))row.sourceHash="0".repeat(64);
    await rejects(source,/TOPIC_VIEW_SOURCE_CHANGED/);
    const support=structuredClone(pack);for(const row of support.views.filter(v=>v.questionId===ids[0]))row.supportHash="0".repeat(64);
    await rejects(support,/TOPIC_VIEW_SUPPORT_CHANGED/);
    const scope=structuredClone(pack);scope.courseKey="wrong-course";
    await rejects(scope,/TOPIC_VIEW_SCOPE/);
    const marks=structuredClone(pack);marks.views[0].marks=13;
    await rejects(marks,/TOPIC_VIEW_MARKS_MISMATCH/);
    const incomplete=structuredClone(pack);incomplete.views.find(v=>v.sectionKey==="either")!.selection.statement.range.to--;
    await rejects(incomplete,/TOPIC_VIEW_OMITTED_CONDITION/);
    // The valid new mapping/view is inserted first; the next unknown topic must roll both back.
    const rollback=structuredClone(pack);rollback.key+="-rollback";
    rollback.views=rollback.views.filter(v=>v.questionId===ids[0]);
    rollback.views.find(v=>v.sectionKey==="or")!.topicId="exam_topic_ce9abd9787a4e991ddcba8d2c10a4d1f";
    rollback.views.find(v=>v.sectionKey==="either")!.topicId="zz_wrong_topic";
    await rejects(rollback,/TOPIC_VIEW_SCOPE/);
    assert.deepEqual(await client.examArchiveSupportRevision.findMany({orderBy:{id:"asc"}}),supportBefore);
    assert.deepEqual(await protectedCounts(),before);
    console.log(JSON.stringify({questions:ids.length,topicViews:pack.views.length,inserted:apply.inserted,
      mappingsAdded:apply.mappingsAdded,repeatInserted:0,guards:7,sourceAndFullSupport:"unchanged",
      protectedTables:19,earlierMappings:"retained",hash:dry.hash}));
  }finally{await client.$disconnect();}
});
