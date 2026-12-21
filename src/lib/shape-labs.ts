export type Point = readonly [number, number];
export type Mirror = "horizontal" | "diagonal" | number;
export const triangle: Point[] = [[-3,1],[1,1],[-2,3]];
export const dot: Point = [1,4];
export const challenge: Point[] = [dot];

export function reflect([x,y]: Point, mirror: Mirror): Point {
  if (mirror === "horizontal") return [x,-y];
  if (mirror === "diagonal") return [y,x];
  return [2*mirror-x,y];
}

export function gridPoint(x: number, y: number, min: number): Point | undefined {
  if (![x,y].every(n=>Number.isInteger(n) && n>=min && n<=min+8)) return;
  return [x,y];
}

export function checkImage(source: Point[], marks: (Point|undefined)[], mirror: Mirror) {
  for (let i=0; i<source.length; i++) {
    const name = source.length===1 ? "P′" : "ABC"[i]+"′";
    const point = marks[i];
    if (!point) return {correct:false, message:"Place "+name+" on the grid first."};
    const [x,y] = reflect(source[i],mirror);
    if (point[0]!==x || point[1]!==y) {
      const hint = mirror==="diagonal" ? "The line from P to its image must cross the mirror at a right angle, halfway along." :
        point[0]!==x ? "Move straight down. The first coordinate stays the same." :
        "Count the squares above the axis, then travel the same distance below it.";
      return {correct:false,message:"Look again at "+name+". "+hint};
    }
  }
  return {correct:true,message:source.length===1 ? "Correct. The coordinates swap when the mirror is the line y = x." :
    "Correct. Each pair is the same distance from the mirror. The triangles match exactly when folded."};
}

export type Vertex = readonly [number,number,number];
export function prismMeasures(base:number,height:number,length:number) {
  const area = base * height / 2;
  return {area, volume:area*length, box:base*height*length};
}

// Two complementary triangular ends extruded the same distance along z.
export function prismVertices(b:number,h:number,length:number,other=false): Vertex[] {
  const end:Point[] = other ? [[b,h],[0,h],[b,0]] : [[0,0],[b,0],[0,h]];
  return [0,length].flatMap(z=>end.map(([x,y]):Vertex=>[x-b/2,y-h/2,z-length/2]));
}

export type View = "Angled" | "End" | "Side";
export function camera(view:View,angle:number) {
  const yaw = (view==="End"?0:view==="Side"?90:angle)*Math.PI/180;
  const tilt = view==="Angled"?Math.PI/8:0;
  const [s,c,u,v]=[Math.sin(yaw),Math.cos(yaw),Math.sin(tilt),Math.cos(tilt)];
  return ([x,y,z]:Vertex):Vertex=>[x*c+z*s, -y*v+(x*s-z*c)*u, (x*s-z*c)*v+y*u];
}
