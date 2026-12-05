import test from "node:test";
import assert from "node:assert/strict";
import { archiveTopicViewPackSchema, deriveArchiveTopicView, validateArchiveAlternativePartition,
  chooseArchiveTopicView, isCurrentArchiveTopicView } from "../src/lib/exam-archive-topic-views";
import { renderArchiveMarkScheme, renderContent } from "../src/lib/content";

const statement = '<p>Answer only one of the following two alternatives.</p><p>EITHER<br>Find the roots of \\(x^2-1=0\\).</p><p>OR</p><p>Find the inverse of \\(A=2I\\).</p>';
const support = { statementHtml: null, solutionHtml: '<p><strong>Either.</strong> Factor the polynomial.</p><p><strong>Or.</strong> Invert the scalar matrix.</p>',
  markSchemeHtml: '<table class="archive-ms archive-ms-three"><thead><tr><th>Qu</th><th>Solution</th><th>Marks</th></tr></thead><tbody>'
    + '<tr><th>3E</th><td>\\(x=-1,1\\)</td><td>M1A1<br>[2]</td></tr><tr><th>3O</th><td>\\(A^{-1}=\\frac12I\\)</td><td>M1A1<br>[2]</td></tr></tbody></table>',
  parts: [{ label: "Either", answerHtml: "<p>\\(x=-1\\) or \\(x=1\\).</p>" },
    { label: "Or", answerHtml: "<p>\\(A^{-1}=\\frac12I\\).</p>" }] };
const base = { questionId:"exam_question_test", sourceHash:"a".repeat(64),supportHash:"b".repeat(64),marks:2,
  checks:["Verified both complete alternatives."] };
const either = {...base,topicId:"topic_roots",sectionKey:"either",selection:{
  statement:{range:{from:1,to:2},leadingMarker:"EITHER"},solution:{range:{from:0,to:1},leadingMarker:"Either."},
  answerLabels:["Either"],markScheme:{range:{from:0,to:1},firstLabelPrefix:"3E",layout:"three"}}};
const or = {...base,topicId:"topic_matrices",sectionKey:"or",selection:{
  statement:{range:{from:2,to:4},leadingMarker:"OR"},solution:{range:{from:1,to:2},leadingMarker:"Or."},
  answerLabels:["Or"],markScheme:{range:{from:1,to:2},firstLabelPrefix:"3O",layout:"three"}}};
const pack=archiveTopicViewPackSchema.parse({format:"arena-exam-topic-views-v1",key:"topic-views-test",
  syllabus:"9231",courseKey:"maths4u-9231-fp1",views:[either,or]});

test("Roots gets its complete question, answer, method and MS with no matrix alternative",()=>{
  const before=JSON.stringify({statement,support});
  validateArchiveAlternativePartition(statement,support,pack.views);
  const view=deriveArchiveTopicView(statement,support,pack.views[0].selection);
  assert.match(view.statementHtml,/Find the roots/);
  for(const value of [view.statementHtml,view.answerHtml,view.solutionHtml,view.markSchemeHtml]) {
    assert(!/scalar matrix|inverse of|3O|Answer only/.test(value));
    assert(!/katex-error/.test(renderContent(value)));
  }
  assert.match(view.answerHtml,/x=1/);assert.match(view.markSchemeHtml,/3E/);
  assert.equal(view.hintHtml,null);
  assert.equal(JSON.stringify({statement,support}),before);
});
test("Matrices gets only its alternative while original EITHER/OR stays untouched",()=>{
  const view=deriveArchiveTopicView(statement,support,pack.views[1].selection);
  assert.match(view.statementHtml,/inverse of/);assert(!/EITHER|Find the roots/.test(view.statementHtml));
  assert.match(view.solutionHtml,/scalar matrix/);assert.match(view.markSchemeHtml,/3O/);
  assert(!/3E|polynomial/.test(view.markSchemeHtml));
  assert(!/katex-error/.test(renderArchiveMarkScheme(view.markSchemeHtml)));
  assert(statement.includes("EITHER")&&statement.includes("OR"));assert(support.parts.length===2);
});
test("partition review rejects omitted conditions, omitted support and overlaps",()=>{
  const omitted=structuredClone(pack.views);omitted[0].selection.statement.range={from:1,to:1};
  assert.throws(()=>validateArchiveAlternativePartition(statement,support,omitted),/OMITTED_CONDITION/);
  const gap=structuredClone(pack.views);gap[0].selection.solution.range.to=0;
  assert.throws(()=>validateArchiveAlternativePartition(statement,support,gap),/OMITTED_SUPPORT/);
  const overlap=structuredClone(pack.views);overlap[1].selection.markScheme.range.from=0;
  assert.throws(()=>validateArchiveAlternativePartition(statement,support,overlap),/OVERLAP/);
});
test("selectors fail closed for wrong markers, missing answers and crossed MS rowspans",()=>{
  const wrong=structuredClone(pack.views[0].selection);wrong.statement.leadingMarker="OTHER";
  assert.throws(()=>deriveArchiveTopicView(statement,support,wrong),/MARKER/);
  const answer=structuredClone(pack.views[0].selection);answer.answerLabels=["Missing"];
  assert.throws(()=>deriveArchiveTopicView(statement,support,answer),/ANSWER_LABEL/);
  assert.throws(()=>deriveArchiveTopicView(statement,{...support,markSchemeHtml:support.markSchemeHtml.replace("<th>3E</th>",'<th rowspan="2">3E</th>')},
    pack.views[0].selection),/CROSSED_ROWSPAN/);
});
test("a pack cannot confuse branch labels, omit the other branch, or duplicate a topic view",()=>{
  assert(!archiveTopicViewPackSchema.safeParse({...pack,views:[pack.views[0]]}).success);
  const mixed=structuredClone(pack);mixed.views[0].selection.answerLabels=["Or"];
  assert(!archiveTopicViewPackSchema.safeParse(mixed).success);
  assert(!archiveTopicViewPackSchema.safeParse({...pack,views:[pack.views[0],pack.views[0]]}).success);
});
test("topic selection prefers latest exact topic; ambiguous chapter fallback is rejected",()=>{
  const rows=[{topicId:"roots",revision:1,sectionKey:"either"},{topicId:"roots",revision:2,sectionKey:"either"}];
  assert.equal(chooseArchiveTopicView(rows,"roots")?.revision,2);
  assert.equal(chooseArchiveTopicView(rows,"authored-root-alias")?.sectionKey,"either");
  assert.throws(()=>chooseArchiveTopicView([...rows,{topicId:"other",revision:1,sectionKey:"or"}],"unknown"),
    /ARCHIVE_TOPIC_VIEW_REVIEW_REQUIRED/);
  assert.equal(chooseArchiveTopicView([],"unknown"),null);
});
test("a topic section must match the current original source and complete support",()=>{
  const view={questionId:base.questionId,sourceHash:base.sourceHash,supportHash:base.supportHash};
  assert(isCurrentArchiveTopicView(view,base.questionId,base.sourceHash,base.supportHash));
  assert(!isCurrentArchiveTopicView(view,"other",base.sourceHash,base.supportHash));
  assert(!isCurrentArchiveTopicView(view,base.questionId,"0".repeat(64),base.supportHash));
  assert(!isCurrentArchiveTopicView(view,base.questionId,base.sourceHash,"0".repeat(64)));
  assert(!isCurrentArchiveTopicView(view,base.questionId,base.sourceHash,undefined));
});
