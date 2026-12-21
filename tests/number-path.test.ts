import test from "node:test";
import katex from "katex";
import assert from "node:assert/strict";
import { contentPackage,packageTopic } from "../src/lib/content-package-content";
import { studyLayout,studyRevision } from "../src/lib/authored-study";
import { lessonMaterials,numberEditions,numberEdition } from "../src/lib/number-path";
import { investigations } from "../src/lib/number-investigations";
import { checkInvestigation,cases } from "../src/lib/number-path-check";
import { igcsePaperFilter,igcsePaperNumbers,restrictedPaperPractice } from "../src/lib/square-model";
import { squarePublicLesson } from "../src/lib/square-content";
import { practiceSet } from "../src/lib/mensuration-practice";
import { practiceChapters } from "../src/lib/practice-chapters";

const solutions:Record<string,number[]>={
  "number-surds":[Math.sqrt(432/3),10-2*3+3,4*2-3,42/7,-24/(25-13)],
  "number-exponential-growth-decay":[8000*105**2/10000,6250*4**3/5**3,100*(Math.sqrt(500/320)-1),[1000,800,640,512,409.6].findIndex(x=>x<512)],
  "number-money":[(1500-3*185-2*240+125)/100,152/1.6-3,850*4*3/100,1200*105**2/10000],
  "number-time":[3*60+48+2*60+37,2*60+8*5,(24*60-22*60-46)+60+19,12*60+18-(9*60+25+110+45)],
  "number-calculator":[(93-9)/(2+5),608/1000,56*3,120+45*60/100],
  "number-percentages":[240+240*15/100,36*1175/1000,8/32*100,6885/85,400*115*85/10000],
  "number-rates":[4140/100,216/24,540/0.12,660/48*3.6,(16+9)*60/(40+15+20)],
  "number-ratio-proportion":[1200/150,28/(9-5)*(9+5),190000/100000,330/0.75-504/1.2],
  "number-limits-of-accuracy":[1835/100,650+10/2-1,42.5*27.5,84.5/6.5],
  "number-estimation":[Math.round(12.946*10)/10,796/100000,50*80/20,Math.ceil(16.2/4)],
  "number-standard-form":[String(308000000).length-1,Math.floor(Math.log10(0.0000806)),Math.floor(Math.log10(4e6*7e-3)),(103000-96000)/1000],
  "number-indices":[2*3+4,6**0/(6**(-2)),8**4/4**5,1/Math.cbrt(125)**2],
  "number-four-operations":[-8+13-7,1675/1000,2700/45,2*24+8-15,(3*16+12)/5,(27+9)/6-4**2],
  "number-ordering":[-2-(-7),0.805*1000,6245/100],
  "number-equivalent-forms":[3*8+5,11/16,18/48*100,990/9],
  "number-powers":[15**2-14**2,5**2*4,Math.sqrt(Math.sqrt(625)),(-3)**3+(-4)**2],
  "number-sets":[[9,12,15,18].length,[1,5,7].length,23+22-(43-6),13+11+9-3*4],
};

for(const entry of practiceChapters.filter(c=>Object.hasOwn(solutions,c.slug))) {
  test(entry.slug+" · published materials, independent calculations and question partition",()=>{
    const chapter="0580-"+entry.slug;
    const pack=contentPackage(chapter,"1.1.0");
    const known=new Map(pack.questions.map(q=>[q.id,q.id]));
    assert.equal(pack.lessons.length,solutions[entry.slug].length);
    const seen=new Set<string>();
    for (const [i,lesson] of pack.lessons.entries()) {
      const {id}=lesson, topic=packageTopic(id,pack.version)!;
      assert.equal(numberEdition(id,topic.version)?.chapter,chapter);
      const investigation=investigations[id];
      assert.equal(new Set(investigation.hints).size,3);
      if(investigation.tex) katex.renderToString(investigation.tex,{throwOnError:true});
      assert.doesNotMatch(JSON.stringify(investigation),/textbook|^teacher|paperTest|assignment|[а-я]/i);
      const answer=solutions[entry.slug][i];
      const check=(value:string)=>checkInvestigation(id,chapter,topic.version,value);
      assert.equal(check(String(answer))?.correct,true,id);
      assert.equal(check(String(answer+1))?.correct,false);
      assert.equal(checkInvestigation(id,chapter,"0.0.1","1"),undefined);
      assert.equal(checkInvestigation(id,"0580-mensuration",topic.version,"1"),undefined);
      assert.ok(studyRevision(id,pack.version));
      const layout=studyLayout(id,pack.version)!;
      const material=lessonMaterials(layout.study);
      assert.ok(material.keys.length && material.examples.length && material.checks.length>=3,id);
      for(const {block} of material.examples) assert.ok(layout.examples[block.index].steps?.length);
      for(const {block} of material.checks) assert.doesNotMatch(JSON.stringify(block),/"expected":/);
      const papers=igcsePaperFilter(topic)?restrictedPaperPractice(topic)?.papers ?? igcsePaperNumbers:[undefined];
      for(const paper of papers) {
        const before=squarePublicLesson(topic,known,{paper});
        const subset=lessonMaterials(before.study!);
        assert.ok(subset.keys.length && subset.examples.length && subset.checks.length>=3,id+" paper "+paper);
        for(const written of [false,true]) {
          const set=practiceSet(topic,known,paper as typeof igcsePaperNumbers[number]|undefined,written);
          const listed=before.questions.filter(q=>q.manual===written).map(q=>q.uid);
          assert.deepEqual(set?.questions.map(q=>q.uid)??[],listed,id+" · "+paper);
          for(const uid of listed) seen.add(uid);
          if(set) assert.equal(practiceSet(topic,new Map(),paper as typeof igcsePaperNumbers[number]|undefined,written,set.initial.uid),null);
        }
      }
    }
    assert.equal(seen.size,known.size);
  });
}

test("surds · substitute each coefficient back into the full expression",()=>{
  const [a,b,c,d,e]=solutions["number-surds"];
  const root=Math.sqrt;
  const equal=(actual:number,expected:number)=>assert.ok(Math.abs(actual-expected)<1e-12);
  equal(root(432),a*root(3));
  equal(root(500)-2*root(45)+3*root(5),b*root(5));
  equal((4+root(3))*(2-root(3)),c-2*root(3));
  equal(42/root(7),d*root(7));
  equal(24/(5+root(13)),10+e*root(13));
});

test("only registered public lessons have transfer checks",()=>{
  for(const index of [cases,investigations]) assert.deepEqual(Object.keys(index).sort(),Object.keys(numberEditions).sort());
  for(const id of ["__proto__","constructor","private"]) assert.equal(numberEdition(id,"1.1.0"),undefined);
});
