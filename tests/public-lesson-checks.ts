import assert from "node:assert/strict";
import katex from "katex";
import {readingLinks,sectionIndex,type Deck} from "../src/lib/public-lesson";
import {assessExpression} from "../src/lib/public-expression-check";
import {primeList} from "../src/lib/public-prime-tools";
import {assess,limits,usesExpressionCheck} from "../src/lib/public-number-tools";
import {activities,isActivity} from "../src/lib/public-activities";

export function checkLesson(deck:Deck,expected:(string|number|number[])[],starts:number[],hour:number[],models:number){
  const {fullLesson:cards,groups}=deck;
  assert.equal(cards.length,expected.length);
  assert.deepEqual(groups.map(g=>g.start),starts);
  assert.equal(groups.reduce((s,g)=>s+g.min,0),60);
  assert.deepEqual(deck.hour,hour);
  assert.deepEqual(deck.hour.slice(-3),[cards.length-2,cards.length-1,cards.length]);
  assert.equal(new Set(cards.map(q=>q.model)).size,models);
  assert.equal(new Set(cards.map(q=>q.title)).size,cards.length);
  assert.equal(new Set(cards.map(q=>q.prompt)).size,cards.length);
  assert.equal(deck.examples.length,groups.length-1);
  const content=[deck.objective,deck.hook,deck.success,deck.homework,...deck.examples.flat(),...deck.notes!.flat()];
  for(const [i,q] of cards.entries()){
    const label=deck.section+" Q"+(i+1);
    assert.equal(q.n,i+1,label);
    const group=groups[sectionIndex(groups,q.n)];
    assert.equal(group.picks.includes(q.n),deck.hour.includes(q.n),label);
    assert.equal(q.title.startsWith("Exit"),q.n>=starts.at(-1)!,label);
    const {reader,revision}=readingLinks(deck,group);
    if("stage" in deck){
      assert.ok(group.reading?.startsWith("lower-0862-s"+deck.stage+"-"),label);
      assert.equal(reader,"/courses/maths4u-0862-stage-"+deck.stage+"/topics/"+group.reading,label);
      assert.ok([deck.topic,...deck.related].some(k=>k===group.reading),label);
    }else assert.equal(reader,"/courses/maths4u-0580/topics/igcse-0580-"+group.reading,label);
    assert.equal(revision,reader+(group.reading?.startsWith("number-")?"?view=number-summary":"?view=revision"));
    assert.equal(q.answer,String(expected[i]),label);
    const values=q.format==="product"?[primeList(Number(q.answer)).join("*")]:q.answer.split(q.choices?"|":",");
    if(q.choices)assert.ok(values.every(v=>q.choices!.includes(v)),label);
    const check=usesExpressionCheck(q)?assessExpression:assess;
    assert.ok(check(q,values).correct,label);
    assert.ok(!check(q,[]).correct,label);
    assert.ok(!check(q,["?"]).correct,label);
    if(values.length>1)assert.ok(!check(q,values.slice(1)).correct,label);
    if(q.format==="ordered"&&new Set(values).size>1)assert.ok(!check(q,[...values.slice(1),values[0]]).correct,label);
    content.push(q.title,q.prompt,q.hint,...q.steps,...q.choices||[]);
    assert.ok(q.hint&&q.steps.length>=2&&q.steps.every(s=>s.trim()),label);
    const fields=limits(q.model,q.seed);
    assert.equal(fields.length,q.seed.length,label);
    fields.forEach(([,lo,hi,step],j)=>{
      const v=q.seed[j];
      assert.ok(lo<=v&&v<=hi&&Math.abs(v/step-Math.round(v/step))<1e-7,label);
    });
    if(isActivity(q.model)){
      const spec=activities[q.model];
      for(const values of [q.seed,fields.map(f=>f[1]),fields.map(f=>f[2])]){
        assert.doesNotMatch(spec.result(values),/NaN|undefined|Infinity/,label);
      }
    }
  }
  for(const s of content){
    assert.doesNotMatch(s,/[\u0400-\u04FF]|private presentations|textbook|worked example \d+\./i);
    const parts=s.split("~");
    assert.equal(parts.length%2,1,s);
    parts.forEach((x,i)=>{if(i%2)katex.renderToString(x,{throwOnError:true,strict:"error"});});
  }
}
