import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {notation,scientific,shiftPoint} from "./public-standard-tools";

export type CalculatorModel="calcScreen"|"calcEntry"|"calcGroup"|"calcResult"|"calcGuard";
export const display=(a:number,e:number,mode:number)=>mode?notation(a,e):a+" E"+(e<0?"−":"+")+String(Math.abs(e)).padStart(2,"0");
export function keyPower([,digit,minus,extra]:number[]){return (minus?-digit:digit)+extra;}
const scaled=(a:number)=>BigInt(Math.round(a*100));
type Rounded=ReturnType<typeof scientific>;
export const report=(r:Rounded)=>notation(r.coefficient,r.exponent);
export function compute([a,m,b,n,divide]:number[],figures=3){
  return divide?scientific(scaled(a),scaled(b),m-n,figures):scientific(scaled(a)*scaled(b),BigInt(10000),m+n,figures);
}
// In a left-to-right chain, the last power is multiplied in after division.
export function grouping([a,m,b,n,chain]:number[]){
  return scientific(scaled(a),scaled(b),chain?m+n:m-n,8);
}
export function compareRounding([a,b,c,n]:number[]){
  const numerator=BigInt(a),denominator=BigInt(b),multiplier=BigInt(c);
  const shortened=scientific(numerator,denominator,n,2);
  return {
    full:scientific(numerator,denominator,n,8),shortened,
    once:scientific(numerator*multiplier,denominator,n,3),
    twice:scientific(BigInt(shortened.coefficient.replace(".",""))*multiplier,BigInt(10),shortened.exponent,3)
  };
}
const digit:Limit=["Coefficient",1,9.99,.01],power:Limit=["Exponent",-9,9,1];
const pair:Limit[]=[["A",1,9.99,.01],["Power A",-9,9,1],["B",1,9.99,.01],["Power B",-9,9,1]];
export const calculatorLabs:Record<CalculatorModel,Activity>={
  calcScreen:{
    title:"Decode the display",fields:[digit,power,["Style",0,1,1]],
    guide:["Where does the coefficient end?","Choose a display style. Predict the ordinary decimal, then move the exponent through zero. Switch the style without changing the digits.","How can a positive number have a minus sign on its screen?"],
    result:([a,m,mode])=>display(a,m,mode)+" = "+shiftPoint(a,m)
  },
  calcEntry:{
    title:"Build the keystrokes",fields:[digit,["Digit",0,9,1],["Negative",0,1,1],["Extra ten",0,1,1]],
    guide:["Which keys already include the power of ten?","Set the coefficient, then use the sign and digit keys for the exponent. Try adding an extra factor of ten before EXP and compare the results.","Why can a wrong entry keep exactly the same significant digits?"],
    result:v=>display(v[0],keyPower(v),0)+" = "+shiftPoint(v[0],keyPower(v))+(v[3]?" · ten times the intended value":" · one power key")
  },
  calcGroup:{
    title:"Where does division end?",fields:[...pair,["Chain",0,1,1]],
    guide:["Which factors belong below the fraction bar?","Toggle between a complete divisor and a chain of multiplications and divisions. Keep both coefficients fixed and change the sign of the final exponent.","For which final exponent do the two entries agree?"],
    result:v=>(v[4]?"Chain":"Grouped divisor")+(grouping(v).approx?" ≈ ":" = ")+grouping(v).text
  },
  calcResult:{
    title:"Keep the displayed digits",fields:[...pair,["Divide",0,1,1]],
    guide:["Should the exponent increase or decrease?","Choose the operation. Estimate the size before reading the screen. Compare the longer display with the result to three significant figures.","Can rounding the coefficient change the power?"],
    result:v=>report(compute(v))+" · 3 significant figures"
  },
  calcGuard:{
    title:"Save the intermediate result",fields:[["A",1,99,1],["Divisor",1,99,1],["Multiplier",1,99,1],power],
    guide:["Will rounding the first division affect the answer?","Compare reusing the complete quotient with typing a value rounded to two significant figures. Both final answers are shown to three significant figures.","Find an example where both methods give the same answer. Does this always happen?"],
    result:v=>{const r=compareRounding(v);return "Ans → "+report(r.once)+" · retyped → "+report(r.twice);}
  }
};
export const isCalculatorModel=(m:string):m is CalculatorModel=>Object.hasOwn(calculatorLabs,m);
