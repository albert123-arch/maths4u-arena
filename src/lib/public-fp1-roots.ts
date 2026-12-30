// Coefficients are in descending order, including zeros for absent powers.
export function fromRoots(roots:number[],lead=1){
  let row=[lead];
  for(const root of roots){
    const next=[...row,0];
    row.forEach((a,h)=>{next[h+1]-=a*root});
    row=next;
  }
  return row;
}
export function valueAt(coefficients:number[],x:number){
  return coefficients.reduce((v,c)=>v*x+c,0);
}
export function polynomialTex(coefficients:number[],variable="x"){
  return coefficients.map((c,h)=>{
    if(!c)return "";
    const degree=coefficients.length-1-h;
    const power=degree===0?"":degree===1?variable:variable+"^{"+degree+"}";
    const coefficient=degree&&Math.abs(c)===1?"":String(Math.abs(c));
    return (c<0?"-":h?"+":"")+coefficient+power;
  }).join("")||"0";
}
export const realGraph=(coefficients:number[],real:number[])=>({kind:"polynomial" as const,coefficients,real});
export function rootProducts(roots:number[],size:number){
  const parts:{chosen:number[];label:string;value:number}[]=[];
  function extend(first:number,chosen:number[],value:number){
    if(chosen.length===size){
      parts.push({chosen,label:chosen.map(h=>"ABCD"[h]).join(""),value:value||0});
    }else{
      for(let h=first;h<roots.length;h++)extend(h+1,[...chosen,h],value*roots[h]);
    }
  }
  extend(0,[],1);
  return {parts,total:parts.reduce((s,p)=>s+p.value,0)};
}
