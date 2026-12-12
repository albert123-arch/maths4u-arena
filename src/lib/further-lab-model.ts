import { normalCdf } from "./s1-normal-model";
import { distributionMoments, fraction, fractionTex, pgfTex, probabilityValue } from "./pgf-exploration-model";

export type LabPoint = readonly [number, number];
type LabTrace = { points: LabPoint[]; dashed?: true; closed?: true };
export type LabPlot = { label: string; traces: LabTrace[]; equalAxes?: true; points?: { at: LabPoint; label?: string; open?: true }[] };
type LabTable = { headers: string[]; rows: (string | number)[][] };
type LabResult = { formula?: string; explanation?: string; plot?: LabPlot; table: LabTable };
type LabControl = { key: string; label: string; min: number; max: number; initial: number; step?: number };
type Lab = { title: string; prompt: string; controls: LabControl[]; evaluate: (values: Record<string, number>) => LabResult };

const control = (key: string, label: string, min: number, max: number, initial: number, step?: number): LabControl =>
  ({ key, label, min, max, initial, step });
const table = (headers: LabTable["headers"], rows: LabTable["rows"]): LabTable => ({ headers, rows });
const sample = (a: number, b: number, point: (x: number) => LabPoint, steps = 56): LabPoint[] =>
  Array.from({ length: steps + 1 }, (_, k) => point(a + (b - a) * k / steps));
const graph = (start: number, end: number, f: (x: number) => number): LabTrace =>
  ({ points: sample(start, end, x => [x, f(x)]) });
// Integral of the t(15) density from zero to x, using composite Simpson quadrature.
// Gamma(8) / (sqrt(15 pi) Gamma(7.5)) = 4^7 / (3432 pi sqrt(15)).
export function inferenceP(score:number, known:number, sides:number) {
  const x=sides===2 ? Math.abs(score) : score;
  if (known) return sides*normalCdf(-x);
  const h=x/128;
  let sum=0;
  for(let i=0;i<=128;i++){
    sum+=(i===0||i===128?1:i%2?4:2)*(1+(i*h)**2/15)**-8;
  }
  return sides*(.5-h*sum/3*4**7/(3432*Math.PI*Math.sqrt(15)));
}

