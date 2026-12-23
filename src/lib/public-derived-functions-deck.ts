import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {polynomial} from "./public-derived-functions-tools";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const power="diff-power-rule",points="diff-stationary-coordinates",turns="diff-classify-turns",
  sketch="diff-sketching-with-turns",lines="coordinate-equations",perp="coordinate-perpendicular";
const math=(s:string)=>s.replaceAll("−","-").replace(/[²³⁴⁵⁶]/g,c=>"^"+("²³⁴⁵⁶".indexOf(c)+2));
const expression=(c:number[])=>math(polynomial(c));
const rule=(v:number[])=>expression(v.slice(0,4));
const prime=([a,b,c]:number[])=>expression([3*a,2*b,c]);
const slope=([a,b,c]:number[],t:number)=>3*a*t*t+2*b*t+c;
const height=([a,b,c,d]:number[],t:number)=>((a*t+b)*t+c)*t+d;

section("From a tangent to a function",power,4,[1,3],"At each x, the derivative gives the gradient of the tangent. Graph these gradients as heights on a new set of axes.",
  ["Make a new graph","For ~y=x^2~ the gradients at −1, 0 and 1 are −2, 0 and 2. These become (−1, −2), (0, 0), (1, 2) on the line ~y=2x~. We write ~\\frac{dy}{dx}=2x~."]);
ask("Read the new height","On ~y=2x^2~ the tangent at x = 1 passes through (0, −2) and (2, 6). Enter the height of the curve at 1, then the height on the derivative graph at 1.",
  "dfPower",[2,2,1,0],[2,4],"Substitute 1 for the curve height. Use rise divided by run for the derivative.",
  "The curve height is ~2(1)^2=2~. The tangent has rise 8 and run 2.","The gradient is 4, so the derivative graph passes through (1, 4).","ordered");
ask("Reflect the contact","On ~y=2x^2~ the tangent at x = −1 passes through (−2, 6) and (0, −2). Give the height and then the gradient at x = −1.",
  "dfPower",[2,2,-1,0],[2,-4],"The height is unchanged by reflection. The slope changes sign.",
  "Substitution gives height 2. Reading left to right gives rise −8 and run 2.","The gradient is −4. The curve rises on the right but falls on the left.","ordered");
ask("A derivative table","The gradients of ~y=2x^2~ at x = −1, 0 and 1 are −4, 0 and 4. They lie on the straight line ~g(x)=mx+c~. Give m, then c.",
  "dfPower",[2,2,0,1],[4,0],"Look at the change in gradient over a unit step.",
  "A step of 1 in x adds 4 to the gradient. At x = 0 the gradient is zero.","So the derived function is ~g(x)=4x~.","ordered");
ask("Which graph is which?","For ~y=2x^2~, which descriptions fit its derivative? Select all that apply.",
  "dfPower",[2,2,1.5,0],"A straight line|Negative for x below zero|Zero at the turn","Try switching graphs at x = −1, 0 and 1.",
  "The derivative is ~4x~, a straight line through the origin.","It is negative when x is negative, zero at the turn and positive for positive x.",
  ["A straight line","Always positive","Negative for x below zero","Zero at the turn"]);

section("Multiply, then lower",power,5,[5,10,16],"For a positive whole number n, multiply the coefficient by n and lower the index by one. The derivative of a constant is zero.",
  ["One term","For ~y=\\frac{3}{4}x^4~, the derivative is ~\\frac{3}{4}\\times4x^3=3x^3~. At x = −2 the gradient is ~3(-2)^3=-24~. The coefficient can be a fraction."]);
