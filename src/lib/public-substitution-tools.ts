import type {Activity} from "./public-activities";
export type SubstitutionModel="plugIn"|"quadInput"|"twoInputs"|"fence"|"triangleSides"|"valueTable"|"excluded"|"trapeziumArea"|"unitBill"|"cancelRatio";
export const substituteNumber=(x:number)=>x<0?"("+x+")":String(x);
export const plugProduct=(x:number,k:number)=>Math.round(4*x)*Math.round(10*k)/40;
export const plugValue=(x:number,k:number,b:number)=>(Math.round(4*x)*Math.round(10*k)+Math.round(b*40))/40;
export const quadratic=([x,a,b,c]:number[])=>a*x*x+b*x+c;
export const sideLengths=([x,k,b,c]:number[])=>[k*x+b,x+c];
export const triangleOK=([a,b,c]:number[])=>a+b>c&&a+c>b&&b+c>a;
export const entries=([x,a,b,c]:number[])=>Array.from({length:5},(_,i)=>{
  const t=x+i-2;
  return [t,quadratic([t,a,b,c])];
});
const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
export function reciprocalValue(n:number,d:number){
  if(!d)return "No value";
  const factor=gcd(Math.abs(n),Math.abs(d))*Math.sign(d);
  return n/factor+(d/factor===1?"":"/"+(d/factor));
}
export const bill=([count,price,fee]:number[])=>(count*Math.round(price*100)+Math.round(fee*100))/100;
export const substitutionLabs:Record<SubstitutionModel,Activity>={
  plugIn:{
    title:"Replace the whole input",fields:[["Input x",-20,20,0.25],["Coefficient",-12,12,0.1],["Constant",-50,50,0.25]],
    guide:["Where must the complete value of x go?","Move the input through zero. Try a negative coefficient with a negative input and watch the product.","If x increases by one, which part controls the change in output?"],
    result:([x,k,b])=>"Product "+plugProduct(x,k)+" · Output "+plugValue(x,k,b)+"."
  },
  quadInput:{
    title:"Use the same input twice",fields:[["Input x",-12,12,0.5],["Square factor",-6,6,1],["Linear factor",-16,16,1],["Constant",-40,40,1]],
    guide:["Which term changes sign when x is replaced by its opposite?","Follow both branches using the same value. Compare equal positive and negative inputs.","When will opposite inputs give the same result?"],
    result:v=>"Square "+v[0]**2+" · Square term "+v[1]*v[0]**2+" · Linear term "+v[2]*v[0]+" · Output "+quadratic(v)+"."
  },
  twoInputs:{
    title:"Two independent values",fields:[["Value A",-20,20,0.5],["Value B",-20,20,0.5],["Factor A",-15,15,1],["Factor B",-15,15,1]],
    guide:["Which coefficient belongs to which input?","Match the first letter to input A and the second to B. Swap their values without moving the coefficients.","What happens to the sum when the two coefficients match?"],
    result:([a,b,k,m])=>"First term "+k*a+" · Second term "+m*b+" · Total "+(k*a+m*b)+"."
  },
  fence:{
    title:"Trace a rectangular boundary",fields:[["Input x",0.5,15,0.5],["Length factor",1,5,1],["Length extra",0,12,0.5],["Width extra",0,12,0.5]],
    guide:["Which two side lengths must be found first?","The length is a multiple of x plus an extra amount. The width is x plus its own extra. Trace both pairs of sides.","If x increases by one, by how much does the perimeter increase?"],
    result:v=>{
      const [l,w]=sideLengths(v);
      return "Length "+l+" · Width "+w+" · Perimeter "+2*(l+w)+" units.";
    }
  },
  triangleSides:{
    title:"Will the sides meet?",fields:[["Side A",1,30,0.5],["Side B",1,30,0.5],["Side C",1,30,0.5]],
    guide:["Can the three lengths enclose a triangle?","Enter the lengths after substitution. Lengthen the longest side until the shape collapses.","Why must two shorter lengths add to more than the longest one?"],
    result:v=>triangleOK(v)?"Perimeter "+v.reduce((s,x)=>s+x,0)+" units.":"No triangle. The two shorter sides must add to more than the longest."
  },
  valueTable:{
    title:"Five inputs, one rule",fields:[["Centre x",-8,8,1],["Square factor",-3,3,1],["Linear factor",-10,10,1],["Constant",-20,20,1]],
    guide:["Where does one input appear on the graph?","Tap an entry to follow a row from input to output. Try a zero square factor and compare consecutive differences.","How can a table expose a sign error?"],
    result:v=>"Outputs in order · "+entries(v).map(row=>row[1]).join(", ")+"."
  },
  excluded:{
    title:"Test the divisor",fields:[["Input x",-12,12,1],["Subtract",-10,10,1],["Numerator",-24,24,1]],
    guide:["Which input makes the bottom zero?","Evaluate the denominator before dividing. Move x to either side of the excluded value. Try zero as a numerator.","How is a zero numerator different from a zero denominator?"],
    result:([x,b,n])=>"Divisor "+(x-b)+" · "+(x===b?"No value. Division by zero has no defined result.":"Quotient "+reciprocalValue(n,x-b)+".")
  },
  cancelRatio:{
    title:"A common factor",fields:[["Input x",-12,12,1],["Subtract",-10,10,1],["Multiplier",-10,10,1]],
    guide:["When is it safe to cancel?","Move the input towards the marked hole. The top and bottom share a factor. Try setting that factor equal to zero.","Why does a simplified rule still need its original restriction?"],
    result:([x,b,k])=>x===b?"Both parts are zero. No value.":"Common factor "+(x-b)+" · Quotient "+k+"."
  },
  trapeziumArea:{
    title:"Use the perpendicular height",fields:[["Base a",1,24,0.5],["Base b",1,24,0.5],["Height",1,14,0.5]],
    guide:["Which two lengths are parallel?","Change the perpendicular height. Exchange the two bases and compare areas. Double one base and then try doubling only the height.","Why does the area use the mean of the two bases?"],
    result:([a,b,h])=>"Mean base "+(a+b)/2+" · Area "+((a+b)*h/2)+" square units."
  },
  unitBill:{
    title:"Trace an invoice",fields:[["Quantity",0,40,1],["Unit price",0.01,30,0.01],["Fixed charge",0,50,0.01]],
    guide:["Which amount is paid once?","Keep two inputs fixed and change the other. Compare an order for zero units with one for ten units.","Why is the change in cost independent of the fixed charge?"],
    result:v=>"Subtotal $"+bill([v[0],v[1],0]).toFixed(2)+" · Bill $"+bill(v).toFixed(2)+"."
  }
};
export const isSubstitutionModel=(m:string):m is SubstitutionModel=>Object.hasOwn(substitutionLabs,m);
