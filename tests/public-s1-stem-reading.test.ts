import assert from "node:assert/strict";
import test from "node:test";
import {s1StemReadingDeck as deck} from "../src/lib/public-s1-stem-reading-deck";
import {rankSummary,stemReading,s1StemReadingLabs,type S1StemReadingModel} from "../src/lib/public-s1-stem-reading-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 1.1 · read each digit and retain rank order in quartiles",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_rep_stem_reading",21,[
    "Categorical","Number of tool changes|Number of faulty switches",[15.55,15.65],
    "The underlying height is continuous.|The stored readings occur in whole steps.","An ordered stem-and-leaf diagram with a key",
    4.7,[3,73],40,[1.5,.26],156,[1,4,4,7],14,[4,5],[4,1],"Move one 5 from low to high.",
    22,[14,42],17.5,[20,23.5,26],[31,38],7.5,[4,11],[43,7],[18,26],6,3,"Median|Interquartile range",[2,2.3],4,[14,9,15]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"311/20","313/20")&&ok(9,"3/2","13/50")&&ok(11,"1","4","4","7")&&ok(21,"15/2"));
  assert(!ok(3,"15.5","15.7")&&!ok(6,"47")&&!ok(7,"2","51")&&!ok(8,"30")&&!ok(9,"15","2.6"));
  assert(!ok(10,"2.6")&&!ok(11,"1","4","7")&&!ok(12,"4")&&!ok(13,"5","4")&&!ok(14,"3","0"));
  assert(!ok(16,"18")&&!ok(17,"16","41")&&!ok(18,"16")&&!ok(19,"21","23","25")&&!ok(20,"31","37"));
  assert(!ok(21,"6")&&!ok(22,"4","10")&&!ok(23,"43","24.5")&&!ok(24,"22","28")&&!ok(25,"0"));
  assert(!ok(26,"23")&&!ok(28,"2","23")&&!ok(29,"14")&&!ok(30,"15","9","15"));
  const edited=rankSummary([21,9,11,12,8,15,17,23,14]);
  assert.deepEqual([edited.centre.value,edited.iqr,edited.range],[14,9,15]);
});

test("Each key round-trips, split rows retain all repeats and the halves exclude a lone middle",()=>{
  for(const model of Object.keys(s1StemReadingLabs) as S1StemReadingModel[]){
    const {fields,result}=s1StemReadingLabs[model],[[,l,h],,[,a,b]]=fields;
    for(let k=1;k<=3;k++)for(let c=a;c<=b;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=stemReading(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.type){
        assert(t.window[0]<=t.measured&&t.measured<t.window[1]);
        assert(Math.abs(t.window[1]-t.window[0]-10**-c)<1e-7);
        continue;
      }
      if(t.reading||t.build){
        const restored=t.rows.flatMap(r=>r.leaves.map(d=>{
          if(t.split)assert.equal(r.label.endsWith("H"),d>=5);
          return Number.parseInt(r.label)*10+d;
        }));
        const raw=t.raw.slice(0,t.build?n:10).sort((a,b)=>a-b);
        assert.deepEqual(restored,raw);
        if(t.reading)assert.equal(t.selected/t.unit,raw[n-1]/10**c);
      }else{
        const values=t.raw.slice(0,c);
        if(t.tail)values[c-1]=n;
        values.sort((a,b)=>a-b);
        const at=(position:number)=>(values[Math.floor(position)-1]+values[Math.ceil(position)-1])/2;
        const p=(Math.trunc(c/2)+1)/2;
        assert.equal(t.centre.value,at((c+1)/2));
        assert.equal(t.low.value,at(p));
        assert.equal(t.high.value,at(c+1-p));
        assert.equal(t.iqr,at(c+1-p)-at(p));
        assert.equal(t.range,values[c-1]-values[0]);
      }
    }
  }
});
