import type {Activity} from "./public-activities";

export const arrowSets=[
  [[0],[1],[2],[3]],[[1],[1],[1],[1]],[[0],[1,2],[2],[3]],[[0],[0],[],[2]],[[3],[2],[1],[0]],[[2],[1],[1],[2]]
];
export function inspectMap(id:number){
  const rows=arrowSets[id-1],bad=rows.findIndex(r=>r.length!==1);
  return bad===-1?"Function · one output for each input":"Input "+(bad+1)+" has "+rows[bad].length+" outputs";
}
export function runStages([x,a,b,c]:number[]){
  const first=x+a,second=first*b;
  return [x,first,second,second+c];
}
export function undoStages(y:number,a:number,b:number,c:number){
  const first=y-c,second=first/b;
  return [y,first,second,second-a];
}
export function compareOffers([x,k,b]:number[]){
  const a=x*k,other=x+b;
  return {a,other,lead:Math.abs(a-other)};
}
export type SimpleFunctionsModel="s7ArrowSets"|"s7RunStages"|"s7CompareOffers";
export const simpleFunctionsLabs:Record<SimpleFunctionsModel,Activity>={
  s7ArrowSets:{title:"Check one input at a time",
    fields:[["Diagram",1,6,1],["Focus input",1,4,1],["Emphasise its arrows",0,1,1]],
    guide:["Read from left to right. Each listed input must lead to exactly one value on the right.",
      "Highlight the arrows from each input in turn. Try diagrams where two inputs share an output and where one input has two arrows.",
      "Can a function send all four inputs to one output? Can a listed input be left without any arrow?"],
    result:([id])=>inspectMap(id)},
  s7RunStages:{title:"Build a reversible machine",
    fields:[["Input",-30,30,1],["Add first",-12,12,1],["Multiply by",1,10,1],["Add last",-20,20,1],["Work backwards",0,1,1],["Show working",0,1,1]],
    guide:["Use a negative addition to subtract. Set either addition to zero or the multiplier to one to skip that operation.",
      "Choose an input. Record the output. Work backwards from that output using the opposite operations in reverse order. Reveal the intermediate values.",
      "Change just the input by one. What always happens to the output when the other settings stay fixed?"],
    result:v=>{const row=runStages(v);return (v[4]?[...row].reverse():row).join(" → ");}},
  s7CompareOffers:{title:"Two rules for the same input",
    fields:[["Input x",0,40,1],["Multiplier for A",1,10,1],["Fixed addition for B",0,30,1],["Show values",0,1,1]],
    guide:["Rule A multiplies x. Rule B adds a fixed amount to x. Predict which gives more for a small input.",
      "Test successive inputs. Compare both outputs using a single scale. Try to find an input for which the two outputs agree.",
      "Do they have to meet at a whole input? Compare the change in each output when x increases by one."],
    result:v=>{const {a,other,lead}=compareOffers(v);return "A "+a+" · B "+other+" · difference "+lead;}}
};
export const isSimpleFunctionsModel=(m:string):m is SimpleFunctionsModel=>Object.hasOwn(simpleFunctionsLabs,m);
