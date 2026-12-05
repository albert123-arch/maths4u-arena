import test from "node:test";
import assert from "node:assert/strict";
import { archiveDiagramSchema, archiveDiagrams, archiveDiagramReferences, checkArchiveDiagramReferences } from "../src/lib/exam-archive-diagrams";
import { archiveSupportHtmlSchema, archiveSupportSourceHash, archiveSupportImages, checkArchiveStatementImageReplacements } from "../src/lib/exam-archive-support";
import { archiveMarkSchemeTable } from "../src/lib/exam-archive-mark-schemes";

const diagram = { id:"typed-diagram-reviewed-curve",caption:"A rational curve.",
 svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><title>A curve</title><path d="M0 50L100 50" fill="none" stroke="#222"/></svg>' };
const source = { questionId:"exam_question_reviewed_curve",statementHtml:"<p>A curve.</p>",images:[],solutionImages:[],markSchemes:[] };
const marker = "<p>[[diagram:"+diagram.id+"]]</p>";

test("source-pinned editorial diagrams use a separate passive SVG field",()=>{
 assert(archiveDiagramSchema.safeParse(diagram).success);
 assert(archiveSupportHtmlSchema.safeParse(marker).success);
 assert.deepEqual(archiveDiagramReferences(marker),[diagram.id]);
 assert.doesNotThrow(()=>checkArchiveDiagramReferences([marker],[],[diagram]));
 for(const html of [marker.replace("<p>","<span>"),"<p>text [[diagram:"+diagram.id+"]]</p>","<p>[[diagram:../../private]]</p>",diagram.svg])
  assert(!archiveSupportHtmlSchema.safeParse(html).success);
});
test("unreviewed, missing, colliding and active graph content is rejected",()=>{
 assert.throws(()=>checkArchiveDiagramReferences([marker],[],[]),/SUPPORT_DIAGRAM_MISSING/);
 assert.throws(()=>checkArchiveDiagramReferences([marker],[diagram],[{...diagram,caption:"Changed source graph"}]),/SUPPORT_DIAGRAM_COLLISION/);
 for(const svg of [diagram.svg.replace("<title>",'<script>bad()</script><title>'),
  diagram.svg.replace('<path ', '<path onclick="bad()" '),
  diagram.svg.replace("</svg>",'<image href="https://example.test/secret.svg"/></svg>'),
  diagram.svg.replace('stroke="#222"','stroke="url(https://example.test/secret)"')])
  assert(!archiveDiagramSchema.safeParse({...diagram,svg}).success);
});
test("changed immutable sources immediately hide editorial SVGs",()=>{
 const revision={sourceHash:archiveSupportSourceHash(source),answerHtml:marker,hintHtml:null,solutionHtml:null,markSchemeHtml:null,review:{diagrams:[diagram]}};
 assert.deepEqual(archiveSupportImages(source,revision),[diagram]);
 assert.deepEqual(archiveSupportImages({...source,statementHtml:"<p>Changed.</p>"},revision),[]);
 assert.deepEqual(archiveSupportImages(null,revision),[]);
 const sourceDiagram={...source,images:[diagram]};
 const conflict={...revision,sourceHash:archiveSupportSourceHash(sourceDiagram),review:{diagrams:[{...diagram,caption:"Override"}]}};
 assert.deepEqual(archiveSupportImages(sourceDiagram,conflict),[diagram]);
});
test("HTML table validation does not consume inequalities as HTML tags",()=>{
 const table='<table class="archive-ms archive-ms-modern4"><tbody><tr><th>1</th><td>\\(0<y<8,\\quad 1<a<3\\)</td><td>M1</td><td>Domain.</td></tr></tbody></table>';
 assert(archiveSupportHtmlSchema.safeParse(table).success);
 assert(archiveMarkSchemeTable(table,"modern4",1));
 assert(!archiveSupportHtmlSchema.safeParse("<p>\\(0<y<\\notacommand\\)</p>").success);
});

test("existing source diagram metadata remains compatible without entering the served SVG",()=>{
 assert.equal(archiveDiagrams([{...diagram,legacyPaper:"9231",originalPage:7}]).get(diagram.id)?.svg,diagram.svg);
 assert(!archiveDiagramSchema.safeParse({...diagram,legacyPaper:"9231"}).success);
});

test("a checked statement SVG replaces exactly one paired source image without deleting its source", () => {
 const first={href:"https://maths4u.sbs/uploads/problems/first.png",caption:"Given partial curve"};
 const second={href:"https://maths4u.sbs/uploads/problems/second.png",caption:"Another figure"};
 const original={...source,images:[first,second]};
 const revision={sourceHash:archiveSupportSourceHash(original),statementHtml:marker,answerHtml:marker,
  hintHtml:null,solutionHtml:null,markSchemeHtml:null,review:{diagrams:[diagram],
   statementImageReplacements:[{sourceHref:first.href,diagramId:diagram.id}]}};
 assert.deepEqual(archiveSupportImages(original,revision),[second,diagram]);
 assert.deepEqual(original.images,[first,second]);
 assert.deepEqual(archiveSupportImages({...original,statementHtml:"<p>Changed source.</p>"},revision),[first,second]);
 for (const bad of [
  {...revision,statementHtml:"<p>No paired SVG in this statement.</p>"},
  {...revision,review:{...revision.review,diagrams:[]}},
  {...revision,review:{...revision.review,statementImageReplacements:[{sourceHref:second.href+"missing",diagramId:diagram.id}]}},
  {...revision,review:{...revision.review,statementImageReplacements:[...revision.review.statementImageReplacements,...revision.review.statementImageReplacements]}},
 ]) {
  assert.throws(()=>checkArchiveStatementImageReplacements(bad,original.images),/SUPPORT_STATEMENT_IMAGE_REPLACEMENT_INVALID/);
  assert.deepEqual(archiveSupportImages(original,bad),[first,second]);
 }
});
