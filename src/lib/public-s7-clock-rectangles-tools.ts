import type {Activity} from "./public-activities";

export function pairCount(n:number){
  const lines=n%2===0?n/2:0;
  return {lines,total:lines*(lines-1)/2||0,squares:n%4===0?n/4:0};
}

export function dialShape([n,a,b]:number[]){
  const {lines}=pairCount(n);
  if(!lines||a%lines===b%lines)return [];
  return [a%n,b%n,(a+lines)%n,(b+lines)%n].sort((x,y)=>x-y);
}

// Traverse the circumference in mark order. A corner sees the opposite arc,
// which subtends 30 degrees per interval at the centre and 15 at the corner.
export function clockFamily(marks:number[]){
  const order=marks.slice(0,4).sort((a,b)=>a-b);
  if(new Set(order).size<4)return null;
  const gaps=order.map((p,i)=>(12+order[(i+1)%4]-p)%12);
  const angles=gaps.map((_,i)=>15*(gaps[(i+1)%4]+gaps[(i+2)%4]));
  const rectangle=angles.every(x=>x===90);
  const square=gaps.every(x=>x===3);
  return {order,angles,square,rectangle};
}

export type ClockRectanglesModel="s7Dial"|"s7DiameterPairs"|"s7ClockFamily";
export const clockRectanglesLabs:Record<ClockRectanglesModel,Activity>={
  s7Dial:{title:"Choose two diameters",
    fields:[["Number of marks",4,24,1],["First start",0,23,1],["Second start",0,23,1],["Draw diagonals",0,1,1]],
    guide:["Number the marks clockwise from zero at the top. Start numbers wrap round. Find each opposite mark by going halfway round.","Join the ends in circular order. Try starts that are opposite, then try an odd number of marks.","Why are two different diameters needed? What extra fact makes the rectangle a square?"],
    result:v=>{
      const [n]=v,order=dialShape(v);
      if(!order.length)return n%2?"No opposite marks":"Same diameter twice";
      return order.join(", ")+" · "+(order[1]-order[0]===n/4?"square":"non-square rectangle");
    }},
  s7DiameterPairs:{title:"Count without reversing a pair",
    fields:[["Number of marks",4,24,1],["Rows to include",1,12,1],["Flag squares",0,1,1]],
    guide:["Name each diameter by its smaller endpoint. Find the diagonal of forbidden cells where a line would be used twice.","Add one row at a time. Mark pairs that meet at right angles. Switch between odd and even numbers of marks.","Why is it enough to use only the cells above the diagonal?"],
    result:([n])=>{const {lines,total,squares}=pairCount(n);return lines+" diameters · "+total+" rectangles · "+squares+" squares";}},
  s7ClockFamily:{title:"Test four marks on a twelve-mark dial",
    fields:[["Mark 1",0,11,1],["Mark 2",0,11,1],["Mark 3",0,11,1],["Mark 4",0,11,1],["Join opposite vertices",0,1,1]],
    guide:["Choose four distinct marks. The outline follows their order round the circle. Predict the angles and check with a set square on your drawing.","Move just one mark. Compare the two diagonals with the centre, then inspect the angle readings.","What can you say about a rectangle whose vertices are on a circle? Can a rhombus on this dial fail to be a square?"],
    result:v=>{
      const q=clockFamily(v);
      return q?q.angles.join("°, ")+"° · "+(q.square?"square":q.rectangle?"non-square rectangle":"not a rectangle"):"Choose four different marks";
    }}
};
export const isClockRectanglesModel=(m:string):m is ClockRectanglesModel=>Object.hasOwn(clockRectanglesLabs,m);
