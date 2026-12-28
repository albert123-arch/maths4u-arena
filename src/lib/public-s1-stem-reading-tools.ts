import type {Activity} from "./public-activities";

export type S1StemReadingModel="s1Variable"|"s1ReadLeaf"|"s1OrderLeaf"|"s1HalfRanks"|"s1TailChange";
const samples=[
  [22,14,40,18,14,42,47,29,10,22],
  [28,25,24,19,23,12,27,21,30,38],
  [31,44,17,31,39,37,10,38,27,12]
];

// Rank pairs coincide when a median is a single observation.
export function rankSummary(values:number[]){
  const data=values.toSorted((a,b)=>a-b),n=data.length,h=Math.max(1,Math.floor(n/2));
  const middle=(offset:number,size:number)=>{
    const i=offset+Math.floor((size-1)/2),j=offset+Math.floor(size/2);
    return {i,j,value:(data[i]+data[j])/2};
  };
  const low=middle(0,h),centre=middle(0,n),high=middle(n-h,h);
  return {data,n,h,low,centre,high,range:data[n-1]-data[0],iqr:high.value-low.value};
}
export function stemReading(model:S1StemReadingModel,[step,k,c,view]:number[]){
  const type=model==="s1Variable",reading=model==="s1ReadLeaf",build=model==="s1OrderLeaf",
    rank=model==="s1HalfRanks",tail=model==="s1TailChange";
  const raw=samples[k-1],count=build?step:rank||tail?c:10;
  const entries=raw.slice(0,count);
  if(tail)entries[count-1]=step;
  const {data,n,h,low,centre,high,range,iqr}=rankSummary(entries);
  const split=build&&c===1,unit=reading&&c===1?10:1;
  const selected=reading?data[step-1]:build?raw[step-1]:0;
  const row=(v:number)=>Math.floor(v/(split?5:10));
  const rows=Array.from({length:split?8:4},(_,i)=>{
    const key=row(10)+i;
    const leaves=data.filter(v=>row(v)===key);
    return {label:split?Math.floor(key/2)+(key%2?" H":" L"):String(key),
      leaves:leaves.map(v=>v%10),offset:data.filter(v=>row(v)<key).length};
  });
  const focus=rank?[low,centre,high][step-1]:centre;
  const rankText=focus.i===focus.j?"Rank "+(focus.i+1):"Ranks "+(focus.i+1)+" and "+(focus.j+1);
  const name=["Q₁","Median","Q₃"][rank?step-1:1];
  const summary="Q₁ = "+low.value+". Median = "+centre.value+". Q₃ = "+high.value+". IQR = "+iqr+".";
  const scale=unit===10?"2 | 3 means 2.3 s":"2 | 3 means 23 s";
  const digit=k===1?step+10:step,precision=c?10:1;
  const measured=(100+step*7)/10+0.03;
  const round=Math.round(measured*precision)/precision;
  const window=[round-0.5/precision,round+0.5/precision].map(x=>+x.toFixed(2));
  const recorded=k===3?round.toFixed(c)+" s":String(digit);
  const title=type?["Locker identifier","Objects in a locker","Time to open a locker"][k-1]:
    reading?"Follow one ordered leaf":build?"Insert a new observation":rank?"Where does each half begin?":"Replace the final reading";
  const caption=type?"Reading "+step:reading?"Rank "+step+" of 10":build?"Readings used · "+n:
    rank?"Locate "+name:"Replacement · "+step;
  const kind=["Categorical","Discrete","Continuous"][k-1];
  const report=type?kind+". "+(k===1?"The number labels a locker.":k===2?"The count is exact.":
    window[0]+" ≤ time < "+window[1]+" seconds."):
    reading?"Rank "+step+" gives "+selected/unit+" s. Range = "+(range/unit)+" s.":
    build?"Inserted "+selected+" s. "+n+" leaves. "+rows.filter(r=>!r.leaves.length).length+" empty rows.":
    rank?rankText+". "+summary:summary+" Range = "+range+".";
  const formula=type?k===3?window[0]+"\\le t<"+window[1]:k===2?"n\\in\\{0,1,2,\\ldots\\}":"\\text{ID }"+digit:
    reading||build?"("+Math.floor(selected/10)+"\\times 10+"+selected%10+")"+(unit===10?"\\div10":"")+"="+selected/unit:
    rank?(focus.i===focus.j?"x_{"+(focus.i+1)+"}":"\\dfrac{"+data[focus.i]+"+"+data[focus.j]+"}{2}")+"="+focus.value:
    "\\mathrm{IQR}="+high.value+"-"+low.value+"="+iqr;
  const hint=type?"Ask what is counted or measured. A code just names the locker.":
    reading?"Count one position for each leaf, including any repeat. Check the unit in the key.":
    build?"Insert each leaf in order. L takes digits 0 to 4 and H takes 5 to 9.":
    "Use the first and last "+h+" observations for the two halves. A lone central observation belongs to neither half.";
  return {type,reading,build,rank,tail,step,k,c,view,title,caption,rows,raw,n,h,data,unit,split,selected,scale,
    focus,name,rankText,low,centre,high,iqr,range,measured,round,window,recorded,report,formula,hint};
}
function lab(title:string,model:S1StemReadingModel,main:Activity["fields"][number],option:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[main,[model==="s1Variable"?"Variable":"Sample",1,3,1],option,["View",0,2,1]],guide,result:v=>stemReading(model,v).report};
}
export const s1StemReadingLabs:Record<S1StemReadingModel,Activity>={
  s1Variable:lab("What does the number record?","s1Variable",["Reading",1,10,1],["Decimal places",0,1,1],[
    "Change the locker record from a code to a count.","Switch to elapsed time.","Change the precision of the clock and compare possible true times."
  ]),
  s1ReadLeaf:lab("Follow the key","s1ReadLeaf",["Rank",1,10,1],["Decimal places",0,1,1],[
    "Drag across all ten ranks.","Read a repeated leaf, then cross a gap.","Switch the key and predict the range."
  ]),
  s1OrderLeaf:lab("Build ordered rows","s1OrderLeaf",["Readings",1,10,1],["Split stems",0,1,1],[
    "Insert one reading at a time.","Keep every repeated leaf.","Try a split stem and trace the boundary between 4 and 5."
  ]),
  s1HalfRanks:lab("Find the middle ranks","s1HalfRanks",["Quartile",1,3,1],["Sample size",7,10,1],[
    "Choose a quartile.","Trace the marked observations in the ordered list.","Change sample size to test an even or odd half."
  ]),
  s1TailChange:lab("Move a single value","s1TailChange",["New reading",5,55,1],["Sample size",7,10,1],[
    "Replace the last raw reading and let it move through the ranks.","Compare range and IQR.","Find when a moving extreme stops affecting the quartiles."
  ])
};
export const isS1StemReadingModel=(key:string):key is S1StemReadingModel=>Object.hasOwn(s1StemReadingLabs,key);
