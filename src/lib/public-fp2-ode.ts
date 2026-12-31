import {valuesTable,type ProofTrial} from "./public-fp1-proof";

type Point=[number,number];
type Family=(x:number,choice:number)=>number;
export type OdePanel={
  kind:"ode";lo:number;hi:number;bottom:number;top:number;
  curve:Point[];alternative:Point[];
  field:[number,number,number][];point:Point;slope:number;
};
type Study={
  title:string;formula:string;bridge:string;guide:string;hint:string;
  lo:number;hi:number;names:[string,string];f:Family;dy:Family;
  rate?:(x:number,y:number)=>number;
};
const rounded=(n:number)=>String(Number(n.toFixed(3)));
export function solutionStudy(i:number,j:number,s:Study):ProofTrial{
  const {lo,hi,rate}=s;
  const at=(k:number)=>lo+(hi-lo)*k/160;
  const trace=(choice:number)=>Array.from({length:161},(_,k):Point=>[at(k),s.f(at(k),choice)]);
  const curve=trace(j),alternative=trace(1-j),point=curve[20*i],[x,y]=point,slope=s.dy(x,j);
  // Both choices use the same scale, including zero where it is close to the family.
  const ordinates=[...curve,...alternative].map(p=>p[1]);
  const low=Math.min(...ordinates),high=Math.max(...ordinates);
  const pad=Math.max((high-low)*0.13,0.15);
  const bottom=Math.floor((low-pad)*10)/10,top=Math.ceil((high+pad)*10)/10;
  const field:OdePanel["field"]=[];
  if(rate){
    for(let a=0;a<10;a++)for(let b=0;b<7;b++){
      const u=lo+(a+0.5)*(hi-lo)/10,v=bottom+(b+0.5)*(top-bottom)/7;
      field.push([u,v,rate(u,v)]);
    }
  }
  const label=s.names[j],other=s.names[1-j];
  const panel:OdePanel={kind:"ode",curve,alternative,field,lo,hi,bottom,top,point,slope};
  return {title:s.title,formula:s.formula,bridge:s.bridge,hint:s.hint,panel,
    guide:"Solid curve for "+label+", dashed for "+other+". "+s.guide,
    caption:"x = "+rounded(x)+"   ·   slope ≈ "+rounded(slope),
    report:label+". At x = "+rounded(x)+", y ≈ "+rounded(y)+" and y′ ≈ "+rounded(slope)+".",
    table:valuesTable("Solid curve · values to 3 d.p. where needed",["x","y","y′"],
      [0,2,4,6,8].concat(i%2?[i]:[]).sort((a,b)=>a-b).map(k=>{
        const [u,v]=curve[20*k];return [rounded(u),rounded(v),rounded(s.dy(u,j))];
      }))};
}
