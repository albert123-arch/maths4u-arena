export type TrigFunction = "sin" | "cos" | "tan";
export type TrigValues = Record<string, number>;
type TrigControl = { key: string; label: string; initial: number } &
  ({ min: number; max: number; step: number } | { options: readonly (readonly [number, string])[] });

const degrees = Math.PI/180;
export const inDegrees = (radians: number) => radians/degrees;
export const trig = {
  sin: (angle: number) => Math.sin(angle*degrees),
  cos: (angle: number) => Math.cos(angle*degrees),
  tan: (angle: number) => Math.tan(angle*degrees),
};
export const trigonometricFunctions = ["sin","cos","tan"] as const;
export const exactTrigValues: Record<number,readonly string[]> = {
  0:["0","1","0"], 30:["\\frac{1}{2}","\\frac{\\sqrt{3}}{2}","\\frac{\\sqrt{3}}{3}"],
  45:["\\frac{\\sqrt{2}}{2}","\\frac{\\sqrt{2}}{2}","1"],
  60:["\\frac{\\sqrt{3}}{2}","\\frac12","\\sqrt{3}"], 90:["1","0","\\text{undefined}"],
};

export function trigRoots(fn: TrigFunction, target: number, start = 0, finish = 360) {
  if (fn !== "tan" && Math.abs(target)>1) return [];
  const principal = inDegrees(({sin:Math.asin,cos:Math.acos,tan:Math.atan})[fn](target));
  const phases = fn==="sin" ? [principal,180-principal] : fn==="cos" ? [principal,-principal] : [principal];
  const period = fn==="tan" ? 180 : 360, tolerance = 1e-9, roots:number[] = [];
  for(const phase of phases) {
    const first = Math.ceil((start-phase-tolerance)/period), last = Math.floor((finish-phase+tolerance)/period);
    for(let turns=first;turns<=last;turns++) {
      const angle = Math.min(finish,Math.max(start,phase+period*turns));
      if (!roots.some(root=>Math.abs(angle-root)<tolerance)) roots.push(angle);
    }
  }
  return roots.sort((a,b)=>a-b);
}

export function sineRuleIntersections(angle: number, a: number, b: number) {
  const x = b*trig.cos(angle), y = b*trig.sin(angle), discriminant = a*a-y*y, epsilon = 1e-9;
  const offset = Math.sqrt(Math.max(0,discriminant));
  const candidates = discriminant < -epsilon ? [] : discriminant <= epsilon ? [x] : [x-offset,x+offset];
  const hits = candidates.filter(position=>position>epsilon);
  return { x,y,hits,angles:hits.map(position=>inDegrees(Math.atan2(y,position-x))).sort((c,d)=>c-d) };
}

export function trigPlotBranches(fn: TrigFunction) {
  const branches: [number,number][][] = [];
  let points: [number,number][] = [];
  for(let angle=0;angle<=360;angle++) {
    const value = trig[fn](angle);
    if (Math.abs(value)>2.25) {
      if (points.length) branches.push(points);
      points = [];
    } else {
      points.push([angle,value]);
    }
  }
  if (points.length) branches.push(points);
  return branches;
}

const range = (key:string,label:string,min:number,max:number,initial:number,step=1):TrigControl =>
  ({key,label,min,max,initial,step});
const choice = (key:string,label:string,labels:string[],initial=0):TrigControl =>
  ({key,label,initial,options:labels.map((value,index)=>[index,value])});
const functionChoice = choice("fn","Function",["Sine","Cosine","Tangent"]);
const method = (prompt:string,answer:string,reason:string,other:string[]) => ({prompt,answer,reason,other});

