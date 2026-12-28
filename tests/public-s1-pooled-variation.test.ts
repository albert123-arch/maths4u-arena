import assert from "node:assert/strict";
import test from "node:test";
import {s1PooledVariationDeck as deck} from "../src/lib/public-s1-pooled-variation-deck";
import {pooledVariationTrial,s1PooledVariationLabs,type S1PooledVariationModel} from "../src/lib/public-s1-pooled-variation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 3.4 · edited moments, pooled variance and admissible changes",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_var_changes_combining",21,[
    [30,200],"27/4,35/16","10/3",-96,8.75,[48,448],"8,32/3","8/3,8","Mean|Variance|Range|Median","8/3",
    [13,0],[12,10],"The reported summaries are inconsistent.",5.75,[7,13],[6,14],15,7,10,[16,4],
    [12,8.5],6,2,6,6,2,"The mean stays fixed.|The variance increases.","30,172,11/3",[56,784,0],[5,9]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"6.75","2.1875")&&ok(3,"20/6")&&ok(5,"35/4")&&ok(14,"23/4")&&ok(28,"30","172","22/6"));
  assert(!ok(1,"30","344")&&!ok(2,"27","191")&&!ok(3,"4")&&!ok(4,"-80")&&!ok(5,"11"));
  assert(!ok(6,"48","296")&&!ok(7,"9","3")&&!ok(8,"8","8/3")&&!ok(10,"3")&&!ok(11,"13","13"));
  assert(!ok(12,"12","12")&&!ok(14,"96")&&!ok(15,"8","12")&&!ok(16,"14")&&!ok(17,"5"));
  assert(!ok(18,"9")&&!ok(19,"0")&&!ok(20,"20","4")&&!ok(21,"12","34")&&!ok(22,"24"));
  assert(!ok(23,"3")&&!ok(24,"7")&&!ok(25,"7")&&!ok(26,"-6")&&!ok(28,"30","172","4"));
  assert(!ok(29,"56","784","196")&&!ok(30,"15","11"));
});

test("Recalculate every edit, group, preserving value and moving pair using alternative totals",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const model of Object.keys(s1PooledVariationLabs) as S1PooledVariationModel[]){
    const {fields,result}=s1PooledVariationLabs[model],[[,l,h],,[,a,b]]=fields;
    for(let k=1;k<=3;k++)for(let c=a;c<=b;c++)for(let step=l;step<=h;step++){
      const v=[step,k,c,2],t=pooledVariationTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.edit){
        const [r,x,z]=t.ledger;
        near(x.squares,r.squares-144+step*step);
        near(z.sum,x.sum+[0,-t.original[0],6][c]);
        near(z.squares,x.squares+[0,-(t.original[0]**2),36][c]);
        near(z.n,5+[0,-1,1][c]);
      }
      if(t.pool){
        near(t.together.mean,(4*t.a+2*t.b)/6);
        near(t.together.variance,t.within+t.between);
        near(t.together.squares,4*(2+t.a**2)+2*(4+t.b**2));
      }
      if(t.unpool){
        near(t.remainder/4-t.mb**2,t.other);
        near((step+t.mb)/2,10);
        near((t.va+t.other)/2+(step-t.mb)**2/4,t.V);
      }
      if(t.steady){
        const mean=(t.n*10+step)/(t.n+1);
        near(t.next(step),(t.n*(100+t.v)+step**2)/(t.n+1)-mean*mean);
        assert.equal(t.change==="Unchanged",Math.abs(t.v-t.next(step))<1e-8);
        assert.equal(t.change==="Increases",t.next(step)>t.v+1e-8);
      }
      if(t.moving){
        near(t.updated.mean,12);
        near(t.updated.variance-t.old.variance,(4*t.d*step+2*step*step)/4);
        assert.equal(t.allowed,t.updated.sd<=t.limit);
      }
    }
  }
});
