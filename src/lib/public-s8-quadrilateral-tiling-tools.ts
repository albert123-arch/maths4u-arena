import type {Activity} from "./public-activities";

import {samples,facts,type Point} from "./public-quads-tools";
export type TileProject8Model="s8TurnTile"|"s8TilePatch";
export const tileLetters="ABCD";
export function tileVertices(id:number,edge:number){
  return Array.from({length:4},(_,i)=>samples[id-1][(edge+i)%4]);
}
export const slide=([x,y]:Point,[u,v]:Point):Point=>[x+u,y+v];
const difference=([x,y]:Point,[u,v]:Point):Point=>[x-u,y-v];
export function rotateTile(id:number,edge:number,angle:number,crossing=false){
  const tile=tileVertices(id,edge),[a,b]=tile;
  const centre:Point=crossing?facts(samples[id-1]).o:[(a[0]+b[0])/2,(a[1]+b[1])/2];
  const c=Math.cos(angle*Math.PI/180),s=Math.sin(angle*Math.PI/180);
  const image=tile.map((p):Point=>{
    if(angle===180&&!crossing)return difference(slide(a,b),p);
    const [x,y]=difference(p,centre);
    return slide(centre,[c*x-s*y,s*x+c*y]);
  });
  return {tile,centre,image};
}
export function repeatPatch([id,edge,stage]:number[]){
  const {tile,image}=rotateTile(id,edge,180),[a,b,c,d]=tile;
  const along=difference(c,a),across=difference(d,b);
  const copies:{polygon:Point[];turned:boolean}[]=[];
  const put=(turned:boolean,i=0,j=0)=>{
    const shift:Point=[i*along[0]+j*across[0],i*along[1]+j*across[1]];
    copies.push({turned,polygon:(turned?image:tile).map(p=>slide(p,shift))});
  };
  if(stage<3){
    put(false);
    if(stage>0)put(true);
    if(stage===2){put(false,-1);put(true,0,1);}
  }else{
    const k=stage-2;
    for(let i=-k;i<=k;i++)for(let j=-k;j<=k;j++){put(false,i,j);put(true,i,j);}
  }
  return {copies,along,across,centre:a};
}
export const tileEdge=(i:number)=>tileLetters[i]+tileLetters[(i+1)%4];
export const tileName=(id:number)=>facts(samples[id-1]).name;
export const tileProject8Labs:Record<TileProject8Model,Activity>={
  s8TurnTile:{
    title:"Turn a tile about an edge midpoint",
    fields:[["Shape card",1,8,1],["Edge AB, BC, CD or DA",0,3,1],["Clockwise turn (°)",0,360,1],["Pivot · hidden, edge, diagonals",0,2,1]],
    guide:["Choose a tile with unequal sides. The dashed outline is a second copy. The solid line is the original. Predict the angle that exchanges the endpoints of the highlighted edge.",
      "Compare a quarter-turn with a half-turn about its midpoint. The marked corner travels with the copy. Change the edge and try again. For a different experiment use the diagonal crossing as the pivot.",
      "Why can the matching edge never be too long or too short? Which side of the edge contains the turned tile?"],
    result:([id,edge,turn,pivot])=>pivot===2?tileName(id)+" · diagonal pivot · "+turn+"°":tileName(id)+" · "+tileEdge(edge)+" · "+(turn===180?"endpoints exchanged":turn%360===0?"same position":"endpoints off the edge")
  },
  s8TilePatch:{
    title:"Fit four corners and extend the patch",
    fields:[["Shape card",1,8,1],["Starting edge",0,3,1],["Construction stage",0,4,1],["Show corner letters",0,1,1]],
    guide:["Start with one tile, add its half-turn partner and fit four copies at the marked vertex. Read the letters of the four corners that meet there.",
      "Extend using rows of identical pairs. Try a kite, a trapezium and an irregular tile. At the largest stages the corner letters are replaced by a pattern view.",
      "What do you know about the four angles at each junction? Check that every shared edge matches all the way from one endpoint to the other."],
    result:v=>{
      const {copies}=repeatPatch(v);
      return tileName(v[0])+" · "+copies.length+" "+(copies.length===1?"tile":"tiles")+(v[2]>=2?" · A + B + C + D = 360°":"");
    }
  }
};
export const isTileProject8Model=(m:string):m is TileProject8Model=>Object.hasOwn(tileProject8Labs,m);
