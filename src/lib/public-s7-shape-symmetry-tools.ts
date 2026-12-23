import type {Activity} from "./public-activities";
import {tiles,transform,matches,symmetries} from "./public-plane-symmetry-tools";

export function starPoints(n:number,swept:number){
  return Array.from({length:n*2},(_,i):[number,number]=>{
    const r=i%2?50:105,a=Math.PI/2+(i-(i%2?swept/3:0))*Math.PI/n;
    return [r*Math.cos(a),r*Math.sin(a)];
  });
}
export const signs=[2,19,20,17,21,10,8].map(i=>tiles[i-1]);
export function overlay([original,angle,mirror]:[[number,number][],number,number]){

  const image=transform(original,angle,!!mirror);
  const {axes,turns}=symmetries(original);
  return {image,axes,turns,match:matches(original,image)};
}
export const mosaicTests=["Vertical mirror","Horizontal mirror","Rising diagonal","Falling diagonal","Quarter-turn clockwise","Half-turn","Three-quarter turn clockwise","Full turn"];
export const colourTile=(mask:number,cell:number)=>mask^(1<<cell);
export function mosaic([mask,op]:number[]){
  const cells=Array.from({length:9},(_,i)=>!!(mask&(1<<i)));
  function apply(test:number){
    const image=Array<boolean>(9);
    for(let i=0;i<9;i++){
      const x=i%3,y=Math.floor(i/3);
      const [a,b]=[[2-x,y],[x,2-y],[2-y,2-x],[y,x],[2-y,x],[2-x,2-y],[y,2-x],[x,y]][test-1];
      image[3*b+a]=cells[i];
    }
    return image;
  }
  const images=mosaicTests.map((_,i)=>apply(i+1)),ok=images.map(row=>row.every((x,i)=>x===cells[i]));
  return {cells,image:images[op-1],match:ok[op-1],mirrors:ok.slice(0,4).filter(Boolean).length,order:ok.slice(4).filter(Boolean).length};
}
const label=(match:boolean,axes:number,order:number)=>(match?"Match":"No match")+" · mirror lines "+axes+" · order "+order;
export type ShapeSymmetryModel="s7StarTurn"|"s7Mosaic"|"s7RoundSign";
export const shapeSymmetryLabs:Record<ShapeSymmetryModel,Activity>={
  s7StarTurn:{title:"Turn a star or sweep its points",
    fields:[["Outer tips",3,12,1],["Sweep the notches",0,1,1],["Half-steps between tips",0,24,1],["Test vertical mirror",0,1,1]],
    guide:["Start with a straight star. Trace the edge from one tip to the next. Two half-steps move to the next tip.",
      "Advance the copy one half-step at a time. Test the vertical mirror instead of turning. Sweep the notches to one side and repeat both tests.",
      "Why is there a matching turn for each outer tip but no matching turn from a tip to an inner notch? What changed in the mirror test?"],
    result:([n,s,k,m])=>{
      const p=overlay([starPoints(n,s),m?90:k*180/n,m]);
      return label(p.match,p.axes.length,p.turns.length);
    }},
  s7Mosaic:{title:"Design a square tile",
    fields:[["Pattern code",0,511,1],["Test",1,8,1],["Ring differences",0,1,1]],
    guide:["The square frame counts. Use the numbered buttons to colour or clear the nine cells. The pattern code records your design.",
      "Compare the original with the image for each reflection and turn. Ring any differences. Make just one change and repeat.",
      "Can you keep the half-turn but remove both diagonal mirrors? Why will changing the centre alone never change the symmetry?"],
    result:v=>{const p=mosaic(v);return label(p.match,p.mirrors,p.order);}},
  s7RoundSign:{title:"Check the whole sign",
    fields:[["Symbol",1,signs.length,1],["Angle in degrees",0,360,1],["Test mirror line",0,1,1],["Show copy",0,1,1]],
    guide:["The circle and all the ink inside it must coincide. Ignore the test line and copy.",
      "Choose a turn or a mirror line measured anticlockwise from horizontal. Overlay the dashed outline. Find a corner that fails to match or check every edge.",
      "Why does a circle round an arrow not give the finished sign an unlimited number of mirror lines?"],
    result:([id,a,m])=>{
      const p=overlay([signs[id-1].vertices,a,m]);
      return label(p.match,p.axes.length,p.turns.length);
    }}
};
export const isShapeSymmetryModel=(m:string):m is ShapeSymmetryModel=>Object.hasOwn(shapeSymmetryLabs,m);
