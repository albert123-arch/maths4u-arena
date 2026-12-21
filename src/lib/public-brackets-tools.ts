import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {combine,unitTerm} from "./public-simplifying-tools";

export type BracketsModel="distribute"|"cutStrip"|"letterSpread"|"threeTerms"|"joinRows"|"expandGrid"|"testIdentity"|"pairVariables"|"chainBrackets";
const number=(title:string):Limit=>[title,-12,12,1];
const select=(max:number):Limit=>["Trace product",1,max,1];
const gridFields=(part:string):Limit[]=>[number("First x coefficient"),number("First "+part),number("Second x coefficient"),number("Second "+part),select(4)];
export const linear=(a:number,b:number,end="")=>combine([a,b],["x",end]);
export const expanded=([a,b,c,d]:number[],pair=false)=>combine([a*c,a*d+b*c,b*d],pair?["x²","xy","y²"]:["x²","x",""]);
export const cubic=([a,b,c]:number[])=>combine([1,a+b+c,a*b+(a+b)*c,a*b*c],["x³","x²","x",""]);
export const difference=([a,b,c,x]:number[])=>[(x+a)*(x+b),x*x+c*x+a*b];
export const bracketsLabs:Record<BracketsModel,Activity>={
  distribute:{
    title:"Trace both products",fields:[number("Outside"),number("Copies of x"),number("Constant"),select(2)],
    guide:["Which term gets the outside factor?","Trace each product. Then change the sign of the outside number.","Explain why the signs of both products change when neither is zero."],
    result:([k,a,b])=>"Expanded · "+linear(k*a,k*b)
  },
  cutStrip:{
    title:"Extend or trim a strip",fields:[["Height",1,9,1],["Test x",6,16,1],["Change in width",-5,9,1]],
    guide:["Where will the extra area appear?","Change the width by a positive amount, then a negative amount. Compare the shaded strips.","How does distributing the height divide the area calculation into two pieces?"],
    result:([h,x,b])=>"Area "+linear(h,h*b)+" · "+h*x+(b<0?" − ":" + ")+Math.abs(h*b)+" = "+h*(x+b)+" square units"
  },
  letterSpread:{
    title:"Send an x to each term",fields:[number("Outside x coefficient"),number("Inside x coefficient"),number("Second coefficient"),["Use y · 0 no, 1 yes",0,1,1],select(2)],
    guide:["Which product will be a square?","Switch the second term between a constant and a multiple of y. Trace each product.","Why can a new power of x appear in just one term?"],
    result:([k,a,b,useY])=>"Expanded · "+combine([k*a,k*b],["x²",useY?"xy":"x"])
  },
  threeTerms:{
    title:"Three paths from one factor",fields:[number("Outside"),number("Copies of x"),number("Copies of y"),number("Constant"),select(3)],
    guide:["How many products must you include?","Trace all three. Make the outer factor −1 and vary one inner sign.","How can you check that no term was skipped?"],
    result:([k,a,b,c])=>"Expanded · "+combine([k*a,k*b,k*c],["x","y",""])
  },
  joinRows:{
    title:"Line up the terms",fields:[number("First outside"),number("First constant"),number("Second outside"),number("Second constant")],
    guide:["Can the x terms disappear?","Make the outside factors opposites. Try different constants, then equal ones.","Which two products control the constant term?"],
    result:([a,b,c,d])=>"Collected · "+linear(a+c,a*b+c*d)
  },
  expandGrid:{
    title:"Four products in a grid",fields:gridFields("constant"),
    guide:["Which two cells will give like terms?","Select each cell, then make the constants opposites and both x coefficients 1.","Why do the two linear products sometimes cancel?"],
    result:v=>"Expanded · "+expanded(v)
  },
  testIdentity:{
    title:"Look for a counterexample",fields:[number("First constant"),number("Second constant"),number("Claimed x coefficient"),["Test x",-6,6,1]],
    guide:["Can a false expansion pass a test at zero?","Set x to zero and change the claimed coefficient. Now test x = 1 or −1.","How can expanding the product settle the question for every x?"],
    result:v=>{
      const [left,right]=difference(v);
      return "Product "+left+" · claim "+right+" · "+(left!==right?"counterexample":v[0]+v[1]===v[2]?"all coefficients agree":"same here only");
    }
  },
  pairVariables:{
    title:"Products of x and y",fields:gridFields("y coefficient"),
    guide:["Which cell gives a y square?","Trace both mixed products. Reverse the sign of just one y coefficient.","Explain how the two mixed products build the xy coefficient."],
    result:v=>"Expanded · "+expanded(v,true)
  },
  chainBrackets:{
    title:"Add a third bracket",fields:[number("First constant"),number("Second constant"),number("Third constant"),select(6)],
    guide:["What will the highest power be?","Trace the six products after expanding the first pair. Try zero for the third constant.","Which cells combine to make each power of x?"],
    result:v=>"Expanded · "+cubic(v)
  }
};
export const isBracketsModel=(m:string):m is BracketsModel=>Object.hasOwn(bracketsLabs,m);
export {unitTerm};