function monomial(a:number,n:number,x:number,task:"rule"|"value"|"pair"|"recover"){
  const f=expression([a,...Array<number>(n).fill(0)]);
  const k=a*n,d=expression([k,...Array<number>(Math.max(0,n-1)).fill(0)]);
  const m=n?k*x**(n-1):0,seed=[a,n,x,0];
  const why=n>1?"Multiply "+a+" by "+n+" to get "+k+". Lower the power from "+n+" to "+(n-1)+".":n?"The slope of a straight line is the coefficient of x.":"The function is constant. Moving horizontally never changes its height.";
  const label=" · "+(cards.length+1);
  if(task==="rule")ask("Write the derivative"+label,"Find ~\\frac{dy}{dx}~ for ~y="+f+"~. Enter the derivative only.",
    "dfPower",seed,d,"Keep the sign of the coefficient and check for a constant.",why,"Thus ~\\frac{dy}{dx}="+d+"~.",n>1?"expression":undefined);
  if(task==="value")ask("Gradient at a point"+label,"Find the gradient of ~y="+f+"~ at x = "+x+".",
    "dfPower",seed,m,"Differentiate first. Use brackets around a negative input.",why,
    "The derivative is ~"+d+"~. "+(n>1?"At this input it gives ~"+k+"("+x+")^{"+(n-1)+"}="+m+"~.":"This gives "+m+" at every input."));
  if(task==="pair")ask("Read the two graphs"+label,"For ~y="+f+"~ at x = "+x+", give y, then the gradient.",
    "dfPower",seed,[a*x**n,m],"Use the original power for height and a power one lower for slope.",
    "Substitution gives ~"+a+"("+x+")^{"+n+"}="+(a*x**n)+"~.","Differentiate to get ~"+d+"~. Its value at "+x+" is "+m+".","ordered");
  if(task==="recover")ask("Work backwards"+label,"A curve ~y=ax^{"+n+"}~ has gradient "+m+" at x = "+x+". Find a.",
    "dfPower",[1,n,x,0],a,"Leave a in place while you differentiate.",
    "The gradient is ~"+n+"ax^{"+(n-1)+"}~. At the given input, ~"+(n*x**(n-1))+"a="+m+"~.",
    "Divide both sides by "+(n*x**(n-1))+" to get a = "+a+". Change the coefficient to check.");
}
monomial(3,2,1,"rule");
monomial(-4,3,1,"rule");
monomial(2,5,1,"rule");
monomial(7,1,-2,"rule");
monomial(-9,0,1,"rule");
monomial(-0.5,4,-1,"value");
monomial(0.25,4,2,"rule");
monomial(-1.5,2,2,"value");
monomial(3,3,-2,"value");
monomial(-2,4,-2,"value");
monomial(0.5,6,0,"rule");
monomial(2,3,-1,"pair");
monomial(-3,2,2,"pair");
monomial(0.5,4,-2,"pair");
monomial(-1,5,1,"pair");
monomial(4,2,1.5,"value");
monomial(6,1,0,"value");
monomial(5,0,2,"value");
monomial(3,3,2,"recover");
monomial(-2,4,1,"recover");
monomial(-0.5,2,-2,"recover");
monomial(1.5,4,2,"recover");

section("Sums and missing coordinates",power,8,[27,34,40],"Differentiate up to three terms separately. To find a point from its gradient, solve the derivative equation for x, then put x in the original rule.",
  ["Two different substitutions","For ~y=3x^2-5x+1~ the derivative is ~6x-5~. A gradient of 7 means ~6x-5=7~, so x = 2. The original expression gives y = 3. The point is (2, 3)."]);
