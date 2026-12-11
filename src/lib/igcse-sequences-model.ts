import type { IndicesIIControl } from "./igcse-indices-ii-model";

export type SequencesLab = "pattern" | "linear" | "simple" | "differences" | "exponential" | "combined";
type Column = { label:string; values:(number|null)[] };
type Figure = { kind:"tiles"; first:number; total:number } | { kind:"plot"; terms:number[]; selected:number };
type Model = { columns:Column[]; rule:string; result:string; note:string; selected?:number; figure?:Figure };

const slider=(key:string,label:string,min:number,max:number,value:number)=>({key,label,min,max,step:1,value});
const choices=(key:string,label:string,values:string[])=>({key,label,values,value:values[0]});
export const sequencesControls:Record<SequencesLab,IndicesIIControl[]> = {
  pattern:[slider("a","First figure",2,12,4),slider("d","Tiles added",1,6,3),slider("p","Figure",1,7,4)],
  linear:[slider("d","Difference d",-5,6,3),slider("c","Constant c",-9,9,2),slider("p","Position n",1,7,4)],
  simple:[choices("p","Power",["Square","Cube"]),slider("a","Multiplier",1,3,1),slider("c","Shift",-8,8,3),slider("pos","Position",1,7,3)],
  differences:[choices("p","Degree",["Quadratic","Cubic"]),slider("a","Leading coefficient",1,4,2),
    slider("b","Next coefficient",-4,4,1),slider("c","Constant or linear coefficient",-6,6,-2),slider("d","Cubic constant",-5,5,2)],
  exponential:[slider("a","Initial value",1,6,3),choices("r","Multiplier",["-3","-2","2","3","4"]),slider("c","Added shift",-6,6,0)],
  combined:[slider("a","Linear coefficient",1,6,3),slider("c","Linear constant",-5,5,1),
    slider("b","Quadratic coefficient",1,4,2),choices("mode","Operation",["Add matching terms","Subtract matching terms","Difference of adjacent terms"])],
};

export const sequencePositions=[1,2,3,4,5,6,7];
const evaluate=(rule:(n:number)=>number)=>sequencePositions.map(rule);
const column=(label:string,values:(number|null)[]):Column=>({label,values});

function differences(terms:number[],order:number) {
  let values=terms;
  for(let i=0;i<order;i++)values=values.slice(1).map((value,j)=>value-values[j]);
  return [...Array<null>(order).fill(null),...values];
}

// Coefficients are supplied in descending order, from the leading term to the constant.
function polynomial(coefficients:number[]) {
  let result="";
  coefficients.forEach((coefficient,index)=>{
    if(!coefficient)return;
    const degree=coefficients.length-1-index;
    const variable=degree===0?"":degree===1?"n":`n^{${degree}}`;
    const sign=coefficient<0?"-":result?"+":"";
    const factor=Math.abs(coefficient)===1 && degree>0?"":String(Math.abs(coefficient));
    result+=sign+factor+variable;
  });
  return result||"0";
}

export function sequencesModel(lab:SequencesLab,state:Record<string,number|string>):Model {
  const {a,b,c,d,p,pos,r}=Object.fromEntries(Object.entries(state).map(([key,value])=>[key,Number(value)]));
  switch(lab) {
    case "pattern": {
      const terms=evaluate(n=>a+(n-1)*d);
      return {columns:[column("Tiles",terms),column("Difference",differences(terms,1))],rule:`T_n=${polynomial([d,a-d])}`,
        result:`T_{${p}}=${terms[p-1]}`,note:"The first figure gives the starting count. Each new figure adds the same number of tiles.",
        selected:p,figure:{kind:"tiles",first:a,total:terms[p-1]}};
    }
    case "linear": {
      const terms=evaluate(n=>d*n+c);
      return {columns:[column("Term",terms),column("Difference",differences(terms,1))],rule:`T_n=${polynomial([d,c])}`,
        result:`T_{${p}}=${terms[p-1]}`,note:"Each plotted dot is a term at a positive integer position.",
        selected:p,figure:{kind:"plot",terms,selected:p}};
    }
    case "simple": {
      const degree=state.p==="Square"?2:3;
      const powers=evaluate(n=>n**degree),terms=powers.map(value=>a*value+c);
      const coefficients=degree===2?[a,0,c]:[a,0,0,c];
      return {columns:[column(degree===2?"Square":"Cube",powers),column("Term",terms)],
        rule:`T_n=${polynomial(coefficients)}`,result:`T_{${pos}}=${terms[pos-1]}`,selected:pos,
        note:"Scale the square or cube values first, then add the same shift to each one."};
    }
    case "differences": {
      const cubic=state.p==="Cubic";
      const coefficients=cubic?[a,b,c,d]:[a,b,c];
      const terms=evaluate(n=>coefficients.reduce((total,coefficient)=>total*n+coefficient,0));
      const columns=[column("Term",terms),column("First",differences(terms,1)),column("Second",differences(terms,2))];
      if(cubic)columns.push(column("Third",differences(terms,3)));
      const divisor=cubic?6:2;
      return {columns,rule:`T_n=${polynomial(coefficients)}`,result:`\\frac{${divisor*a}}{${divisor}}=${a}`,
        note:cubic?"Divide the constant third difference by 6 to get the leading coefficient."
          :"Divide the constant second difference by 2 to get the leading coefficient."};
    }
    case "exponential": {
      const unshifted=evaluate(n=>a*r**(n-1)),terms=unshifted.map(value=>value+c);
      return {columns:[column("Unshifted",unshifted),column("Term",terms),column("Ratio",[null,...terms.slice(1).map(()=>r)])],
        rule:`T_n=${a}\\cdot ${r<0?`(${r})`:r}^{n-1}${c>0?"+"+c:c<0?c:""}`,result:`r=${r}`,
        note:"Subtract the shift before dividing one term by the previous term. A negative ratio alternates the signs of the unshifted terms."};
    }
    case "combined": {
      const u=evaluate(n=>a*n+c),v=evaluate(n=>b*n*n);
      if(state.mode==="Difference of adjacent terms"){
        const next=evaluate(n=>b*(n+1)**2);
        return {columns:[column("Current V",v),column("Next V",next),column("Difference",next.map((value,i)=>value-v[i]))],
          rule:`V_{n+1}-V_n=${polynomial([2*b,b])}`,result:"",
          note:"Replace the entire position with the next position before subtracting."};
      }
      const sign=state.mode==="Add matching terms"?1:-1;
      return {columns:[column("U",u),column("V",v),column("Result",u.map((value,i)=>value+sign*v[i]))],
        rule:`U_n${sign===1?"+":"-"}V_n=${polynomial([sign*b,a,c])}`,result:"",
        note:"Pair the values at matching positions before adding or subtracting."};
    }
  }
}