export const trigLabs = {
  pythagoras: {
    controls:[range("a","Horizontal leg",2,15,6),range("b","Vertical leg",2,15,8)],
    question:method("Two perpendicular sides are given. Which method finds the sloping side?","Pythagoras’ theorem",
      "The known sides are the two legs of a right triangle. Add their squared lengths and take the positive square root.",["Sine rule","Tangent ratio"]),
  },
  "right-triangle-ratios": {
    controls:[range("a","Horizontal leg",2,15,8),range("b","Vertical leg",2,15,6),choice("ref","Reference angle",["At left","At top"])],
    question:method("With both perpendicular sides known, which ratio finds the marked angle?","Tangent ratio",
      "Use the ratio of the opposite leg to the adjacent leg. Switching the reference angle swaps those legs.",["Sine ratio","Cosine ratio"]),
  },
  "bearings-and-two-dimensions": {
    controls:[range("angle","Bearing (degrees)",0,359,135),range("d","Distance (km)",2,20,12)],
    question:method("What is the reference for the forward bearing?","Clockwise from north",
      "Measure clockwise from north at the starting point. Add or subtract a half-turn for the reverse bearing.",["Anticlockwise from north","Clockwise from east"]),
  },
  "elevation-and-distance": {
    controls:[range("d","Horizontal distance (m)",5,40,20),range("angle","Elevation (degrees)",10,70,35),range("eye","Eye height (m)",0,2,1.6,.1)],
    question:method("Which calculation gives the total height of the tower?","Use tangent, then add eye height",
      "Horizontal distance times the tangent is the vertical rise above the observer. Add eye height to find the height above ground.",["Use tangent only","Use the line of sight as the height"]),
  },
  "exact-values": {
    controls:[{key:"angle",label:"Exact angle",initial:30,options:[0,30,45,60,90].map(n=>[n,n+"°"])}] as TrigControl[],
    question:method("Which method gives exact values for 30°, 45° and 60°?","Use special right triangles",
      "The side ratios of a half-equilateral triangle and an isosceles right triangle give the exact fractions and radicals.",["Round decimal values","Estimate from a graph"]),
  },
  "trig-graphs": {
    controls:[functionChoice,range("angle","Angle (degrees)",0,360,60)],
    question:method("How can you identify the tangent graph in one turn?","Look for vertical asymptotes",
      "Tangent is undefined at 90° and 270°. Draw a separate curve in each interval between its asymptotes.",["Look for a maximum at 90°","Look for a maximum at 0°"]),
  },
  "trig-equations": {
    controls:[functionChoice,range("target","Target value",-2,2,.5,.1)],
    question:method("Which approach finds every angle in the given interval?","Find all intersections",
      "Each intersection with the horizontal target gives an angle. Check both endpoints of the interval.",["Use only the principal angle","Include every asymptote"]),
  },
  "sine-rule": {
    controls:[range("angle","Angle A (degrees)",20,120,30),range("a","Side a",2,18,7),range("b","Side b",4,18,12)],
    question:method("You know angle A and its opposite side a, and also side b. What should you try first?","Sine rule",
      "The known opposite pair gives the sine of B. Test the two candidates and discard any that leave no positive third angle.",["Cosine rule with an included angle","Pythagoras’ theorem"]),
  },
  "cosine-rule-and-area": {
    controls:[range("a","Side a",3,18,9),range("b","Side b",3,18,12),range("angle","Angle C (degrees)",10,170,55)],
    question:method("Two sides and their included angle are given. Which rule finds the third side?","Cosine rule",
      "The included angle determines the third side through its cosine. Its sine instead determines the perpendicular height and area.",["Sine rule","Use half the product of the sides"]),
  },
  "three-dimensional-trigonometry": {
    controls:[choice("shape","Solid",["Cuboid","Square pyramid"]),range("l","Length or square side",3,16,9),
      range("w","Cuboid width",3,16,7),range("h","Vertical height",2,14,6),choice("view","View",["Solid and projection","Right triangle only"])],
    question:method("Which angle is the angle between the sloping line and the base plane?","Angle with its horizontal projection",
      "Drop the perpendicular onto the base. Use the sloping line and its projection as the two arms of the angle.",["Angle with the vertical edge","Angle with the nearest base edge"]),
  },
} satisfies Record<string,{controls:TrigControl[];question:ReturnType<typeof method>}>;

export type TrigonometryModel = keyof typeof trigLabs;
