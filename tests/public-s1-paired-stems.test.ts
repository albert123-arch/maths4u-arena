import assert from "node:assert/strict";
import test from "node:test";
import {s1PairedStemsDeck as deck} from "../src/lib/public-s1-paired-stems-deck";
import {pairedStems,s1PairedStemsLabs,type S1PairedStemsModel} from "../src/lib/public-s1-paired-stems-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 1.2 · read paired rows in opposite directions and check each missing digit",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_rep_stem_comparison",21,[
    [16,14],[32,2],[5.9,5.2],22,"A contributes no observations to this row.|B contributes three observations to this row.",
    [6,5,2,0],[6,4],[7,10],[13,18],"The fraction under 20 s is larger in A.",[21,23.5],[9.5,8.5],[5,1],
    "B has a lower typical time by median.|The middle half of A is less spread out.",[24,6.5],[20,14.5],4,
    "The total forces a value outside its position.",4,5,[3,7],32,22,30,[120,1872],[14,4],"Mean|Descriptive standard deviation",
    [18,20],[3,13],[29,29.8]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"6","5","2","0")&&ok(11,"21","47/2")&&ok(16,"20","29/2")&&ok(30,"29","149/5"));
  assert(!ok(1,"61","14")&&!ok(2,"38","2")&&!ok(3,"59","52")&&!ok(4,"25"));
  assert(!ok(6,"0","2","5","6")&&!ok(7,"26","4")&&!ok(8,"1","9")&&!ok(9,"3","8"));
  assert(!ok(11,"21","23")&&!ok(12,"23","18")&&!ok(13,"1","5")&&!ok(15,"24","7")&&!ok(16,"20","11.5"));
  assert(!ok(17,"24")&&!ok(19,"24")&&!ok(20,"25")&&!ok(21,"7","3")&&!ok(22,"1"));
  assert(!ok(23,"21")&&!ok(24,"7")&&!ok(25,"120","234")&&!ok(26,"14","0"));
  assert(!ok(28,"12","20")&&!ok(29,"23","13")&&!ok(30,"29","29"));
});

test("Rebuild all mirrored rows, test both constraints and pool deviations about the combined mean",()=>{
  for(const model of Object.keys(s1PairedStemsLabs) as S1PairedStemsModel[]){
    const {fields,result}=s1PairedStemsLabs[model],[[,l,h],,[,a,b]]=fields;
    for(let k=1;k<=3;k++)for(let c=a;c<=b;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=pairedStems(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.build||t.read){
        for(const key of ["a","b"] as const){
          const g=key==="a"?t.A:t.B;
          const rows=t.rows.flatMap(r=>r[key].map(({leaf})=>10*r.stem+leaf));
          assert.deepEqual(rows,g.data);
          if(key===(t.left?"a":"b"))assert.equal(rows[t.mark],t.value);
        }
      }
      if(t.compare){
        const base=pairedStems(model,[0,k,c,0]);
        assert.equal(t.B.centre.value-base.B.centre.value,n);
        assert.equal(t.spread(t.B),t.spread(base.B));
      }
      if(t.lost){
        const fits=t.trial[t.at-1]<=t.candidate&&t.candidate<=t.trial[t.at+1];
        assert.equal(t.allowed,fits);
        assert.equal(t.verdict==="Fits both conditions",fits&&t.trial.reduce((s,x)=>s+x)===t.target);
      }
      if(t.pool){
        const raw=[...t.A.data,...t.B.data];
        const average=raw.reduce((s,x)=>s+x)/raw.length;
        const expected=Math.sqrt(raw.reduce((s,x)=>s+(x-average)**2,0)/raw.length);
        assert.equal(t.combined.n,c+n);
        assert.equal(t.combined.mean,average);
        assert(Math.abs(t.combined.sd-expected)<1e-9);
      }
    }
  }
});
