import assert from "node:assert/strict";
import katex from "katex";
import {activities,isActivity} from "../src/lib/public-activities";
import {lessonBook,readingLinks,type Deck} from "../src/lib/public-lesson";
import {assess} from "../src/lib/public-number-tools";

function checkText(text:string){
  const parts=text.split("~");
  assert.equal(parts.length%2,1,text);
  for(let i=1;i<parts.length;i+=2)katex.renderToString(parts[i],{throwOnError:true,strict:"error"});
  assert.doesNotMatch(text,/textbook|coursebook|past paper|exercise \d|[\u0400-\u04ff]/i);
}

// Expected answers come from the lesson's own independent mathematical checks.
export function checkAdditionalHour(deck:Deck,topic:string,hourCount:number,targets:(number|string|number[])[]){
  assert.equal(lessonBook(deck).code,"0606");
  assert.equal(deck.reader,"/courses/maths4u-0606/topics/addmaths-0606-"+topic);
  checkPublicHour(deck,hourCount,targets);
}

export function checkAdvancedHour(deck:Deck,paper:string,topic:string,hourCount:number,targets:(number|string|number[])[]){
  const code=paper.startsWith("f")?"9231":"9709";
  assert.equal(lessonBook(deck).store,code+"."+paper);
  if(paper==="s2"||paper==="p2")assert.equal(deck.reader,"/lessons/9709/"+paper+"/"+topic+"/read");
  else assert.equal(deck.reader,"/courses/maths4u-"+code+"-"+(paper==="fs"?"statistics":paper==="fm"?"mechanics":paper)+"/topics/"+topic);
  checkPublicHour(deck,hourCount,targets);
}

function checkPublicHour(deck:Deck,hourCount:number,targets:(number|string|number[])[]){
  const book=lessonBook(deck),qs=deck.fullLesson;
  assert.equal(book.course.find(x=>x.path===deck.path)?.section,deck.section);
  assert.equal(deck.groups.reduce((n,g)=>n+g.min,0),60);
  assert.equal(deck.examples.length,deck.groups.length);
  assert.equal(qs.length,targets.length);
  assert.equal(new Set(qs.map(q=>q.prompt)).size,qs.length);
  assert.equal(new Set(qs.map(q=>q.title)).size,qs.length);
  assert.equal(new Set(deck.hour).size,hourCount);
  assert.equal(deck.hour.length,hourCount);
  assert.deepEqual(deck.hour.slice(-3),[qs.length-2,qs.length-1,qs.length]);
  for(const [i,g] of deck.groups.entries()){
    assert(g.picks.length&&g.picks.every(n=>n>=g.start&&n<(deck.groups[i+1]?.start??qs.length+1)));
    assert.deepEqual(readingLinks(deck,g),{reader:deck.reader,revision:deck.reader+"?view=revision"});
    checkText(g.aim);
  }
  for(const text of [...deck.examples.flat(),...(deck.notes??[]).flat(),deck.hook,deck.objective,deck.homework,deck.success])checkText(text);
  for(const {model,seed} of [deck.intro,...qs]){
    assert(isActivity(model));
    const lab=activities[model];
    assert.equal(lab.fields.length,seed.length);
    lab.fields.forEach(([,lo,hi,step],i)=>{
      assert(seed[i]>=lo&&seed[i]<=hi&&Number.isInteger((seed[i]-lo)/step),model+" field "+i);
    });
    assert.doesNotMatch(lab.result(seed),/NaN|Infinity|undefined/);
  }
  for(const [i,q] of qs.entries()){
    assert.equal(q.n,i+1);
    assert(q.steps.length>=2);
    for(const t of [q.title,q.prompt,q.hint,...q.steps,...q.choices??[]])checkText(t);
    const expected=String(targets[i]).split(q.choices?"|":",");
    assert(assess(q,expected).correct,q.title);
    assert(!assess(q,[]).correct);
    assert(!assess(q,expected.map(()=>"")).correct);
    assert(!assess(q,expected.map(()=>"99999")).correct);
    if(q.choices){
      const options=q.choices;
      assert.equal(options.length,new Set(options).size);
      assert(expected.every(x=>options.includes(x)));
      for(let mask=1;mask<2**options.length;mask++){
        const picks=options.filter((_,bit)=>mask&(1<<bit));
        assert.equal(assess(q,picks).correct,picks.length===expected.length&&picks.every(x=>expected.includes(x)),q.title);
      }
      assert(!assess(q,[...expected,expected[0]]).correct);
    }else{
      if(q.format==="bearing"){
        assert(assess(q,expected.map(v=>v+"°")).correct);
        assert(!assess(q,expected.map(v=>v+"/1")).correct);
        assert(!assess(q,expected.map(v=>v.padStart(4,"0"))).correct);
      }else if(q.format==="precision"){
        assert(!assess(q,expected.map(v=>v+(v.includes(".")?"0":".0"))).correct);
        assert(!assess(q,expected.map(v=>v+"/1")).correct);
      }else if(expected.every(v=>Number.isInteger(2*Number(v))))assert(assess(q,expected.map(v=>String(2*Number(v))+"/2")).correct);
      if(expected.length>1&&new Set(expected).size>1){
        if(String(expected)!==String(expected.toReversed()))assert.equal(assess(q,expected.toReversed()).correct,q.format==="set");
        assert(!assess(q,expected.map(()=>expected[0])).correct);
      }
    }
  }
}
