import type {Activity} from "./public-activities";
import {exactLength} from "./public-pythagoras-tools";

export type SquaresOnRight9Model="s9SquareCut"|"s9SquareAreas";
export function dissection9(x:number,y:number){
  const a=Math.max(x,y),b=Math.min(x,y);
  const points=[[0,0],[a/2,b/2],[a/2,a/2],[-b/2,a/2]];
  const shift=[(b-a)/2,-(a+b)/2];
  const centre=[[-b/2,-b/2],[b/2,-b/2],[b/2,b/2],[-b/2,b/2]];
  return {a,b,points,shift,centre,area:a*a+b*b};
}
export const squaresOnRight9Labs:Record<SquaresOnRight9Model,Activity>={
  s9SquareCut:{
    title:"Move five pieces into a square",
    fields:[["First leg",2,20,1],["Second leg",2,20,1],["Pieces transferred",0,5,1],["Show cut lines",0,1,1]],
    guide:["The larger square is cut by two perpendicular lines through its centre. The smaller square stays whole. The two leg lengths can be swapped.",
      "Move the four matching pieces into the tilted frame. Compare the remaining hole with the uncut square. Complete the puzzle.",
      "Why is the area of the new square the sum of the two starting areas? Compare the horizontal and vertical steps along one sloping edge with the two legs."],
    result:([x,y])=>"Starting areas "+x*x+" + "+y*y+" · frame area "+(x*x+y*y)
  },
  s9SquareAreas:{
    title:"Squares on the three sides",
    fields:[["Leg a",1,30,1],["Leg b",1,30,1],["Show areas",0,1,1],["Show hypotenuse square",0,1,1]],
    guide:["Find the square opposite the right angle. Predict its area from the areas of the other two squares.",
      "Change one leg at a time and record at least three sets of results. Reveal the areas to test your rule.",
      "Double both legs. What happens to each square area and to the hypotenuse length?"],
    result:([x,y])=>"Areas "+x*x+" + "+y*y+" = "+(x*x+y*y)+" · hypotenuse "+exactLength(x*x+y*y)
  }
};
export const isSquaresOnRight9Model=(m:string):m is SquaresOnRight9Model=>Object.hasOwn(squaresOnRight9Labs,m);
