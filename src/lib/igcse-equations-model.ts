import { checkExact, type ExactField } from "./exact-answer";
import { commonDivisor } from "./igcse-answer-format";
import type { IndicesIIControl } from "./igcse-indices-ii-model";

export type EquationsLab = "eq-context" | "eq-balance" | "eq-formula" | "eq-linear-system" | "eq-denom"
  | "eq-factor" | "eq-square" | "eq-discriminant" | "eq-nonlinear" | "eq-repeat";
export type EquationsControl = Extract<IndicesIIControl,{min:number}>;
export type EquationCurve = [quadratic:number,linear:number,constant:number];
type Prediction = {
  prompt: string; problem?: string; field: ExactField; answer: string; steps: [string,string][];
  curves?: EquationCurve[];
};

const signed = (n:number) => n < 0 ? String(n) : "+"+n;
const linear = (a:number,b:number,v = "x") =>
  (a===0 ? "" : (a===1 ? "" : a===-1 ? "-" : a)+v) + (a && b ? signed(b) : b || !a ? String(b) : "");
const quadratic = (a:number,b:number,c:number) =>
  (a===1 ? "" : a)+"x^2"+(b ? (b>0?"+":"")+linear(b,0) : "")+(c ? signed(c) : "");

function ratio(n:number,d:number) {
  const divisor = Number(commonDivisor(BigInt(n),BigInt(d))) * Math.sign(d);
  n /= divisor;
  d /= divisor;
  return {plain:d===1 ? String(n) : `${n}/${d}`,
    tex:d===1 ? String(n) : `${n<0?"-":""}\\frac{${Math.abs(n)}}{${d}}`};
}

function exact(expected:string, label = "Exact answer"):ExactField {
  return {key:"answer",label,type:"number",expected,igcse_format:{kind:"exact-rational"}};
}

function expression(expected:string,variable:string):ExactField {
  return {key:"answer",label:"Expression",type:"polynomial",expected,variables:[variable]};
}

function roots(...values:number[]) {
  const distinct=[...new Set(values)].sort((a,b)=>a-b);
  return {field:{key:"answer",label:"All distinct roots",type:"set",expected:distinct.join(","),variables:["x"]},
    answer:distinct.map(x=>"x="+x).join(",\\quad ")};
}

const bracket = (r:number) => `(${linear(1,-r)})`;
const answerPair = (x:number,y:number) => `(${x},${y})`;

