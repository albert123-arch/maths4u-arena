import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {factorial,orderingAt} from "./public-am-factorials-tools";

export type AmArrangementsModel="amRowPins"|"amRowBundle"|"amRowDistance"|"amRowSpaces"|"amRowPairs";
const field=(label:string,max:number,min=0):Limit=>[label,min,max,1];
const size=field("Cards",8,2),view=field("View",2);
export const endRules=["A first","A at either end","A first, B last","A and B at the ends","A inside","A second"];
export const pairRules=["Both pairs","AB only","Exactly one pair","Neither pair","At least one pair"];
const insert=(row:string,i:number,word:string)=>row.slice(0,i)+word+row.slice(i);

export function arrangementExperiment(model:AmArrangementsModel,values:number[]){
  const [n,x,y,z,w]=values,mode=values.at(-1)!;
  const pool="ABCDEFGH".slice(0,n),rest=pool.slice(2),all=factorial(n);
  const pins=model==="amRowPins",bundle=model==="amRowBundle",distance=model==="amRowDistance";
  const spaces=model==="amRowSpaces",pairs=model==="amRowPairs";
  const together=2*factorial(n-1),apart=all-together;
  const directions=distance&&z===2?1:2;
  const bars=distance?Array.from({length:n-1},(_,i)=>directions*(n-i-1)*factorial(n-2)):[];
  const both=pairs?4*factorial(n-2):0,one=together-both,neither=all-both-2*one;
  const cells=pairs?[both,one,one,neither]:[];
  const focus=pairs?[[0],[1],[1,2],[3],[0,1,2]][x]:[];
  const reason:string[]=[];
  let label="",row="",note="",units=0,internal=1,place=0,word="",total=0;
  if(pins){
    label=endRules[x];
    const two=x===2||x===3;
    const ways=x===1||x===3?2:x===4?n-2:1;
    const free=pool.slice(two?2:1);
    total=ways*factorial(free.length);
    if(ways){
      const move=y%ways;
      const middle=orderingAt(free,Math.floor(y/ways)%factorial(free.length));
      place=x===1?move*(n-1):x===4?move+1:x===5?1:0;
      row=two?(move?"B":"A")+middle+(move?"A":"B"):insert(middle,place,"A");
    }
    note=ways===0?"There are no inside places.":free.length+" free "+(free.length===1?"place.":"places.");
    reason.push(ways+"\\times "+free.length+"!");
  }else if(bundle){
    units=n-x+1;
    label="Block of "+x+" · "+(z?"any order":"alphabetical");
    if(x<=n){
      internal=z?factorial(x):1;
      word=orderingAt(pool.slice(0,x),w%internal);
      place=y%units;
      row=insert(pool.slice(x),place,word);
      note=units+" outer "+(units===1?"unit":"units")+" · "+internal+" inner "+(internal===1?"order.":"orders.");
      total=factorial(units)*internal;
      reason.push(n+"-"+x+"+1="+units,units+"!\\times "+(z?x+"!":"1"));
    }else note="The block is bigger than the row.";
  }else if(distance){
    label=x===1?"One card between A and B":x+" cards between A and B";
    units=n-1-x;
    if(units>0){
      place=y%units;
      const first=insert(rest,place,z===1?"B":"A");
      row=insert(first,place+1+x,z===1?"A":"B");
      total=bars[x];
      note=units+" possible "+(units===1?"start.":"starts.")+(directions===1?" A before B.":" Two directions.");
      reason.push(n+"-1-"+x+"="+units,units+"\\times "+directions+"\\times "+(n-2)+"!");
    }else note="Too many cards between A and B.";
  }else if(spaces){
    label="Place A and B in different gaps";
    units=n-1;
    if(x<=units&&y<=units){
      for(let i=1;i<=units;i++)row+=(x===i?"A":"")+(y===i?"B":"")+(rest[i-1]??"");
      note=x===y?"Same gap. This row is excluded.":"Different gaps. This row counts.";
    }else note="Choose gaps from 1 to "+units+".";
    total=apart;
    reason.push(n+"!-2\\times "+(n-1)+"!",(n-2)+"!\\times "+(n-1)+"\\times "+(n-2));
  }else{
    label=pairRules[x];
    row=["ABCD","CABD","ACDB","ACBD"][y]+pool.slice(4);
    note=focus.includes(y)?"This example counts.":"This example is excluded.";
    total=focus.reduce((sum,i)=>sum+cells[i],0);
    reason.push("2^2\\times "+(n-2)+"!="+both);
    if(x)reason.push("2\\times "+(n-1)+"!-"+both+"="+one);
    if(x===2)reason.push("2\\times "+one);
    if(x===4)reason.push(both+"+2\\times "+one);
    if(x===3)reason.push(n+"!-"+both+"-2\\times "+one);
  }
  const report=note+" Total = "+total+".";
  return {model,n,x,y,z,mode,pins,bundle,distance,spaces,pairs,pool,rest,label,place,word,units,internal,
    row,note,all,together,apart,bars,cells,focus,total,reason,report};
}

export const amArrangementsLabs:Record<AmArrangementsModel,Activity>={
  amRowPins:{
    title:"Reserve the places first",fields:[size,field("Rule",5),field("Example",11),view],
    guide:["Predict the free places once the named cards are fixed.",
      "Compare a specified end with either end. Step through different examples of legal rows.",
      "Why can you double the count for either end? What happens with two cards and A inside?"],
    result:v=>arrangementExperiment("amRowPins",v).report
  },
  amRowBundle:{
    title:"Pack and open a block",fields:[size,field("Block size",4,2),field("Shift",6),field("Free order",1),field("Inner example",23),view],
    guide:["The first letters of the alphabet must be together. Count the units after packing them.",
      "Move the block past the other cards. Allow any internal order and change it without moving the block.",
      "Why does a block of three contribute six internal orders when its order is free?"],
    result:v=>arrangementExperiment("amRowBundle",v).report
  },
  amRowDistance:{
    title:"Measure the space between A and B",fields:[size,field("Cards between",6),field("Shift",6),field("Direction",2),view],
    guide:["Predict how many positions the left member of the pair can occupy.",
      "Shift the pair along the row. Reverse A and B, then require A first. Compare the counts and the shapes of the bars.",
      "Why does every extra card between A and B remove one starting position?"],
    result:v=>arrangementExperiment("amRowDistance",v).report
  },
  amRowSpaces:{
    title:"Keep A and B apart",fields:[size,field("Gap for A",7,1),field("Gap for B",7,1),view],
    guide:["Arrange the other cards first. Include both end gaps in your count.",
      "Move A and B between gaps. Check which rows fail, then use a different gap for B.",
      "How does the gap count confirm the result found by subtracting adjacent rows?"],
    result:v=>arrangementExperiment("amRowSpaces",v).report
  },
  amRowPairs:{
    title:"Test two pairs of neighbours",fields:[field("Cards",8,4),field("Rule",4),field("Example",3),view],
    guide:["AB means A and B together in either order. CD works the same way.",
      "Try a sample row from each cell. Compare the cells for both pairs and for exactly one pair.",
      "Why must you remove the rows with both pairs together from each single-pair count?"],
    result:v=>arrangementExperiment("amRowPairs",v).report
  }
};
export const isAmArrangementsModel=(key:string):key is AmArrangementsModel=>Object.hasOwn(amArrangementsLabs,key);
