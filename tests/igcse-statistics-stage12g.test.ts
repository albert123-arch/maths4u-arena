import assert from "node:assert/strict";
import { test } from "node:test";
import katex from "katex";
import { DomUtils, parseDocument } from "htmlparser2";
import bank from "../content/original/0580/statistics-stage12g-bank.json";
import papers from "../content/original/0580/statistics-stage12g-assessments.json";
import enrichment from "../content/original/0580/statistics-stage12g-enrichment.json";
import study from "../content/original/0580/statistics-stage12g-study.json";
import { studyLayout } from "../src/lib/authored-study";
import { classroomLessonSlides } from "../src/lib/classroom-presentation";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageTopic, packageQuestions } from "../src/lib/content-package-content";
import { packageTask } from "../src/lib/content-packages";
import { gradeStatisticsChart, emptyStatisticsDraft, canJoinCumulative, smoothCumulativePath, statisticsChart, type ChartPoint } from "../src/lib/igcse-statistics-chart";
import { checkExact } from "../src/lib/exact-answer";
import { gradeSquare, squareHelp, squarePublicQuestion } from "../src/lib/square-content";
import { paperPracticePath } from "../src/lib/square-model";
import { automaticPoints } from "../src/lib/works";

const baseline=contentPackage("0580-statistics","1.0.0"), edition=contentPackage(baseline.key,"1.1.0");
const added=edition.questions.slice(360);
const topic=(key:string)=>packageTopic("igcse-0580-statistics-"+key,"1.1.0")!;
const record=(suffix:string)=>added.find(q=>q.id.endsWith(suffix))!;

test("212 source items preserve all 360 earlier records and grade through the public practice entry point",async()=>{
  assert.deepEqual(edition.lessons,baseline.lessons);
  assert.deepEqual(edition.questions.slice(0,360),baseline.questions);
  assert.equal((await readPackageAssets(edition)).length,112);
  assert.equal(added.length,212);
  let charts=0;
  for(const row of added){
    const t=topic(row.lesson), q=packageQuestions(t.key,t.version)!.find(q=>q.id===row.id)!;
    const dto=squarePublicQuestion(t,q.id)!;
    assert.doesNotMatch(JSON.stringify([dto,squareHelp(q,"solution")]),/katex-error/);
    assert.doesNotMatch(JSON.stringify(dto),/"(?:expected|reference|oracle)":/);
    assert.equal(packageTask(edition,row).parts.reduce((sum,p)=>sum+p.maxPoints,0),row.marks);
    const inputs=Object.fromEntries(q.fields.map(f=>{
      const expected=String(f.expected), format=f.igcse_format;
      if(format?.kind==="statistics-chart"){
        charts++;
        const key=JSON.parse(expected), points=key.points??[];
        const line=format.chart.kind==="scatter"&&format.chart.fit ? [[points[0][0],10],[points.at(-1)[0],14]] : [];
        const draft={...emptyStatisticsDraft,points,line,joined:format.chart.kind==="cf",
          values:key.values?.map((v:number|number[])=>Array.isArray(v)?v.join(" "):String(v))??[],key:"2 | 3 = 23"};
        assert.deepEqual(dto.fields[0].statisticsChart,format.chart);
        assert.equal(gradeStatisticsChart(format.chart,expected,JSON.stringify(emptyStatisticsDraft)).correct,false);
        return [f.key,JSON.stringify(draft)];
      }
      if(format?.kind==="statistics-number") return [f.key,JSON.parse(expected).exact];
      return [f.key,format?.kind==="exact-root-set"?JSON.parse(expected).join(","):expected];
    }));
    assert.ok(gradeSquare(q,inputs).correct,q.id+" "+JSON.stringify(gradeSquare(q,inputs).fields));
  }
  assert.equal(charts,72);
});

test("pie sectors, stem ordering, zero-height histograms, and optional min-to-max box plots keep their rules",()=>{
  const check=(suffix:string,values:string[],key="")=>{
    const f=record(suffix).fields[0];
    assert.ok(f.igcse_format?.kind==="statistics-chart");
    return gradeStatisticsChart(f.igcse_format.chart,String(f.expected),JSON.stringify({...emptyStatisticsDraft,values,key}));
  };
  const pie=JSON.parse(String(record("05-P001").fields[0].expected)).values.map(String);
  assert.ok(check("05-P001",pie).correct);
  assert.equal(check("05-P001",pie.map((x:string)=>String(+x+1))).correct,false);
  const stem=JSON.parse(String(record("06-P001").fields[0].expected)).values.map((row:number[])=>row.join(" "));
  assert.ok(check("06-P001",stem,"3 | 1 represents 31").correct);
  assert.equal(check("06-P001",stem,"3 | 1 represents 13").correct,false);
  const histogram=record("12-P001").fields[0];
  assert.ok(histogram.igcse_format?.kind==="statistics-chart");
  const heights=JSON.parse(String(histogram.expected)).values as number[];
  heights[0]=0;
  const hist=histogram.igcse_format.chart, key=JSON.stringify({values:heights});
  assert.ok(gradeStatisticsChart(hist,key,JSON.stringify({...emptyStatisticsDraft,values:heights.map(String)})).correct);
  assert.equal(gradeStatisticsChart(hist,key,JSON.stringify({...emptyStatisticsDraft,values:["",...heights.slice(1).map(String)]})).correct,false);
  for(const item of Object.values(enrichment)) {
    const chart=statisticsChart.parse(item.chart), values=JSON.parse(item.expected).values.map(String);
    assert.ok(gradeStatisticsChart(chart,item.expected,JSON.stringify({...emptyStatisticsDraft,values})).correct);
    assert.equal(gradeStatisticsChart(chart,item.expected,JSON.stringify({...emptyStatisticsDraft,values:[...values].reverse()})).correct,false);
    assert.ok(!edition.questions.some(q=>q.id===item.id));
  }
});

