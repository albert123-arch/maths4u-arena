import {frequencyPlot,goodness,sum,verdict} from "./public-fs-chi";

// Combine the same consecutive groups in both columns. All inputs retain
// calculation precision. Round only the values presented in the table.
export function combine(o:number[],e:number[],sizes:number[],names:string[],fitted=0){
  if(sum(sizes)!==o.length||e.length!==o.length||names.length!==sizes.length||
    !sizes.every(v=>Number.isInteger(v)&&v>0))throw new RangeError("Partition every category once.");
  let start=0;
  const O:number[]=[],E:number[]=[];
  for(const length of sizes){
    O.push(sum(o.slice(start,start+length)));
    E.push(sum(e.slice(start,start+length)));
    start+=length;
  }
  const test=goodness(O,E,fitted);
  const result=test.small?"Expected count below 5. Combine before testing.":
    test.df<=0?"No positive degrees of freedom. Do not test.":verdict(test.stat,test.df);
  return {...test,result,plot:frequencyPlot(O,E,names)};
}