function sum(v:number[],task:"rule"|"pair"|"point"){
  const [,b,c,,x]=v,d=prime(v),m=slope(v,x),y=height(v,x);
  const suffix=" · "+(cards.length+1);
  if(task==="rule"){
    const terms=v.slice(0,4).flatMap((k,i)=>k?[i===3?"0":expression([k*(3-i),...Array<number>(2-i).fill(0)])]:[]);
    ask("Differentiate the sum"+suffix,"Find the derivative of ~y="+rule(v)+"~. Enter an expression in x.",
      "dfCurve",[...v,0],d,"Keep each sign. Identify any constant before starting.",
      "In order, the separate derivatives are ~"+terms.join(",\\quad ")+"~.","Combining them gives ~"+d+"~.","expression");
  }else if(task==="pair"){
    ask("Value and rate"+suffix,"At x = "+x+" on ~y="+rule(v)+"~, give y followed by the gradient.",
      "dfCurve",[...v,0],[y,m],"Substitute into two different expressions.",
      "The original expression at x = "+x+" gives y = "+y+".","Differentiate term by term to get ~"+d+"~. Substituting "+x+" gives gradient "+m+".","ordered");
  }else{
    ask("Recover the point"+suffix,"Find the point on ~y="+rule(v)+"~ where the gradient is "+m+". Give x, then y.",
      "dfCurve",[...v.slice(0,4),0,0],[x,y],"Set the derivative equal to the given gradient. Finish on the height graph.",
      "Solve ~"+d+"="+m+"~. This gives ~"+(2*b)+"x="+(m-c)+"~, so x = "+x+".",
      "Using x = "+x+" in the original curve gives y = "+y+". The point is ("+x+", "+y+").","ordered");
  }
}
sum([0,3,4,-7,1],"rule");
sum([1,0,-8,6,2],"rule");
sum([-1,2,3,0,-1],"rule");
sum([0,-0.5,5,12,1],"rule");
sum([2,-4,0,-1,0],"rule");
sum([-0.5,3,0,0,2],"rule");
sum([0,-2,5,1,2],"pair");
sum([1,0,-3,4,-2],"pair");
sum([2,1,-4,0,-1],"pair");
sum([-1,0,6,-2,0],"pair");
sum([0,0.25,3,-5,4],"pair");
sum([0,-1.5,-2,8,-2],"pair");
sum([-0.5,0,2,1,2],"pair");
sum([0,2,3,-1,2],"point");
sum([0,-1,4,6,-1],"point");
sum([0,0.5,-5,1,4],"point");
sum([0,-2,3,-6,0.5],"point");
sum([0,3,0,-5,-2],"point");
sum([0,-0.5,0,8,3],"point");

section("Expand before differentiating",power,7,[46,52,62],"Expand the brackets, collect equal powers and only then use the power rule. Check the expanded form at one input.",
  ["Preserve the middle terms","For ~y=(x-3)(x+5)~, collect ~x^2+5x-3x-15=x^2+2x-15~. The derivative is ~2x+2~. Multiplying the separate derivatives would incorrectly give 1."]);
ask("Width and length","A rectangle has sides x + 1 and x + 4 metres. At x = 2, give its area in square metres and then the rate of change of area with respect to x in metres.",
  "dfCurve",[0,1,5,4,2,0],[18,9],"Expand the product before differentiating.",
  "The area is ~A=(x+1)(x+4)=x^2+5x+4~. At 2 the area is 3 × 6 = 18.",
  "The derivative is ~2x+5~, so the rate is 9 square metres per metre, or 9 m²/m = 9 m.","ordered");
function product(u:number,v:number,w:number,z:number,t:number,cubic=false,task:"rule"|"pair"|"value"="rule"){
  const first=u*w,middle=u*z+v*w,last=v*z;
  const row=cubic?[first,middle,last,0]:[0,first,middle,last];
  const form=(cubic?"x":"")+"("+expression([u,v])+")("+expression([w,z])+")";
  const work="The cross terms give ~("+u+")("+z+")+("+v+")("+w+")="+middle+"~. "+(cubic?"Include the outer x. ":"")+"This gives ~y="+rule(row)+"~.";
  const d=prime(row),m=slope(row,t),y=height(row,t),prompt="For ~y="+form+"~, ";
  const title=(cubic?"Three factors":"Two brackets")+" · "+(cards.length+1);
  const hint="Multiply the first terms, both cross terms and the last terms."+ (cubic?" Remember the factor x outside.":"");
  if(task==="rule")ask(title,prompt+"find the derivative as an expression in x.",
    "dfCurve",[...row,t,0],d,hint,work,"Differentiate the collected terms to obtain ~"+d+"~.","expression");
  else if(task==="pair")ask(title,prompt+"give the height and then the gradient at x = "+t+".",
    "dfCurve",[...row,t,0],[y,m],hint,work,
    "The derivative is ~"+d+"~. Substitution in the original rule and its derivative gives "+y+" and "+m+" respectively.","ordered");
  else ask(title,prompt+"find the gradient at x = "+t+".",
    "dfCurve",[...row,t,0],m,hint,work,"The derivative is ~"+d+"~. At x = "+t+" it gives "+m+".");
}
product(1,2,1,5,1);
product(1,-3,1,4,-1);
product(1,-4,1,-2,3);
product(1,-3,1,3,1);
product(1,-2,1,-2,2);
product(2,1,1,-4,1,false,"value");
product(3,-2,1,2,0,false,"value");
product(2,-1,2,1,-1,false,"value");
product(-1,5,1,1,2,false,"value");
product(2,3,1,-1,2,false,"pair");
product(1,1,1,2,0,true);
product(1,-1,1,4,0,true);
product(1,-2,1,-3,1,true);
product(1,3,1,-3,1,true);
product(1,2,1,2,2,true);
product(2,1,1,-2,2,true);
product(-1,3,1,3,-1,true);
product(1,-4,2,-1,1,true);
product(1,5,1,-2,1,true);
product(1,3,1,-1,2,true,"value");
product(1,-2,1,-2,-1,true,"value");
product(1,4,1,-4,0,true,"value");
product(2,1,1,3,1,true,"value");
product(1,-1,2,3,-2,true,"value");
product(-1,2,1,4,2,true,"value");
product(1,1,1,-5,3,true,"value");
product(1,-3,1,5,-1,true,"value");
product(2,-3,1,-1,0.5,true,"value");
product(1,1,1,-2,3,true,"pair");

