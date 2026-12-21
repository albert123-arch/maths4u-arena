import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type SimplifyingModel="termMatch"|"zeroPairs"|"termLanes"|"squareLane"|"edgeSum"|"multiplyTiles"|"factorStack"|"letterBox"|"reduceTerm"|"splitTerms"|"missingPoint";
const signed=(label:string):Limit=>[label,-12,12,1];
const side=(label:string):Limit=>[label,1,9,1];
const index=(label:string):Limit=>[label,0,3,1];
const superscript=(n:number)=>["","","²","³","⁴","⁵","⁶"][n];
export const factor=(n:number,letter="x")=>n?letter+superscript(n):"";
export function unitTerm(n:number,suffix:string){
  return n===0?"0":(n<0?"−":"")+(Math.abs(n)===1&&suffix?"":Math.abs(n))+suffix;
}
export function combine(numbers:number[],names:string[]){
  return numbers.map((n,i)=>n?(n>0?"+":"")+unitTerm(n,names[i]):"").join("").replace(/^\+/,"")||"0";
}
export const termKinds=["1","x","y","x²","xy","yx","y²","x²y","xy²","yx²"];
export const matched=(a:number,b:number)=>termKinds[a].replace("yx²","x²y").replace("yx","xy")===termKinds[b].replace("yx²","x²y").replace("yx","xy");
export function reduceNumbers(a:number,b:number){
  let m=Math.abs(a),n=Math.abs(b);
  while(n)[m,n]=[n,m%n];
  return [a/(m||1)*Math.sign(b),Math.abs(b)/(m||1),m];
}
export function quotient([a,b,m,n]:number[]){
  if(!b)return "No value · zero denominator";
  const [p,q,g]=reduceNumbers(a,b);
  const top=unitTerm(p,factor(Math.max(0,m-n)));
  const bottom=unitTerm(q,factor(Math.max(0,n-m)));
  const value=!a?"0":bottom==="1"?top:top+" / ("+bottom+")";
  return "Common factor "+unitTerm(g,factor(Math.min(m,n)))+" · "+value+(n?" · x ≠ 0":" · all real x");
}
export const simplifyingLabs:Record<SimplifyingModel,Activity>={
  termMatch:{
    title:"Match the letter parts",fields:[["Left card",1,10,1],["Right card",1,10,1]],
    guide:["Will swapping x and y change the product?","Try xy with yx. Then compare x²y with xy².","Describe a test that works regardless of the coefficients."],
    result:([a,b])=>matched(a-1,b-1)?"Like terms · every power matches":"Unlike terms · compare the powers of x and y"
  },
  zeroPairs:{
    title:"Build zero pairs",fields:[signed("First group"),signed("Second group"),signed("Third group")],
    guide:["Which sign will survive?","Change a group by one. Pair a positive x with a negative x until one colour runs out.","Why can a pair disappear without changing the sum?"],
    result:v=>"Pairs "+Math.min(v.reduce((a,b)=>a+Math.max(0,b),0),-v.reduce((a,b)=>a+Math.min(0,b),0))+" · net "+unitTerm(v[0]+v[1]+v[2],"x")
  },
  termLanes:{
    title:"Sort by letter",fields:[signed("First x"),signed("First y"),signed("Second x"),signed("Second y")],
    guide:["Can the x terms cancel while the y terms stay?","Make one column sum to zero. Exchange both pairs of coefficients.","Why does the order of the groups make no difference?"],
    result:([a,b,c,d])=>"Collected · "+combine([a+c,b+d],["x","y"])
  },
  squareLane:{
    title:"Square, strip and unit",fields:[signed("Squares"),signed("Strips"),signed("Units"),["Test x",1,6,1]],
    guide:["At what positive x will a square and a strip have equal area?","Compare x = 1 and x = 3. Give the square and strip opposite signs.","Why does agreement at one input fail to prove an identity?"],
    result:([a,b,c,x])=>combine([a,b,c],["x²","x",""])+" at x = "+x+" gives "+(a*x*x+b*x+c)
  },
  edgeSum:{
    title:"Measure a frame",fields:[side("Length · x copies"),side("Width · x copies"),["Extra on each width",0,8,1],side("Test x")],
    guide:["Which lengths occur twice?","Change x while keeping the extra piece fixed. Then change the extra piece only.","How do you recognise the fixed part in the perimeter?"],
    result:([a,b,c,x])=>"Perimeter "+combine([2*(a+b),2*c],["x",""])+" · at x = "+x+" the length is "+(2*((a+b)*x+c))
  },
  multiplyTiles:{
    title:"Signs and a product grid",fields:[signed("First coefficient"),signed("Second coefficient")],
    guide:["Predict the sign of the product.","Reverse one sign, then reverse both. Compare the arrays.","Which change affects the size? Which affects only the sign?"],
    result:([a,b])=>"Product "+unitTerm(a*b,"xy")+" · "+Math.abs(a*b)+" cells"
  },
  factorStack:{
    title:"Make a chain of factors",fields:[index("First x power"),index("First y power"),index("Second x power"),index("Second y power")],
    guide:["How many copies of x and y will there be?","Transfer one x from one factor to the other. A zero count means no copies.","Why does each letter need its own count?"],
    result:([a,b,c,d])=>"Product "+(factor(a+c)+factor(b+d,"y")||"1")+" · x copies "+(a+c)+" · y copies "+(b+d)
  },
  letterBox:{
    title:"Rectangle of strips",fields:[side("Columns"),side("Rows"),side("Test x"),side("Test y")],
    guide:["What is the area of one cell?","Double x and watch the column widths. Then double y.","Why is the area measured in copies of xy?"],
    result:([a,b,x,y])=>"Area "+unitTerm(a*b,"xy")+" · at these lengths "+(a*b*x*y)+" square units"
  },
  reduceTerm:{
    title:"Cross out common factors",fields:[signed("Top number"),signed("Bottom number"),index("Top x power"),index("Bottom x power")],
    guide:["Which factors occur on both sides of the bar?","Remove pairs of x. Try a larger bottom power and then a zero denominator.","Why must the original denominator be checked before cancelling?"],
    result:quotient
  },
  splitTerms:{
    title:"Divide each term",fields:[signed("First multiplier"),signed("Second multiplier"),side("Common factor")],
    guide:["Which parts will still contain x?","Vary the common factor. Check the two smaller divisions separately.","Why must the whole numerator be divided?"],
    result:([a,b])=>"After division "+combine([a,b],["x",""])+" · x ≠ 0"
  },
  missingPoint:{
    title:"Follow the excluded point",fields:[signed("Multiplier"),["Excluded x",-5,5,1],["Test x",-6,6,1]],
    guide:["Where will the denominator vanish?","Move the test point onto the ring, then one step beyond.","Which condition must travel with the shorter formula?"],
    result:([a,b,c])=>b===c?"No value · original denominator is zero":"Value "+a+" · x ≠ "+b
  }
};
export const isSimplifyingModel=(model:string):model is SimplifyingModel=>Object.hasOwn(simplifyingLabs,model);
