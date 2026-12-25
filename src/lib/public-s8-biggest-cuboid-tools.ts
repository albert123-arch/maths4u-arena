import type {Activity} from "./public-activities";

export type BiggestCuboid8Model="s8PackFaces"|"s8BoxContest";
type Piece={x:number;y:number;w:number;h:number};

// Integer grid cuts only. Turn the entire sheet to orient the first piece,
// then reflect it to put that piece's centre in the upper-left quarter.
export function placeFaces8(side:number,a:number,b:number,c:number){
  if(![side,a,b,c].every(x=>Number.isInteger(x)&&x>=1&&x<=10))return null;
  if(Math.max(a,b,c)>side||2*(a*b+b*c+c*a)>side*side)return null;
  const faces=[[a,b],[a,c],[b,c]].flatMap(([u,v])=>[[u,v],[u,v]]).sort((p,q)=>q[0]*q[1]-p[0]*p[1]);
  const rows:number[]=Array(side).fill(0),placed:Piece[]=[];
  function fit(i:number):boolean{
    if(i===faces.length)return true;
    const [u,v]=faces[i];
    const repeat=i>1&&faces[i-1][0]===u&&faces[i-1][1]===v;
    for(const [w,h] of (u===v||i===0?[[u,v]]:[[u,v],[v,u]])){
      for(let y=0;y<=(side-h)/(i?1:2);y++){
        for(let x=0;x<=(side-w)/(i?1:2);x++){
          if(repeat&&placed[i-1].y*side+placed[i-1].x>=y*side+x)continue;
          const mask=((1<<w)-1)<<x;
          let clear=true;
          for(let j=y;j<y+h;j++)if(rows[j]&mask){clear=false;break}
          if(!clear)continue;
          placed.push({x,y,w,h});
          for(let j=y;j<y+h;j++)rows[j]|=mask;
          if(fit(i+1))return true;
          placed.pop();
          for(let j=y;j<y+h;j++)rows[j]^=mask;
        }
      }
    }
    return false;
  }
  return fit(0)?placed:null;
}
export function boxTrial8([side,a,b,c]:number[]){
  const area=2*(a*b+b*c+c*a),volume=a*b*c,spare=side*side-area;
  const pieces=placeFaces8(side,a,b,c);
  return {area,volume,spare,pieces};
}
export function boxContest8(side:number,short:number){
  const rows=[];
  for(let b=short;b<=side;b++)for(let c=b;c<=side;c++){
    const t=boxTrial8([side,short,b,c]);
    if(t.spare>=0)rows.push({b,c,area:t.area,v:t.volume,fit:!!t.pieces});
  }
  return rows.sort((p,q)=>q.v-p.v||p.area-q.area);
}
const fields:Activity["fields"]=[["Sheet side",6,10,1],["Edge a",1,10,1],["Edge b",1,10,1],["Edge c",1,10,1],["Turn (°)",0,359,1],["Reveal cutting plan",0,1,1]];
const result=(v:number[])=>{
  const {area,volume,spare,pieces}=boxTrial8(v);
  return "Surface "+area+" · volume "+volume+" · "+(pieces?"fits · waste "+spare:spare<0?"short by "+(-spare):"no grid layout");
};
export const biggestCuboid8Labs:Record<BiggestCuboid8Model,Activity>={
  s8PackFaces:{title:"Cut six pieces from a square",fields,result,
    guide:["Cut along grid lines. The six faces are separate and can turn through a quarter turn. Ignore seams and tabs. Start by checking the total area.",
      "Turn the box and predict which faces will fit. Reveal the cutting plan. If it fails, compare the area with the sheet before changing one edge.",
      "Explain why having enough material may still leave no valid arrangement. The search tries positions and turns on the whole-unit grid."]},
  s8BoxContest:{title:"Compare boxes by shortest edge",fields:[...fields,["Show candidate table",0,1,1]],result,
    guide:["Choose the shortest edge as a. The table lists ordered whole-number designs with enough total area on the sheet and no edge longer than the sheet.",
      "Test a row by entering b and c. Reveal the layout. Compare the best volume in each group before deciding which box wins.",
      "Explain how the order a ≤ b ≤ c avoids counting the same box more than once. Can the highest volume pass the area check but fail the cutting test?"]}
};
export const isBiggestCuboid8Model=(m:string):m is BiggestCuboid8Model=>Object.hasOwn(biggestCuboid8Labs,m);