section("Find all points with a given slope",points,6,[76,80,83],"Set the derivative equal to the target gradient. When the equation is quadratic, look for both solutions and check the allowed inputs.",
  ["A pair of contacts","For ~y=x^3-4x~, a gradient of 8 gives ~3x^2-4=8~, so ~x^2=4~. Both −2 and 2 work. Substitution gives the two distinct points (−2, 0) and (2, 0)."]);
ask("Which input is missing?","On ~y=x^3+2x~, the gradient is 29 at x = 3. Give the other x with this gradient, then the corresponding y.",
  "dfCurve",[1,0,2,0,3,0],[-3,-33],"The derivative contains a square. Consider both signs.",
  "Solve ~3x^2+2=29~ to get ~x^2=9~. The other input is −3.",
  "The original height there is ~(-3)^3+2(-3)=-33~.","ordered");
ask("Parallel to a rising line","For ~y=x^2-2x+8~, find the point where the tangent is parallel to ~y=6x-5~. Give x, then y.",
  "dfTangent",[0,1,-2,8,1,0,0],[4,16],"Parallel lines have equal slopes. Ignore the given intercept.",
  "Solve ~2x-2=6~, giving x = 4.","The height is 16 − 8 + 8 = 16. The point is (4, 16).","ordered");
ask("Parallel to a falling line","Find the point on ~y=5+4x-2x^2~ where the tangent is parallel to ~y=1-8x~. Give x, then y.",
  "dfTangent",[0,-2,4,5,0,0,0],[3,-1],"Set the derivative to −8.",
  "Solving ~4-4x=-8~ gives x = 3.","Substitution gives y = 5 + 12 − 18 = −1.","ordered");
ask("Use both signs","On ~y=x^3-6x+2~, find both points with gradient 6. Give the two y-values in order of increasing x.",
  "dfTangent",[1,0,-6,2,-2,2,1],[6,-2],"Solve for both x-values before calculating either height.",
  "From ~3x^2-6=6~ we have ~x^2=4~, so x = −2 or x = 2.",
  "At −2 the height is −8 + 12 + 2 = 6. At 2 it is 8 − 12 + 2 = −2.","ordered");
ask("Same gradient, different heights","For ~y=2x^3-3x^2~, give both points with gradient 12. Enter x then y for each point, starting with the smaller x.",
  "dfTangent",[2,-3,0,0,0,1,1],[-1,-5,2,4],"Divide the derivative equation by 6 and factorise.",
  "From ~6x^2-6x=12~ we get ~(x-2)(x+1)=0~.","The inputs −1 and 2 give heights −5 and 4. Both tangents have slope 12.","ordered");
ask("Stay on the positive side","On the part of ~y=12x-x^3~ where x is positive, find the point with gradient −15. Give x then y.",
  "dfCurve",[-1,0,12,0,1,0],[3,9],"Solve for both signs first. Use the restriction to choose one.",
  "The equation ~12-3x^2=-15~ gives x = ±3. Keep x = 3.","The height is 36 − 27 = 9.","ordered");