export function equationsPrediction(lab:EquationsLab, values:Record<string,number>):Prediction {
  const {a,b,c,h,k,m,n,price,fee,r,s} = values;
  switch(lab) {
    case "eq-context":
      return {prompt:`Each item costs $${price}. The one-off fee is $${fee}. Write the total cost for x items.`,
        field:expression(linear(price,fee),"x"),answer:linear(price,fee),steps:[
          ["Charge for the items",linear(price,0)],["Add the fixed charge once",linear(price,fee)],
          ["Example total",`${price}\\times${n}+${fee}=${price*n+fee}`],
        ]};
    case "eq-balance": {
      const value=ratio(r-b,a);
      return {prompt:"Solve for x.",problem:`${linear(a,b)}=${r}`,
        field:exact(value.plain,"x"),answer:`x=${value.tex}`,steps:[
          ["Undo the constant",`${linear(a,0)}=${r}-(${b})=${r-b}`],
          ["Divide both sides",`x=${value.tex}`],
        ]};
    }
    case "eq-formula":
      return {prompt:"Make x the subject. Enter the right-hand side only.",problem:`y=${linear(a,b)}`,
        field:expression(`(${linear(1,-b,"y")})/${a}`,"y"),answer:`x=\\frac{${linear(1,-b,"y")}}{${a}}`,steps:[
          ["Undo the constant",`${linear(1,-b,"y")}=${linear(a,0)}`],
          ["Divide the whole expression",`x=\\frac{${linear(1,-b,"y")}}{${a}}`],
        ]};
    case "eq-linear-system": {
      const first=s-m*r, second=s-n*r;
      return {prompt:"Find the ordered pair (x, y).",problem:`y=${linear(m,first)},\\quad y=${linear(n,second)}`,
        field:{key:"answer",label:"Ordered pair (x, y)",type:"pairs",expected:answerPair(r,s),dimension:2},
        answer:answerPair(r,s),steps:[
          ["Equate the expressions for y",`${linear(m,first)}=${linear(n,second)}`],
          ["Collect and divide",`${linear(m-n,0)}=${second-first}\\implies x=${r}`],
          ["Substitute into the first equation",`y=${m}(${r})+(${first})=${s}`],
        ],curves:[[0,m,first],[0,n,second]]};
    }
    case "eq-denom": {
      const top=h+a, value=ratio(top-k*h,k-1);
      return {prompt:"Find the allowed solution.",problem:`\\frac{x+${top}}{x+${h}}=${k}`,
        field:exact(value.plain,"x"),answer:`x=${value.tex}`,steps:[
          ["Exclude the zero of the denominator",`x\\ne ${-h}`],
          ["Clear the denominator",`x+${top}=${k}(x+${h})`],
          ["Collect terms and check the solution",`${linear(k-1,0)}=${top-k*h},\\quad x=${value.tex}\\ne ${-h}`],
        ]};
    }
    case "eq-factor": {
      const sum=-r-s,product=r*s;
      return {prompt:"Factorise and give all distinct roots.",problem:`${quadratic(1,sum,product)}=0`,...roots(r,s),
        steps:[["Factorise",`${bracket(r)}${bracket(s)}=0`],["Set each factor equal to zero",`${linear(1,-r)}=0\\quad\\text{or}\\quad ${linear(1,-s)}=0`]],
        curves:[[1,sum,product]]};
    }
    case "eq-square": {
      const middle=-2*a*h, constant=a*(h*h-k*k);
      return {prompt:"Complete the square and give all distinct roots.",problem:`${quadratic(a,middle,constant)}=0`,
        ...roots(h-k,h+k),steps:[
          ["Complete the square",`${a}${bracket(h)}^2=${a*k*k}`],
          ["Take both signs",`${linear(1,-h)}=\\pm ${k}`],
        ],curves:[[a,middle,constant]]};
    }
    case "eq-discriminant": {
      const value=b*b-4*a*c;
      return {prompt:"Find the discriminant.",problem:`${quadratic(a,b,c)}=0`,
        field:exact(String(value)),answer:String(value),steps:[
          ["Use the signed coefficients",`a=${a},\\quad b=${b},\\quad c=${c}`],
          ["Evaluate the discriminant",`(${b})^2-4\\times${a}\\times(${c})=${value}`],
        ]};
    }
    case "eq-nonlinear": {
      const middle=m-r-s,constant=r*s;
      return {prompt:"Find both x-coordinates of the intersections.",problem:`y=${linear(m,0)},\\quad y=${quadratic(1,middle,constant)}`,
        ...roots(r,s),steps:[
          ["Equate and factorise",`${bracket(r)}${bracket(s)}=0`],
          ["Substitute to find both ordered pairs",`${answerPair(r,m*r)},\\quad${answerPair(s,m*s)}`],
        ],curves:[[0,m,0],[1,middle,constant]]};
    }
    case "eq-repeat": {
      const sum=a+b;
      const steps:Prediction["steps"]=[["Collect the x terms",`y=${linear(sum,c)}`]];
      if(sum)steps.push(["Divide by the nonzero coefficient",`x=\\frac{${linear(1,-c,"y")}}{${sum}}`]);
      else steps.push(["No unique value of x",`y=${c}`]);
      return {prompt:"What is the coefficient of x after collecting?",problem:`y=${a}x+(${b})x+(${c})`,
        field:exact(String(sum)),answer:String(sum),steps};
    }
  }
}

export function checkEquationsPrediction(prediction:Prediction,input:string) {
  try {return checkExact(prediction.field,input);} catch {return false;}
}