export const furtherLabs = {
  roots: {
    title: "Build a polynomial from its roots",
    prompt: "Predict which coefficients change when you move one root. When two roots coincide, what will the curve do at the repeated root?",
    controls: [control("a", "First root", -3, 3, -2), control("b", "Second root", -3, 3, 1), control("c", "Third root", -3, 3, 2)],
    evaluate({ a, b, c }) {
      const sum = a + b + c, pair = a*b + b*c + c*a, product = a*b*c;
      return {
        formula: String.raw`P(x)=(x-(${a}))(x-(${b}))(x-(${c}))`,
        plot: { label: "Cubic graph with its real roots marked", traces: [graph(-3.5, 3.5, x => (x-a)*(x-b)*(x-c))],
          points: [...new Set([a,b,c])].map(at => ({ at: [at,0], label: String(at) })) },
        table: table(["Term", "Coefficient"], [["x³",1],["x²",-sum],["x",pair],["Constant",-product]]),
        explanation: "The coefficient of x² is minus the sum of the roots. The sign of the constant is the opposite of the product for a monic cubic.",
      };
    },
  },
  rational: {
    title: "Separate a hole from the asymptotes",
    prompt: "Predict what changes at the excluded input when the remainder becomes zero. Identify the line that the two branches approach for large |x|.",
    controls: [control("p", "Excluded input", -2, 2, 1), control("b", "Oblique intercept", -2, 2, 1), control("r", "Remainder", -4, 4, 2)],
    evaluate({ p, b, r }) {
      const f = (x: number) => x+b+r/(x-p);
      const slant: LabTrace = { points: [[-5,-5+b],[5,5+b]], dashed: true };
      const traces = r ? [graph(-5,p-.15,f),graph(p+.15,5,f),slant,
        { points: [[p,-8],[p,8]] as LabPoint[], dashed: true as const }] : [graph(-5,5,x => x+b)];
      return { formula: String.raw`y=x+(${b})+\frac{${r}}{x-(${p})},\quad x\ne ${p}`,
        plot: { label: "Separate rational branches or a line with a hole", traces,
          ...(r === 0 && { points: [{ at: [p,p+b], label:"Hole", open:true as const }] }) },
        table: table(["Feature","Value"], [["Excluded input",p],["At excluded input",r ? "Pole" : "Removable hole"],
          ["Oblique intercept",b]]),
        explanation: r ? "The plotted branches stop on either side of the excluded value." : "The ray and line pieces agree with the simplified expression, but the excluded point remains missing." };
    },
  },
  summation: {
    title: "Trace the terms that survive cancellation",
    prompt: "Predict which positive and negative boundary terms remain when the last index increases by one.",
    controls: [control("start", "First index", 1, 4, 1),control("count", "Number of terms", 1, 7, 5)],
    evaluate({ start,count }) {
      const end = start+count-1;
      const rows = Array.from({length:count}, (_, i) => [start+i, `1/${start+i}`, `−1/${start+i+1}`]);
      return { formula: String.raw`\sum_{r=${start}}^{${end}}\left(\frac1r-\frac1{r+1}\right)=\frac1{${start}}-\frac1{${end+1}}`,
        table: table(["Index","Positive term","Negative term"], rows),
        explanation: "Match a negative term in one row with the equal positive term in the next row." };
    },
  },
  matrices: {
    title: "Follow vertices and area under a matrix",
    prompt: "Predict the orientation and the area factor from the determinant. Can the image collapse to a segment?",
    controls: [control("a", "Matrix entry a", -2, 2, 1),control("b", "Matrix entry b", -2, 2, 1),control("d", "Matrix entry d", -2, 2, 1)],
    evaluate({ a,b,d }) {
      const source: LabPoint[] = [[0,0],[2,0],[0,1]];
      const image = source.map<LabPoint>(([x,y]) => [a*x+b*y,d*y]);
      return { formula: String.raw`A=\begin{pmatrix}${a}&${b}\\0&${d}\end{pmatrix},\quad \det A=${a*d}`,
        table: table(["Vertex","Original","Image"], source.map((p,i)=>["ABC"[i],p.join(", "),image[i].join(", ")])),
        plot: { label:"Original triangle and matrix image", equalAxes:true, traces:[{points:source,closed:true,dashed:true},{points:image,closed:true}],
          points:image.map((at,i)=>({at,label:"ABC"[i]+"′"})) },
        explanation: a*d === 0 ? "The image loses area. A segment or a point is possible." : "Multiply area by the magnitude of the determinant. A negative sign reverses orientation." };
    },
  },
  polar: {
    title: "Trace and measure one polar petal",
    prompt: "Predict when the radius reaches zero and when the area stops accumulating for one petal.",
    controls: [control("a","Radius multiplier",1,4,2),control("stop","Final angle in multiples of π/16",0,8,5)],
    evaluate({ a,stop }) {
      const t = stop*Math.PI/16;
      const r = (s:number) => a*Math.sin(2*s);
      return { formula: String.raw`r=${a}\sin(2\theta),\quad 0\leq\theta\leq${stop}\pi/16`,
        table: table(["Quantity","Value"], [["Radius at final angle",r(t)],["Area swept",a*a*(t/4-Math.sin(4*t)/16)]]),
        plot:{label:"Polar petal and the final radius",equalAxes:true,traces:[{points:sample(0,Math.PI/2,s=>[r(s)*Math.cos(s),r(s)*Math.sin(s)]),dashed:true},
          {points:[[0,0],...sample(0,t,s=>[r(s)*Math.cos(s),r(s)*Math.sin(s)])],closed:true}]},
        explanation:"The selected angle stays inside a single branch where r is nonnegative." };
    },
  },
  vectors: {
    title: "Locate the intersection of a line and a plane",
    prompt: "Move the plane and predict how the line parameter changes. Rotate the projection to confirm that the intersection stays the same point.",
    controls:[control("h","Plane height",-1,4,2),control("azimuth","View rotation (degrees)",0,360,25,5)],
    evaluate({h,azimuth}) {
      const u = azimuth*Math.PI/180;
      const project = ([x,y,z]: [number,number,number]):LabPoint => [x*Math.cos(u)-y*Math.sin(u),z-.4*(x*Math.sin(u)+y*Math.cos(u))];
      const corners: [number,number,number][] = [[-2,-2,h],[6,-2,h],[6,5,h],[-2,5,h]];
      const line = (t:number):[number,number,number] => [1+t,t,1+t];
      const t = h-1;
      return { formula:String.raw`\mathbf r=(1,0,1)+t(1,1,1),\quad z=${h}`,
        table:table(["Quantity","Value"],[["Intersection parameter",t],["Intersection coordinates",line(t).join(", ")]]),
        plot:{ label:"Rotatable projection of a line meeting a horizontal plane",traces:[{points:corners.map(project),closed:true,dashed:true},
          {points:[project(line(-3)),project(line(5))]}], points:[{at:project(line(t)),label:"Intersection"}]},
        explanation:"The geometric point is unchanged by rotating the view. Substitute the line coordinate into the plane equation to verify it." };
    },
  },
  induction: {
    title:"Distinguish the base case and the induction step",
    prompt:"Predict the additional term when you go from k to k+1. Check what the two expressions agree on and which equality still needs proof.",
    controls:[control("k","Assumed index k",1,10,4)],
    evaluate({k}) {
      return {formula:String.raw`1+3+\cdots+(2k-1)=k^2`,
        table:table(["Part of the proof","Value in this example"],[["Base case at 1",1],["Sum up to k",k*k],["Next odd term",2*k+1],["Sum up to k+1",(k+1)**2]]),
        explanation:"The examples illustrate the algebra. For the proof, use the hypothesis at a general k and add the next odd term."};
    },
  },
  hyperbolic: {
    title:"Explore the two branches of cosh",
    prompt:"Predict the solutions of cosh(x) = c. Change c through the minimum. Which solution remains if the domain is restricted to x ≥ 0?",
    controls:[control("c","Horizontal line height",0,6,2,.25)],
    evaluate({c}) {
      const x = Math.acosh(c);
      const roots = c < 1 ? [] : c === 1 ? [0] : [-x,x];
      return {formula:String.raw`\cosh x=\frac{e^x+e^{-x}}2`,
        table:table(["Domain","Number of solutions"],[["All real x",roots.length],["x ≥ 0",c<1 ? 0 : 1]]),
        plot:{label:"Cosh and a horizontal line of variable height",traces:[graph(-2.8,2.8,Math.cosh),{points:[[-2.8,c],[2.8,c]],dashed:true}],
          points:roots.map(r=>({at:[r,c]}))},
        explanation:"The inverse of the nonnegative branch uses the nonnegative value of x. The unrestricted relation can give two solutions."};
    },
  },
  eigen: {
    title:"Track eigenvectors through a matrix transformation",
    prompt:"Predict which directions are preserved under the matrix, and which vectors reverse direction. Set either eigenvalue to zero.",
    controls:[control("p","Eigenvalue along y = x",-3,3,2),control("q","Eigenvalue along y = −x",-3,3,-1),control("v","Second coordinate of a test vector",-3,3,0)],
    evaluate({p,q,v}) {
      const a = (p+q)/2, b = (p-q)/2, im:[number,number] = [a+b*v,b+a*v];
      return {formula:String.raw`A=\begin{pmatrix}${a}&${b}\\${b}&${a}\end{pmatrix}`,
        table:table(["Input vector","Output vector"],[["(1, 1)",`(${p}, ${p})`],["(1, −1)",`(${q}, ${-q})`],[`(1, ${v})`,`(${im.join(", ")})`]]),
        plot:{label:"Eigendirections and the image of a test vector",equalAxes:true,traces:[{points:[[-4,-4],[4,4]],dashed:true},{points:[[-4,4],[4,-4]],dashed:true},
          {points:[[0,0],[1,v]]},{points:[[0,0],im]}],points:[{at:[1,v],label:"v"},{at:im,label:"Av"}]},
        explanation:p===q ? "The matrix is a scalar multiple of the identity, so every nonzero vector is an eigenvector." : "A possible eigenvector must be nonzero. A zero eigenvalue maps such a vector to zero."};
    },
  },
  maclaurin: {
    title:"Build and compare Maclaurin truncations",
    prompt:"Predict which coefficients vanish and how the difference between cos x and its polynomial behaves near zero as you add terms.",
    controls:[control("n","Highest even power",0,8,4,2),control("x","Point to compare",-3,3,1.5,.25)],
    evaluate({n,x}) {
      const factorial = (k:number) => Array.from({length:k},(_,i)=>i+1).reduce((a,b)=>a*b,1);
      const coeffs = Array.from({length:n+1},(_,k)=>k%2 ? 0 : (-1)**(k/2)/factorial(k));
      const polynomial = (t:number) => coeffs.reduce((sum,c,k)=>sum+c*t**k,0);
      return {formula:String.raw`\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots`,
        table:table(["Quantity","Value"],[["cos x",Math.cos(x)],["Truncated value",polynomial(x)],["Signed error (actual minus approximation)",Math.cos(x)-polynomial(x)],
          ...coeffs.map((c,k)=>[`Coefficient of power ${k}`,c ? `${Math.sign(c)}/${factorial(k)}` : 0])]),
        plot:{label:"Cosine and its Maclaurin polynomial",traces:[graph(-3,3,Math.cos),{...graph(-3,3,polynomial),dashed:true}],points:[{at:[x,Math.cos(x)]},{at:[x,polynomial(x)]}]},
        explanation:"The errors shown are numerical comparisons at selected points. A general error bound needs a mathematical argument."};
    },
  },
  integration: {
    title:"Compare arc length, surface area and volume",
    prompt:"Predict which expression uses the slant length and which uses horizontal slices. Change the radius and the final x-coordinate.",
    controls:[control("m","Slope of the edge",1,3,1),control("b","Final x-coordinate",1,5,3)],
    evaluate({m,b}) {
      const s=Math.hypot(1,m);
      return {formula:String.raw`y=${m}x,\quad 0\le x\le ${b}`,
        table:table(["Quantity","Value"],[["Length of sloping edge",b*s],["Curved surface area divided by π",m*b*b*s],["Volume divided by π",m*m*b**3/3]]),
        plot:{label:"Axial cross-section of a surface of revolution",traces:[{points:[[0,0],[b,m*b],[b,-m*b]],closed:true},{points:[[0,0],[b,0]],dashed:true}]},
        explanation:"For revolution about the x-axis, the radius is y. Use a slant element for the curved area, and horizontal width for disk volume."};
    },
  },
  complex: {
    title:"Construct the roots on an Argand diagram",
    prompt:"Predict how many roots there will be and the angle between consecutive roots. Change the argument of the given number and compare the rotation of the root polygon.",
    controls:[control("n","Root order",2,8,4),control("r","Modulus of each root",1,4,2),control("angle","Argument of the given number (degrees)",-180,180,90,15)],
    evaluate({n,r,angle}) {
      const rad = angle*Math.PI/180;
      const theta = (k:number) => (rad+2*Math.PI*k)/n;
      const points = Array.from({length:n}, (_,k):LabPoint=>[r*Math.cos(theta(k)),r*Math.sin(theta(k))]);
      return {formula:String.raw`z^{${n}}=${r**n}e^{i\varphi}`,
        table:table(["Root index","Modulus","Argument (degrees)"],points.map((_,k)=>[k,r,theta(k)*180/Math.PI])),
        plot:{label:"Distinct complex roots connected in order around the origin",equalAxes:true,traces:[{points,closed:true}],points:points.map((at,k)=>({at,label:String(k)}))},
        explanation:"Successive roots are separated by one nth of a full turn. An equivalent argument can differ by a multiple of a full turn."};
    },
  },
  ode: {
    title:"Compare the solution families of a second-order equation",
    prompt:"Predict how the graph changes when the sign of k changes. Set both initial conditions to zero and account for the resulting solution.",
    controls:[control("k","Coefficient k in y″ + ky = 0",-4,4,1),control("a","Initial value y(0)",-2,2,1),control("b","Initial derivative y′(0)",-2,2,0)],
    evaluate({k,a,b}) {
      const w=Math.sqrt(Math.abs(k));
      const y = k>0 ? (x:number)=>a*Math.cos(w*x)+b/w*Math.sin(w*x)
        : k<0 ? (x:number)=>a*Math.cosh(w*x)+b/w*Math.sinh(w*x) : (x:number)=>a+b*x;
      return {formula:String.raw`y''+(${k})y=0,\quad y(0)=${a},\quad y'(0)=${b}`,
        table:table(["Quantity","Value"],[["Auxiliary root type",k>0 ? "Complex conjugates" : k<0 ? "Distinct real roots" : "Repeated zero"],
          ["y(1)",y(1)],["y(2)",y(2)]]),plot:{label:"Solution through the selected initial conditions",traces:[graph(-2,2,y)],points:[{at:[0,a],label:"Initial point"}]},
        explanation:"The auxiliary equation determines the family. The initial value and derivative select a specific solution."};
    },
  },
  density: {
    title:"Connect a density and its cumulative function",
    prompt:"Choose an interval first. Predict the effect of taking one endpoint outside the support. Try a zero-length interval.",
    controls:[control("a","Upper limit of support",1,5,2),control("l","First endpoint",-1,6,.5,.25),control("u","Second endpoint",-1,6,1.5,.25)],
    evaluate({a,l,u}) {
      const cdf=(x:number)=>x<=0 ? 0 : x>=a ? 1 : (x/a)**2;
      const left=Math.min(l,u),right=Math.max(l,u), from=Math.min(a,Math.max(0,left)), to=Math.min(a,Math.max(0,right));
      const density=(x:number)=>2*x/(a*a);
      return {formula:String.raw`f(x)=\frac{2x}{${a}^2}\ \text{for }0\le x\le ${a}\text{, and }0\text{ otherwise}`,
        table:table(["Quantity","Value"],[["F at lower endpoint",cdf(left)],["F at upper endpoint",cdf(right)],["Interval probability",cdf(right)-cdf(left)]]),
        plot:{label:"Density with the probability region outlined and cumulative distribution dashed", traces:[graph(0,a,density),
          {points:[[-1,0],[0,0]]},{points:[[a,0],[6,0]]},{...graph(-1,6,cdf),dashed:true},
          {points:[[from,0],[from,density(from)],[to,density(to)],[to,0]],closed:true}]},
        explanation:"The height of the density is not the probability at a point. The area and the change in the cumulative function agree."};
    },
  },
  inference: {
    title:"Compare a test statistic with its critical region",
    prompt:"Decide whether the alternative is one-sided or two-sided. Compare the cutoffs when the normal population standard deviation is known and when it is estimated from the sample.",
    controls:[control("known","Known population standard deviation (1 = yes)",0,1,0),control("sides","Number of tails",1,2,2),
      control("level","Significance level (%)",1,5,5,4),control("mean","Sample mean",45,55,53,.25)],
    evaluate({known,sides,mean,level=5}) {
      const score=(mean-50)/(8/4);
      const cutoff=level===1 ? (known ? sides===1 ? 2.326348 : 2.575829 : sides===1 ? 2.60248 : 2.94671) : known ? sides===1 ? 1.644854 : 1.959964 : sides===1 ? 1.75305 : 2.13145;
      const reject=(sides===1 ? score : Math.abs(score))>cutoff;
      return {formula:String.raw`H_0:\mu=50,\quad n=16,\quad \text{significance level}=${level}\%\quad H_1:\mu${sides===1 ? ">" : "\\ne"}50`,
        table:table(["Quantity","Value"],[["Reference distribution",known ? "Standard normal" : "t with 15 degrees of freedom"],
          ["Standard error using 8",2],["Test statistic",score],["Positive cutoff",cutoff],["p-value",inferenceP(score,known,sides)],["Decision",reject ? "Reject H₀" : "Insufficient evidence to reject H₀"]]),
        plot:{label:"Test statistic and positive cutoff on a number line",traces:[{points:[[-4,0],[4,0]]}],
          points:[{at:[score,0],label:"Statistic"},{at:[cutoff,0],label:"Cutoff"},...(sides===2 ? [{at:[-cutoff,0] as LabPoint,label:"Cutoff"}] : [])]},
        explanation:"Use the population standard deviation when known. For a normal population with an unknown standard deviation, use the sample estimate and t with n−1 degrees of freedom."};
    },
  },
  chiSquare: {
    title:"Build expected counts for independence",
    prompt:"Move one observed count and predict which row and column totals change. Watch the expected frequency in the opposite cell.",
    controls:[control("a","First observed cell",0,30,12),control("b","Opposite observed cell",0,30,19)],
    evaluate({a,b}) {
      const observed=[[a,14],[18,b]], rows=[a+14,18+b], cols=[a+18,14+b], n=a+b+32;
      const entries=observed.flatMap((row,i)=>row.map((o,j)=>[i,j,o,rows[i]*cols[j]/n]));
      const contribution=(o:number,e:number)=>(o-e)**2/e;
      const result=entries.reduce((sum,[, ,o,e])=>sum+contribution(o,e),0);
      const valid=entries.every(([, , ,e])=>e>=5);
      return {formula:String.raw`E_{ij}=\frac{R_iC_j}{N},\quad \chi^2=\sum\frac{(O-E)^2}{E}`,
        table:table(["Cell","Observed","Expected","Contribution"],[...entries.map(([i,j,o,e])=>[`${i+1},${j+1}`,o,e,contribution(o,e)]),["Total",n,n,result]]),
        explanation:valid ? "Every expected count is at least 5. A two by two independence table has 1 degree of freedom." : "At least one expected count is below 5. Combining both rows or columns of this two by two table leaves no independence test."};
    },
  },
  ranking: {
    title:"Rank paired differences before using the signed-rank statistic",
    prompt:"Change the sign of one difference. Predict whether any absolute ranks change and how the two rank totals change.",
    controls:[control("sign","Sign of the difference with absolute size two",-1,1,-1,2),control("last","Absolute size of the last difference",8,13,8)],
    evaluate({sign,last}) {
      const ds=[4,2*sign,-7,1,last];
      const ranked=ds.map(Math.abs).sort((a,b)=>a-b);
      const entries=ds.map(d=>[d,Math.abs(d),ranked.indexOf(Math.abs(d))+1]);
      const positive=entries.filter(([d])=>d>0).reduce((sum,[,,rank])=>sum+rank,0);
      const negative=15-positive;
      return {table:table(["Difference","Absolute difference","Rank","Sign"],entries.map(([d,a,r])=>[d,a,r,d>0 ? "+" : "−"])),
        formula:String.raw`W^+=${positive},\quad W^-=${negative},\quad T=\min(W^+,W^-)=${Math.min(positive,negative)}`,
        explanation:"Rank the absolute differences, then restore their signs. This exercise uses distinct nonzero differences."};
    },
  },
  pgf: {
    title:"Construct the distribution of a sum from coefficient products",
    prompt:"Choose the power of t to extract. Predict which pairs of outcomes contribute before changing either distribution.",
    controls:[control("w","Weight of X = 2 (other weights 2 and 3)",0,8,5),control("v","Weight of Y = 1 out of 5",0,5,2),control("t","Power to extract",0,3,2)],
    evaluate({w,v,t}) {
      const a=[2,3,w],b=[5-v,v],d=5*(5+w);
      const numerators=[0,0,0,0];
      const rows=a.flatMap((ai,i)=>b.map((bj,j)=>{
        const weight=ai*bj;
        numerators[i+j]+=weight;
        return [i,j,i+j,`${weight}/${d}`,i+j===t ? "Included" : "Other power"];
      }));
      const dist=numerators.map((n,x)=>({x,p:fraction(n,d)}));
      const moment=distributionMoments(dist);
      return {formula:String.raw`G_{X+Y}(t)=${pgfTex(dist)},\quad [t^{${t}}]G_{X+Y}(t)=${fractionTex(dist[t].p)}`,
        table:table(["X","Y","Power","Product","Selected power"],[...rows,["Sum of probabilities","","",numerators.reduce((s,x)=>s+x,0)/d,"Normalisation"],
          ["Mean","","",probabilityValue(moment.mean),"Sum distribution"],["Variance","","",probabilityValue(moment.variance),"Sum distribution"]]),
        explanation:"Each coefficient sums the products from pairs with the corresponding total. Multiplication uses independence. The coefficients sum to one."};
    },
  },
} satisfies Record<string, Lab>;

export type FurtherLabId = keyof typeof furtherLabs;

export function furtherLab(id: FurtherLabId): Lab {
  return furtherLabs[id];
}