ask("Exactly one input","On ~y=x^3-6x^2+5~, find the point where the gradient is −12. Give x, then y.",
  "dfCurve",[1,-6,0,5,0,0],[2,-11],"Rearrange the derivative equation to make a perfect square.",
  "Solving ~3x^2-12x=-12~ gives ~3(x-2)^2=0~, so x = 2 only.","At 2 the height is 8 − 24 + 5 = −11.","ordered");
ask("Two answers in either order","Find both x-values where the gradient of ~y=x^3+3x^2-1~ is 9.",
  "dfCurve",[1,3,0,-1,0,1],[-3,1],"Factorise after dividing by 3.",
  "From ~3x^2+6x=9~ we have ~x^2+2x-3=0~.","The factors are ~(x+3)(x-1)~, so x = −3 or x = 1.");

section("Equations of tangents",lines,5,[85,93],"Take the gradient from the derivative and a point from the curve. Use both in the equation of a straight line.",
  ["Find the intercept","At x = 2 on ~y=x^2+3~ the height is 7 and the gradient is 4. For ~y=4x+c~, solve ~7=8+c~. The tangent is ~y=4x-1~."]);
ask("A line needs two facts","A tangent to ~y=x^2+2~ at x = 1 has gradient 2. Which facts about the tangent are true? Select all that apply.",
  "dfTangent",[0,1,0,2,1,0,0],"Passes through (1, 3)|Has y-intercept 1","Put the point of contact in y = 2x + c.",
  "The point has y = 3. At x = 1, the line must satisfy 3 = 2 + c.",
  "The intercept is 1 and the line is y = 2x + 1. The curve itself has intercept 2.",
  ["Passes through (1, 3)","Has y-intercept 2","Has y-intercept 1","Has gradient 3"]);
function tangent(v:number[]){
  const x=v[4],m=slope(v,x),y=height(v,x),b=y-m*x;
  ask("Tangent coefficients · "+(cards.length+1),"The tangent to ~y="+rule(v)+"~ at x = "+x+" is ~y=mx+c~. Give m, then c.",
    "dfTangent",[...v,0,0],[m,b],"Use the point on the curve to determine the intercept. The intercept can be negative.",
    "At x = "+x+" the height is "+y+". The derivative ~"+prime(v)+"~ gives m = "+m+".",
    "So ~c=y-mx="+y+"-("+m+")("+x+")="+b+"~. Check that the line contains ("+x+", "+y+").","ordered");
}
tangent([0,2,3,-4,1]);
tangent([0,-1,2,5,-1]);
tangent([1,0,-1,2,2]);
tangent([-1,0,4,0,-2]);
tangent([0,0.5,0,3,-2]);
tangent([1,-3,0,6,2]);
tangent([2,0,1,-3,0]);
tangent([0,4,-1,0,0.5]);
ask("Where the tangents meet","On ~y=x^2+1~, draw the tangents at x = −1 and x = 3. Find the intersection of these lines. Give x, then y.",
  "dfTangent",[0,1,0,1,-1,3,1],[1,-2],"Use the derivative 2x twice. Find two line equations and equate their right sides.",
  "At (−1, 2) the slope is −2, giving ~y=-2x~. At (3, 10) it is 6, giving ~y=6x-8~.",
  "Solve ~-2x=6x-8~ to get x = 1. Either line gives y = −2.","ordered");

section("Optional · a perpendicular line",perp,2,[94],"The normal is perpendicular to the tangent at the point of contact. For non-zero finite slopes their product is −1.",
  ["A vertical exception","At the lowest point (0, 3) on ~y=x^2+3~, the tangent is y = 3. The normal is the vertical line x = 0, which has no finite gradient."]);
ask("Normal at a point","The normal to ~y=x^2-1~ at x = 1 is ~y=mx+c~. Give m then c.",
  "dfTangent",[0,1,0,-1,1,0,2],[-0.5,0.5],"The tangent slope is 2. Take its negative reciprocal.",
  "At (1, 0) the tangent slope is 2, so the normal slope is −0.5.",
  "The line must satisfy 0 = −0.5 + c. Thus c = 0.5.","ordered");