test("plot ordering, a monotone join, alternative best-fit lines and manual marks",()=>{
  const row=record("07-P002"), field=row.fields[0];
  assert.ok(field.igcse_format?.kind==="statistics-chart");
  const chart=field.igcse_format.chart, points=JSON.parse(String(field.expected)).points as ChartPoint[];
  const draft={...emptyStatisticsDraft,points:[...points].reverse(),line:[[1,7],[8,15]]};
  assert.ok(gradeStatisticsChart(chart,String(field.expected),JSON.stringify(draft)).correct);
  assert.ok(gradeStatisticsChart(chart,String(field.expected),JSON.stringify({...draft,line:[[1,8],[8,16]]})).correct);
  assert.equal(gradeStatisticsChart(chart,String(field.expected),JSON.stringify({...draft,points:points.map(()=>points[0])})).correct,false);
  const task=packageTask(edition,row), check=task.parts[0];
  const part={...check,numericAnswer:null,options:[],acceptedAnswers:check.acceptedAnswers.map(value=>({value}))};
  assert.equal(automaticPoints(part,{value:JSON.stringify(draft)},row.id),1);
  assert.equal(task.parts.at(-1)?.kind,"MANUAL");
  assert.ok(canJoinCumulative([[0,0],[5,5],[10,5]]));
  assert.equal(canJoinCumulative([[0,0],[5,5],[10,3]]),false);
  assert.equal(canJoinCumulative([[0,0],[5,5],[5,9]]),false);
  assert.equal(smoothCumulativePath([[0,0],[4,6],[10,6]],(x,y)=>[x,y]),"M 0,0 C 2,0 2,6 4,6 C 7,6 7,6 10,6");
});

test("exact, rounded and read-off responses accept the correct precision",()=>{
  const grouped=added.find(q=>q.lesson==="grouped-data" && q.fields.some(f=>f.igcse_format?.kind==="statistics-number"))!;
  const field=grouped.fields.find(f=>f.igcse_format?.kind==="statistics-number")!;
  const key=JSON.parse(String(field.expected));
  assert.ok(checkExact(field,key.exact));
  assert.ok(checkExact(field,key.rounded));
  assert.equal(checkExact(field,"1/0"),false);
  assert.equal(checkExact(field,String(Number(key.rounded)+.01)),false);
  const reading=added.flatMap(q=>q.fields).find(f=>f.igcse_format?.kind==="graph-reading")!;
  assert.ok(reading.igcse_format?.kind==="graph-reading");
  assert.ok(checkExact(reading,String(Number(reading.expected)+reading.igcse_format.tolerance/2)));
  assert.equal(checkExact(reading,String(Number(reading.expected)+3)),false);
});

test("Core routes seven lessons, Classroom uses all twelve models, and worked maths passes strict KaTeX",()=>{
  let core=0;
  for(const lesson of edition.lessons){
    const t=topic(lesson.key), layout=studyLayout(lesson.id,t.version)!;
    if(paperPracticePath(t,1)===t.path) core++;
    assert.equal(classroomLessonSlides(t.summary,layout,undefined,t.path).filter(s=>s.kind==="explorer"&&s.block.kind==="igcseStatisticsLab").length,1);
    assert.doesNotMatch(JSON.stringify(layout.study),/"expected":|M4U-0580-PKG38-\d{2}-[AB]\d{3}/);
  }
  assert.equal(core,7);
  assert.deepEqual(papers.map(p=>[p.questions.length,p.marks,p.coreMarks]),[[12,37,18],[12,37,18]]);
  let count=0;
  function check(value:unknown){
    if(typeof value==="string"){
      for(const item of DomUtils.textContent(parseDocument(value)).matchAll(/\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g)){
        assert.doesNotThrow(()=>katex.renderToString(item[1]??item[2],{throwOnError:true,strict:"error"}),item[0]);
        count++;
      }
    }else if(value && typeof value==="object") Object.values(value).forEach(check);
  }
  check([bank.questions,study,papers]);
  assert.ok(count>=130,count.toString());
});
