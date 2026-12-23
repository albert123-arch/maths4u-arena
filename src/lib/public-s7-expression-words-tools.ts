import type {Activity} from "./public-activities";

export type ExpressionWordsModel="s7Ops"|"s7Perim"|"s7Lengths";
export const paths=["Multiply, add","Add, multiply","Add, divide","Divide, add","Multiply, take from","Divide, take from"];
const share=(n:number,d:number)=>{
  for(let k=d;k>1;k--)if(d%k===0&&n%k===0)return k===d?String(n/d):n/k+"/"+d/k;
  return d===1?String(n):n+"/"+d;
};
export function operationPath([x,a,b,route]:number[]){
  const sum=b<0?"Subtract "+(-b):"Add "+b,mul="Multiply by "+a,div="Divide by "+a,take="Subtract from "+b;
  const rows=[
    [mul,String(x*a),sum,String(x*a+b)],
    [sum,String(x+b),mul,String((x+b)*a)],
    [sum,String(x+b),div,share(x+b,a)],
    [div,share(x,a),sum,share(x+a*b,a)],
    [mul,String(x*a),take,String(b-x*a)],
    [div,share(x,a),take,share(a*b-x,a)]
  ];
  return rows[route];
}
export function triangle24([a,b]:number[]){
  const c=24-a-b;
  const along=(a*a+c*c-b*b)/(2*c);
  const height=Math.sqrt(a*a-along*along);
  const kind=new Set([a,b,c]).size;
  return {c,along,height,kind:["Equilateral","Isosceles","Scalene"][kind-1]};
}
export function twoLengths([x,a,b,c,d]:number[]){
  return {first:a*x+b,second:c*x+d};
}
export const expressionWordsLabs:Record<ExpressionWordsModel,Activity>={
  s7Ops:{title:"Read a rule one step at a time",fields:[["Trial input",-20,40,1],["Scale",1,12,1],["Fixed number",-50,90,1],["Route",0,5,1],["Show numbers",0,1,1]],
    guide:["Read the operations in order. The trial input stands for the letter in the question.","Predict the middle and final values. Change the route without changing the numbers. Choose a different input to test your expression.","What must be grouped in brackets? Can two rules agree at one input but disagree at another?"],
    result:v=>{
      const steps=operationPath(v);
      return "After step 1 · "+steps[1]+" · output "+steps[3];
    }},
  s7Perim:{title:"Keep the perimeter at 24 cm",fields:[["Left side (cm)",7,11,1],["Right side (cm)",7,11,1],["Show base",0,1,1]],
    guide:["The perimeter is fixed at 24 cm. Find the missing length.","Make a triangle with three equal sides. Then make exactly two sides equal, then none. Increase one side by 1 cm and keep the other fixed.","How would you represent each kind using letters? What must happen to the base if the two sloping lengths increase?"],
    result:v=>{
      const r=triangle24(v);
      return "Base "+r.c+" cm · "+r.kind;
    }},
  s7Lengths:{title:"Compare two lengths",fields:[["Length of one piece",1,20,1],["Pieces in A",1,8,1],["Extra on A",0,30,1],["Pieces in B",1,8,1],["Extra on B",0,30,1]],
    guide:["Each marked piece has the same length. The unmarked end is an extra length.","Identify the variable part and the fixed part of each bar. Change the length of a piece without changing the counts.","When you compare the lengths, which matching parts can you ignore? Do the bars always stay in the same order?"],
    result:v=>{
      const {first,second}=twoLengths(v);
      return "A "+first+" · B "+second+" · A minus B "+(first-second);
    }}
};
export const isExpressionWordsModel=(m:string):m is ExpressionWordsModel=>Object.hasOwn(expressionWordsLabs,m);