section("Stationary points and sketches",turns,5,[95,100,101],"At a stationary point the derivative is zero. A change from positive to negative gives a local maximum. Negative to positive gives a local minimum.",
  ["Trace a sign change","For ~y=2x^2-8x+3~, solve ~4x-8=0~. The slope is negative before x = 2 and positive after. The point (2, −5) is a minimum. The value −5 comes from the original curve."]);
function quadraticTurn(b:number,c:number,d:number){
  const v=[0,b,c,d],x=-c/(2*b),y=height(v,x),kind=b>0?"minimum":"maximum";
  ask("Classify by sign · "+(cards.length+1),"Find the stationary point of ~y="+rule(v)+"~. Enter x, y and a code for its type (1 for a minimum, 2 for a maximum).",
    "dfTurns",[...v,0,0],[x,y,b>0?1:2],"Solve for zero gradient. Check the sign of the slope on both sides.",
    "Solving ~"+prime(v)+"=0~ gives x = "+x+". The original rule gives y = "+y+".",
    "The derivative goes from "+(b>0?"negative to positive":"positive to negative")+", so ("+x+", "+y+") is a "+kind+" (code "+(b>0?1:2)+").","ordered");
}
quadraticTurn(1,-6,4);
quadraticTurn(-2,4,7);
quadraticTurn(2,8,-3);
quadraticTurn(-1,-3,6);
quadraticTurn(0.5,1,5);
function cubicTurns(v:number[],left:number,right:number){
  const [a]=v;
  const work="Set ~"+prime(v)+"=0~. Factor as ~"+(3*a)+"("+expression([1,-left])+")("+expression([1,-right])+")=0~. The inputs are "+left+" and "+right+".";
  for(const kind of ["maximum","minimum"]){
    const high=kind==="maximum",x=high===(a>0)?left:right,y=height(v,x);
    ask("Local "+kind+" · "+(cards.length+1),"Sketch ~y="+rule(v)+"~ with both stationary points. Give x and then y for the local "+kind+".",
      "dfTurns",[...v,0,0],[x,y],"Look for a change from "+(high?"positive to negative":"negative to positive")+" in the derivative. Trace just before and after each zero.",
      work,"The derivative signs from left to right are "+(a>0?"+, −, +":"−, +, −")+". The "+kind+" is at x = "+x+". Substitution gives ("+x+", "+y+").","ordered");
  }
}
cubicTurns([1,0,-3,5],-1,1);
cubicTurns([-1,0,12,-5],-2,2);
cubicTurns([1,-3,0,2],0,2);
cubicTurns([1,6,0,-2],-4,0);
cubicTurns([2,0,-6,1],-1,1);
cubicTurns([-1,3,9,0],-1,3);
cubicTurns([1,-6,9,0],1,3);

section("Optional · a flat crossing",sketch,2,[114],"A horizontal tangent can occur without a turn. Check the signs on each side before labelling the sketch.",
  ["Same sign on both sides","For ~y=-x^3~, the derivative ~-3x^2~ is negative on both sides of 0. The graph flattens at the origin but still decreases."]);
ask("A stationary crossing","For ~y=x^3+2~, find the stationary point and the number of turning points. Give x, y and the count.",
  "dfTurns",[1,0,0,2,0,0],[0,2,0],"Does the derivative change sign when x passes through zero?",
  "The derivative is ~3x^2~, so x = 0 gives a horizontal tangent at height 2.",
  "On both sides the derivative is positive. The graph rises through (0, 2) and has no turning points.","ordered");

section("Optimise within the possible range",points,7,[115,118,120],"Translate the constraints into a domain. Test stationary points inside it and compare with the behaviour at the ends.",
  ["A strip of fencing","Use 20 m of fence for three sides of a rectangle beside a wall. With two widths x the area is ~20x-2x^2~. Its derivative ~20-4x~ changes from positive to negative at 5. The area tends to zero at either end of 0 < x < 10. The maximum is 50 m²."]);
ask("Ball above the court","A ball has height ~h=20t-5t^2~ metres for 0 ≤ t ≤ 4 seconds. Give the time of its highest point, then the height there.",
  "dfBall",[20,1,0],[2,20],"Find when vertical velocity is zero. Check the endpoints too.",
  "The velocity ~20-10t~ changes from positive to negative at t = 2.",
  "The height is 40 − 20 = 20 m, compared with zero at launch and landing.","ordered");
