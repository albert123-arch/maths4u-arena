import type {Activity} from "./public-activities";

export function stepRow([first,step]:number[],length=6){
  return Array.from({length},(_,i)=>first+i*step);
}
export function cardSteps([x,f,k,inside]:number[]){
  const middle=inside?x+k:x*f;
  return {middle,last:inside?middle*f:middle+k};
}
export function addPair([a,b]:number[]){
  const terms=[a,b];
  while(terms.length<10)terms.push(terms.at(-2)!+terms.at(-1)!);
  return terms;
}
export const petals=[[3,5],[5,8],[8,13],[13,21]];
export function twoRules([a,f]:number[]){
  const jump=a*(f-1),add=stepRow([a,jump],5),multiply=add.map((_,i)=>a*f**i||0);
  return {jump,add,multiply};
}
export function finalTerm([first,step,count]:number[]){
  return {last:first+(count-1)*step,next:first+count*step};
}
export type GeneratingSequencesOneModel="s7TermTrace"|"s7CardMachine"|"s7SeedSearch"|"s7SpiralRing"|"s7SplitRules"|"s7Stop";
export const generatingSequencesOneLabs:Record<GeneratingSequencesOneModel,Activity>={
  s7TermTrace:{title:"Find the hidden term",
    fields:[["First term",-100,100,1],["Step",-30,30,1],["Hidden position",1,6,1],["Reveal",0,1,1]],
    guide:["Read the terms from left to right. Use any two visible neighbours to work out the signed step.",
      "Predict the missing term. Reveal it and check both neighbouring jumps. Move the gap to the start or the end.",
      "What operation takes you one term backwards when the forward step is negative?"],
    result:v=>"Position "+v[2]+" · term "+stepRow(v)[v[2]-1]+" · step "+v[1]},
  s7CardMachine:{title:"Which operation comes first?",
    fields:[["Card",-30,30,1],["Multiplier",-9,9,1],["Amount added",-30,30,1],["Add before multiplying",0,1,1],["Show working",0,1,1]],
    guide:["The starting card goes into the first box. The result of that box goes into the next one.",
      "Predict the middle and final numbers. Change the order of the operations, keeping all three input values fixed.",
      "What happens when the multiplier is one? Can the two orders agree with any other multiplier?"],
    result:v=>{const {middle,last}=cardSteps(v);return "Middle "+middle+" · output "+last;}},
  s7SeedSearch:{title:"Search for a tenth term",
    fields:[["First digit",0,9,1],["Second digit",0,9,1],["Target",1,500,1],["Terms shown",2,10,1]],
    guide:["Choose the first two terms. Each new term is the sum of the last two. Record the target and your starting pair.",
      "Reveal one term at a time. Change just one starting digit by one. Record the effect at position ten. Use this change to guide your next trial.",
      "Why does increasing the second digit have a bigger effect at position ten than increasing the first digit?"],
    result:v=>{const n=addPair(v)[9];return "Tenth term "+n+" · "+(n===v[2]?"on target":Math.abs(n-v[2])+(n>v[2]?" above":" below"));}},
  s7SpiralRing:{title:"Count two families of spirals",
    fields:[["Design",1,4,1],["Show both or one family",0,2,1],["Mark the outer ends",0,1,1]],
    guide:["Each curve in this drawn pattern meets the outside circle once. The two families curve in opposite directions.",
      "Isolate each family and count its ends. Compare the pair of counts with the next design. Predict the following pair before changing designs.",
      "Describe exactly which count stays and which is replaced by a sum. Does every spiral drawing have to follow this rule?"],
    result:([i])=>{const [a,b]=petals[i-1];return "First "+a+" · second "+b+" · next count "+(a+b);}},
  s7SplitRules:{title:"Same pair, different futures",
    fields:[["First term",-8,8,1],["Multiplier",-3,4,1],["Terms shown",2,5,1]],
    guide:["The two rows begin with the same numbers. Use a constant addition for the upper row and a constant multiplication for the lower row.",
      "Predict both third terms. Extend both rows to test your prediction. Try a negative starting value.",
      "Can both lists stay identical? Give an example and explain whether two terms usually force one way to continue."],
    result:v=>{const {add,multiply}=twoRules(v);return "Third terms "+add[2]+" and "+multiply[2]+" · fifth terms "+add[4]+" and "+multiply[4];}},
  s7Stop:{title:"Keep or reject the next step",
    fields:[["Start",-60,60,1],["Step",-20,20,1],["Terms kept",1,15,1]],
    guide:["Read the boundary in the question. The dashed box is a trial term outside the selected list.",
      "Increase the number of kept terms until the next value would break the rule. Check whether a value exactly on the boundary is allowed.",
      "Why do you make one fewer jump than the number of terms you keep?"],
    result:v=>{const {last,next}=finalTerm(v);return "Kept "+v[2]+" · last "+last+" · trial "+next;}}
};
export const isGeneratingSequencesOneModel=(m:string):m is GeneratingSequencesOneModel=>Object.hasOwn(generatingSequencesOneLabs,m);
