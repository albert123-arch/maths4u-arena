import type {Activity} from "./public-activities";

export function contextRows([x,k,scale]:number[]){
  return [x-1,x,x+1].map(input=>({input,output:scale?k*input:input+k}));
}
export function sideRule([x,n,mode]:number[]){
  const other=mode===1?x+n:mode===2?x*n:n;
  return {other,area:x*other,perimeter:2*(x+other)};
}
export const stories=[[0,2,4,4,4,2,0],[6,5,4,3,2,1,0],[0,1,2,3,4,5,6],[1,1,2,2,3,3,4]];
export type ContextFunctionsModel="s7TracePoint"|"s7RateOrGap"|"s7SideRule"|"s7VariableStory";
export const contextFunctionsLabs:Record<ContextFunctionsModel,Activity>={
  s7TracePoint:{title:"Two moves from the origin",
    fields:[["Across x",-5,5,1],["Up or down y",-5,5,1],["Trace both moves",0,1,1]],
    guide:["Count whole intervals from zero. A negative first coordinate takes you left. A negative second coordinate takes you down.",
      "Place a point in each quarter of the grid. Turn on the path and follow the two moves. Make one coordinate zero.",
      "Keep the first coordinate fixed while changing the second. What line do all the points lie on? What if you fix the second instead?"],
    result:([x,y])=>"("+x+", "+y+") · "+(!x&&!y?"origin":!x?"y-axis":!y?"x-axis":"off both axes")},
  s7RateOrGap:{title:"A fixed gap or a fixed rate?",
    fields:[["Middle input",-15,50,1],["Number used in the rule",-12,20,1],["Add (0) or multiply (1)",0,1,1],["Show the middle output",0,1,1]],
    guide:["The three rows have consecutive inputs. Test a guess for the missing output before revealing it.",
      "Swap addition for multiplication without changing the number in the rule. Try a zero input, then a negative one if the context permits.",
      "When the input increases by one, what change always happens to the output for each rule? How could you test a rule with a new pair?"],
    result:v=>{const [a,b]=contextRows(v);return "Output "+b.output+" · step "+(b.output-a.output);}},
  s7SideRule:{title:"How does the other side change?",
    fields:[["Width x",1,16,1],["Fixed number",1,10,1],["Fixed side, add or multiply",0,2,1],["Trace perimeter",0,1,1]],
    guide:["The width is x. The length may be fixed, a fixed amount more, or a fixed number of times the width.",
      "Predict the length for a chosen width. Trace all four sides. Now increase the width by one and compare both dimensions.",
      "Which choice gives a constant difference between length and width? Which gives a constant ratio? Can both rules produce the same dimensions for a single width?"],
    result:v=>{const r=sideRule(v);return "Length "+r.other+" · perimeter "+r.perimeter+" · area "+r.area;}},
  s7VariableStory:{title:"Find a story for the axes",
    fields:[["Graph",1,4,1],["Input",0,6,1],["Trace a reading",0,1,1]],
    guide:["Read the horizontal coordinate first. Think about what each unit might represent.",
      "Move from left to right. Explain when the height rises, stays constant or falls. Test a possible story at two different inputs.",
      "Which stories need a graph that never goes down? Which could finish at zero? Give one example of a pair of labels that would be impossible."],
    result:([g,i])=>"Input "+i+" · output "+stories[g-1][i]}
};
export const isContextFunctionsModel=(m:string):m is ContextFunctionsModel=>Object.hasOwn(contextFunctionsLabs,m);