ask("Before and after the peak","For ~h=24t-5t^2~, give the vertical velocities in m/s at 1.4 s and 3.4 s, then the time of maximum height in seconds.",
  "dfBall",[24,1.4,1],[10,-10,2.4],"The velocity is signed. Zero velocity separates ascent from descent.",
  "The derivative ~24-10t~ gives 10 and −10 at the two times.",
  "It decreases through zero when t = 24 ÷ 10 = 2.4 s. This is the peak.","ordered");
ask("A display frame","A rectangular frame has perimeter 24 m. If its width is x metres, give the width that maximises the enclosed area, then the area in m².",
  "dfTurns",[0,-1,12,0,3,0],[6,36],"The length is 12 − x. Restrict the model to 0 < x < 12.",
  "The area is ~12x-x^2~ with derivative ~12-2x~. The derivative changes from positive to negative at 6.",
  "Both sides are then 6 m, giving 36 m². Near either end of the allowed interval the area tends to zero.","ordered");
ask("A tray with no lid","Cut squares of side x cm from all four corners of a 24 cm square sheet. Fold the sides up. Which statements hold for a tray with positive volume? Select all that apply.",
  "dfFold",[24,3,30,1],"Base side is 24 − 2x|Height is x|0 < x < 12","Look at the two cuts on each edge of the net.",
  "Each base side loses x from both ends. The raised side has height x.",
  "The dimensions x and 24 − 2x must both be positive. The volume is x times the square of the base side.",
  ["Base side is 24 − 2x","Height is x","0 < x < 12","A 12 cm cut gives a usable tray"]);
ask("Change the cut","For a 24 cm square sheet the tray volume is ~V=x(24-2x)^2~. At x = 3 give the volume in cm³, then its derivative in cm².",
  "dfFold",[24,3,30,0],[972,108],"Check the base side and expand before differentiating.",
  "The base side is 18 cm, so the volume is 3 × 18² = 972 cm³. Expand to ~576x-96x^2+4x^3~.",
  "The derivative ~576-192x+12x^2~ at 3 gives 576 − 576 + 108 = 108 cm².","ordered");
ask("Select the feasible root","A tray has volume ~x(24-2x)^2~ cm³ for 0 < x < 12. Give the best cut in cm, then the maximum volume in cm³.",
  "dfFold",[24,5,45,0],[4,1024],"Factorise the derivative and reject a root that collapses the base.",
  "The derivative is ~12(x-4)(x-12)~. Only 4 is inside the interval. The derivative changes from positive to negative there.",
  "At 4 the base side is 16 cm. The volume is 4 × 16² = 1024 cm³. At each end the limiting volume is zero.","ordered");

section("Optional · connect chords to derivatives",power,2,[121],"In a short interval, divide the change in height by the non-zero step. Then see what this expression approaches as the step shrinks.",
  ["Cancel before shrinking","For ~y=x^2~ at x = 3 the chord gradient is ~((3+h)^2-9)/h=6+h~ if h is non-zero. The limiting slope is 6. Substituting h = 0 into the original quotient would divide by zero."]);
ask("A short step","On ~y=0.5x^2~ at x = 2, a second point has input 2 + h for h > 0. Which expressions equal the chord gradient? Select all that apply.",
  "tgSecant",[1,2,1,1],"2 + 0.5h|(2h + 0.5h²) / h","Subtract the starting height 2 before dividing by h.",
  "The new height is ~2+2h+0.5h^2~. The increase is ~2h+0.5h^2~.",
  "Dividing by h gives ~2+0.5h~. The value 2 is the limiting tangent gradient.",
  ["2 + 0.5h","2","(2h + 0.5h²) / h","2h + 0.5h²"]);
ask("A cubic step","On ~y=0.25x^3~, move from 2 to 2 + h with h positive. Which statements hold for every such step? Select all that apply.",
  "tgSecant",[3,2,1,1],"Chord gradient exceeds 3|The gradients approach 3 as h shrinks to zero","Expand the cube, subtract 8 inside the brackets and cancel h.",
  "The chord gradient is ~0.25(12+6h+h^2)=3+1.5h+0.25h^2~.",
  "The extra terms are positive and approach zero with h. The tangent gradient is 3.",
  ["Chord gradient exceeds 3","The gradients approach 3 as h shrinks to zero","The chord gradient is always 3","Set h to zero before dividing"]);

section("Transfer the tray design",points,2,[123],"Use a different sheet size to check whether the same cut is still optimal.",
  ["Scale the design","Doubling both the starting side and the cut doubles every length. The volume multiplies by eight. A maximum in one design can help predict a maximum in a similar design."]);
ask("A wider sheet","A 36 cm square sheet makes an open tray with volume ~x(36-2x)^2~ cm³. Give the cut that maximises volume, then the volume in cm³.",
  "dfFold",[36,5,45,0],[6,3456],"Use 0 < x < 18 and test the sign of the derivative.",
  "Differentiate ~1296x-144x^2+4x^3~ to get ~12(x-6)(x-18)~. Only 6 is inside the interval. The slope changes from positive to negative.",
  "The maximum volume is 6 × 24² = 3456 cm³. Both limiting volumes are zero.","ordered");

section("Independent check",turns,5,[124,125,126],"Check a derivative, a tangent and the type of a stationary point.");
ask("Exit · differentiate","Find the derivative of ~y=3x^3-7x+4~. Enter an expression in x.",
  "dfCurve",[3,0,-7,4,1,0],"9x^2 - 7","Treat each term separately.",
  "The derivative of the cubic term is ~9x^2~. The linear term contributes −7.","The constant contributes zero, so the derivative is ~9x^2-7~.","expression");
ask("Exit · line coefficients","For ~y=2x^2-5x+3~, the tangent at x = 2 has equation ~y=mx+c~. Give m then c.",
  "dfTangent",[0,2,-5,3,2,0,0],[3,-5],"Find the gradient and the point of contact.",
  "The derivative is ~4x-5~, giving m = 3. The height at 2 is 1.",
  "Solve 1 = 3 × 2 + c to get c = −5.","ordered");
ask("Exit · identify a minimum","Give the coordinates of the local minimum of ~y=x^3-12x+6~. Enter x then y.",
  "dfTurns",[1,0,-12,6,0,0],[2,-10],"Find both stationary inputs. Look for the change from falling to rising.",
  "From ~3x^2-12=0~ we have x = ±2. The derivative changes from negative to positive at 2.",
  "Substitution gives 8 − 24 + 6 = −10. The minimum is at (2, −10).","ordered");

export const derivedDeck=assemble(course[104],groups,cards,{model:"dfCurve",seed:[1,0,-3,0,1,0]},{
  hook:"If a graph records the slope of a path at every step, where will the path turn?",
  objective:"Differentiate powers and simple sums, find gradients and classify stationary points using changes of sign.",
  success:"I can move between height and gradient graphs, find a tangent and justify a maximum or minimum in context.",
  codes:"Extended · E2.12 · E3.5 · E3.6 · E3.7 for the optional normal",
  homework:"Sketch y = x³ − 3x² + 4. Mark both stationary points, showing how you classified them. Draw the tangent at x = 1 and check its intercept. Then investigate which cut gives the greatest tray volume for a 30 cm square.",
  examples,notes:[
    ["Power rule","For a positive integer n, ~\\frac{d}{dx}(ax^n)=anx^{n-1}~. A constant has derivative zero. Apply the rule separately to up to three terms."],
    ["At a point","Use the curve for the height and its derivative for the slope. For a required slope, solve the derivative equation first. Include every allowed input."],
    ["Tangent","At ~(a,b)~ with gradient m, the tangent satisfies ~y-b=m(x-a)~. For two tangents solve the two straight-line equations together."],
    ["Stationary","Solve ~\\frac{dy}{dx}=0~. Check the signs on either side. Positive to negative means a maximum, negative to positive a minimum. Without a change there is no turn."],
    ["Optimisation","State the domain and units. Compare feasible stationary values with endpoint values or limiting behaviour. Check whether a boundary design is usable."]
  ]
});
