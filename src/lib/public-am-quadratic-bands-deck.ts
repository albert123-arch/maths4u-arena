import {additionalLessons} from "./public-additional-lessons";
import type {AmQuadraticBandsModel} from "./public-am-quadratic-bands-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmQuadraticBandsModel>();
const strip="amQuadStrip",regions="amQuadGaps",touch="amQuadTouch",samples="amQuadSamples";
const cut=(a:number,b:number,c:number,d:number,strict:number)=>[Math.abs(a),Number(a<0),b,c,d,strict,0];
const plot=(a:number,b:number,c:number,d:number,strict:number,t:number)=>[Math.abs(a),Number(a<0),b,c,d,strict,t,0];
const sample=(a:number,b:number,c:number,d:number,strict:number,radius:number,fromZero=0)=>
  [Math.abs(a),Number(a<0),b,c,d,strict,radius,fromZero,0];

section("Find the inputs in a strip",undefined,9,[1,2,4],
  "Draw ~y=q(x)~ and the lines ~y=d~ and ~y=-d~ for ~d>0~. To solve ~|q(x)|\\le d~, keep the points inside the horizontal strip, including its edges. Project these points onto the x-axis. Now reflect the negative part of the parabola upwards. The same inputs put the folded curve on or below ~y=d~.",
  ["Two pieces of one parabola","Solve ~|x^2-13|\\le12~ graphically. On the original curve the lower edge gives ~x^2=1~ and the upper edge gives ~x^2=25~. The vertex is below the strip. Each arm runs through the strip once, so ~-5\\le x\\le-1~ or ~1\\le x\\le5~. The test input 0 fails because its magnitude is 13."]);
ask("Mark all four meetings","Draw ~y=x^2-10~ with ~y=-6~ and ~y=6~. List the four boundary inputs for ~|x^2-10|\\le6~.",strip,plot(1,0,-10,6,0,0),[-4,-2,2,4],
  "Each signed level meets both arms. Project the meeting points onto the x-axis.","The lower edge gives ~x^2-10=-6~, so ~x=\\pm2~. The upper edge gives ~x^2-10=6~, so ~x=\\pm4~.",
  "The four boundaries are ~-4,-2,2,4~. The graph lies in the strip on ~[-4,-2]~ and ~[2,4]~, where square brackets include both ends.");
ask("Select the two pieces","Sketch ~y=|x^2-5|~. Select both intervals that together give its full solution at or below height 4.",strip,plot(1,0,-5,4,0,2),"~-3\\le x\\le-1~|~1\\le x\\le3~",
  "The middle of the folded graph has height 5. Test a point on each side.","The equations ~x^2-5=4~ and ~x^2-5=-4~ give the boundary values ~-3,-1,1,3~.",
  "At ~x=\\pm2~ the magnitude is 1, while at 0 it is 5. The outer arms rise above 4 beyond the extreme points. Keep the two closed pieces.",
  ["~-3\\le x\\le-1~","~-1<x<1~","~1\\le x\\le3~","~x>3~"]);
ask("Switch from below to above","Select every listed input where ~|x^2-5|>4~.",strip,plot(1,0,-5,4,1,1),"-4|0|4",
  "An input that makes the height exactly 4 now fails.","At ~x=\\pm4~ the height is 11. At 0 it is 5. These are strictly above 4.",
  "At ~x=-3~ and ~x=1~ the height is 4, so both are excluded.",["-4","-3","0","1","4"]);
ask("Start with a downward curve","For non-negative x, the solution of ~|5-2x^2|\\le3~ is ~p\\le x\\le q~. Find p, then q.",strip,plot(-2,0,5,3,0,1.5),[1,2],
  "On the right arm the signed height decreases. Locate where it enters and leaves the strip.","At height 3, ~5-2x^2=3~ gives ~x^2=1~. At height ~-3~, we get ~x^2=4~.",
  "The right arm runs through the strip from ~x=1~ to ~x=2~. Both are allowed. The negative interval is outside the requested domain.","ordered");
ask("A strip the graph misses","How many real numbers satisfy ~|x^2+3|\\le2~?",strip,plot(1,0,3,2,0,0),0,
  "Find the smallest height on the parabola.","For all real x, ~x^2+3\\ge3~. Taking its magnitude leaves it unchanged.",
  "Even the minimum exceeds 2. There are no real solutions.");

section("Solve the double inequality",undefined,11,[6,7,8,10],
  "For ~d\\ge0~, write ~-d\\le q(x)\\le d~. Complete the square and isolate the squared expression. A square is always non-negative. If ~0<L<U~, then ~L\\le(x-p)^2\\le U~ asks for distances from p between ~\\sqrt L~ and ~\\sqrt U~. Include both sides of p.",
  ["A translated pair of intervals","Solve ~|x^2+6x+4|\\le4~. Write ~-4\\le(x+3)^2-5\\le4~, hence ~1\\le(x+3)^2\\le9~. The distance from ~-3~ is between 1 and 3 inclusive. Therefore ~-6\\le x\\le-4~ or ~-2\\le x\\le0~. The midpoint ~-3~ is outside both intervals."]);
ask("Translate the strip","Solve ~|x^2-6x+4|\\le4~. Enter the four endpoints in increasing order.",regions,cut(1,-6,4,4,0),[0,2,4,6],
  "The axis of symmetry is ~x=3~. Complete the square about that line.","The condition is ~-4\\le(x-3)^2-5\\le4~, or ~1\\le(x-3)^2\\le9~.",
  "The distance from 3 lies between 1 and 3. Thus ~0\\le x\\le2~ or ~4\\le x\\le6~.","ordered");
ask("Order the negative endpoints","Write the solution to ~|4x^2-5|\\le4~ as two closed intervals. Give all four endpoints in increasing order.",regions,cut(4,0,-5,4,0),["-3/2","-1/2","1/2","3/2"],
  "A larger distance to the left gives a smaller x-coordinate.","The inequality gives ~1\\le4x^2\\le9~, hence ~1/4\\le x^2\\le9/4~.",
  "The intervals are ~-3/2\\le x\\le-1/2~ and ~1/2\\le x\\le3/2~. They mirror each other about zero.","ordered");
ask("Keep both radical intervals","Select the two intervals that solve ~|x^2+4x-1|\\le2~.",regions,cut(1,4,-1,2,0),
  "~-2-\\sqrt7\\le x\\le-2-\\sqrt3~|~-2+\\sqrt3\\le x\\le-2+\\sqrt7~",
  "Find the permitted distances from ~-2~. Keep the radicals exact.","The quadratic is ~(x+2)^2-5~. The strip gives ~3\\le(x+2)^2\\le7~.",
  "To the left of ~-2~, subtract the larger distance first. To the right, add the smaller distance first. The intervals are ~[-2-\\sqrt7,-2-\\sqrt3]~ and ~[-2+\\sqrt3,-2+\\sqrt7]~.",
  ["~-2-\\sqrt7\\le x\\le-2-\\sqrt3~","~-2-\\sqrt3\\le x\\le-2+\\sqrt3~","~-2+\\sqrt3\\le x\\le-2+\\sqrt7~","~2+\\sqrt3\\le x\\le2+\\sqrt7~"]);
ask("A redundant lower condition","Solve ~|2x^2-8x+7|\\le7~. Find the lower and upper endpoints of the single interval.",regions,cut(2,-8,7,7,0),[0,4],
  "Check whether the lower bound on the square removes any real inputs.","The quadratic is ~2(x-2)^2-1~. The double inequality reduces to ~-3\\le(x-2)^2\\le4~.",
  "Every real square is at least zero, so the lower bound is automatic. The remaining condition is ~-2\\le x-2\\le2~, giving ~0\\le x\\le4~.","ordered");
ask("Measure the total length","Find the total length of the intervals on which ~2|x^2+2x-9|-3\\le9~.",regions,cut(1,2,-9,6,0),4,
  "Isolate the magnitude. Add the lengths of the allowed pieces and leave the gap out.","The condition is ~|(x+1)^2-10|\\le6~, giving ~4\\le(x+1)^2\\le16~. The distances from ~-1~ range from 2 to 4.",
  "The intervals are ~[-5,-3]~ and ~[1,3]~. Each is 2 units long, so the total length is 4.");

section("Find the regions strictly above",undefined,10,[11,12,14],
  "For ~d\\ge0~, the inequality ~|q(x)|>d~ means ~q(x)>d~ or ~q(x)<-d~. Exclude all equality points. Test one value between each consecutive pair and in the two outer regions. A central region can also work when the original turning point lies below the strip.",
  ["The central region matters","For ~|x^2-10|>6~, either ~x^2>16~ or ~x^2<4~. The solution is ~x<-4~, ~-2<x<2~ or ~x>4~. The point 0 works because ~|-10|>6~. None of the four endpoints works."]);
ask("Find the missing part","A learner gives only ~x<-5~ or ~x>5~ for ~|x^2-13|>12~. Give the left and right endpoints of the missing open interval.",regions,cut(1,0,-13,12,1),[-1,1],
  "Which inputs make the signed quadratic less than −12?","The learner used ~x^2-13>12~, giving ~x^2>25~. The other case is ~x^2-13<-12~.",
  "This gives ~x^2<1~, so the missing part is ~-1<x<1~. Both endpoints give equality.","ordered");
ask("Three open regions","Select every region needed to solve ~|x^2-2x-4|>4~.",regions,cut(1,-2,-4,4,1),"~x<-2~|~0<x<2~|~x>4~",
  "Use the distances from 1 and include the possibility of a very small square.","We have ~|(x-1)^2-5|>4~. Hence ~(x-1)^2>9~ or ~(x-1)^2<1~.",
  "The first gives ~x<-2~ or ~x>4~. The second gives ~0<x<2~. All three regions have open ends.",
  ["~x<-2~","~-2<x<0~","~0<x<2~","~2<x<4~","~x>4~"]);
ask("A descending parabola","Which solution fits ~|6-2(x+1)^2|>8~?",regions,cut(-2,-4,4,8,1),"~x<-1-\\sqrt7~ or ~x>-1+\\sqrt7~",
  "The largest signed height is 6. Decide which outside region is possible.","The original quadratic cannot exceed 8. It can fall below ~-8~, giving ~-2(x+1)^2<-14~.",
  "Divide by ~-2~ and reverse the sign. The distance from ~-1~ must exceed ~\\sqrt7~, giving two open rays.",
  ["~x<-1-\\sqrt7~ or ~x>-1+\\sqrt7~","~-1-\\sqrt7<x<-1+\\sqrt7~","All real x","No real x"]);
ask("Use two factorisations","Solve ~|3x^2+2x-3|>2~. Enter the four excluded boundary values in increasing order.",regions,cut(3,2,-3,2,1),["-5/3",-1,"1/3",1],
  "Factorise the two expressions obtained by subtracting and adding 2.","The upper condition is ~(3x+5)(x-1)>0~, giving ~x<-5/3~ or ~x>1~.",
  "The lower condition is ~(3x-1)(x+1)<0~, giving ~-1<x<1/3~. All four endpoints are excluded.","ordered");
ask("No lower crossing","Solve ~|x^2+2x+4|>6~. Which two inequalities describe the rays?",regions,cut(1,2,4,6,1),"~x<-1-\\sqrt3~|~x>-1+\\sqrt3~",
  "Find the minimum of the signed expression first.","The expression is ~(x+1)^2+3~, always positive. Only ~(x+1)^2+3>6~ is possible.",
  "The square exceeds 3, so the distance from ~-1~ exceeds ~\\sqrt3~. Keep the two outer rays.",
  ["~x<-1-\\sqrt3~","~x<-1+\\sqrt3~","~x>-1-\\sqrt3~","~x>-1+\\sqrt3~"]);

section("Investigate a turning height",undefined,11,[16,17,19,20],
  "An equality point need not separate a passing region from a failing one. Test both sides of a tangent. With ~\\le~, a single equality point can join two pieces or be the entire solution. With ~>~, equality can remove a single point. Check zero and negative right sides before splitting the inequality.",
  ["Two pieces become one","Move d upwards in ~|x^2-9|\\le d~. At ~d=8~ the square must lie between 1 and 17, so there is a central gap. At ~d=9~ the lower bound becomes zero. The solution is now ~-3\\sqrt2\\le x\\le3\\sqrt2~, including 0 where the folded curve touches the line."]);
ask("Keep the middle point","Solve ~|x^2-8|\\le8~. Give the left and right endpoints of the full interval.",touch,plot(1,0,-8,8,0,0),[-4,4],
  "Test zero and an input on either side of zero.","The condition is ~0\\le x^2\\le16~. The lower bound includes the square zero.",
  "All inputs from ~-4~ to 4 inclusive work. At 0 the height is exactly 8. There is no break in the interval.","ordered");
ask("Remove just one point","For which inputs is ~|(x-2)^2+3|>3~?",touch,plot(1,2,3,3,1,2),"All real x except 2",
  "Check the minimum of the curve and the strict comparison.","The inside is at least 3, so the condition reduces to ~(x-2)^2>0~.",
  "The square is zero only at 2. Every input on either side works. The solution is ~x<2~ or ~x>2~.",
  ["Only 2","All real x","All real x except 2","Only ~x>2~"]);
ask("A single accepted input","Solve ~|-(x+1)^2-4|\\le4~.",touch,plot(-1,-1,-4,4,0,-1),-1,
  "The entire original curve is below the axis. Write its reflected height.","The magnitude is ~(x+1)^2+4~. To be at most 4, we need ~(x+1)^2\\le0~.",
  "A real square can only meet this condition at zero. Thus ~x=-1~ is the only accepted input.");
ask("Two isolated points","List all real x such that ~|2x^2-2x-4|\\le0~.",strip,plot(2,-2,-4,0,0,-1),[-1,2],
  "A modulus at most zero must equal zero.","Factorise the signed quadratic to obtain ~2(x-2)(x+1)=0~.",
  "Only ~x=-1~ and ~x=2~ work. The interval between them is excluded. For example, the height at 0 is 4.");
ask("When is there a gap?","For which values of d does ~|(x+1)^2-9|\\le d~ have two separate intervals, each of positive length?",touch,plot(1,-1,-9,6,0,-1),"~0<d<9~",
  "At zero there are just two points. Find when the midpoint first joins them.","For ~d\\ge0~ the square lies between ~9-d~ and ~9+d~. To get intervals of positive length, the levels must be distinct, so ~d>0~.",
  "To leave a gap we also need ~9-d>0~. At ~d=9~ the midpoint enters the solution. Thus ~0<d<9~.",
  ["~0\\le d<9~","~0<d\\le9~","~0<d<9~","~d>9~"]);
ask("Inspect the sign first","Which set solves ~2|x^2-3x+1|+5>1~?",strip,plot(1,-3,1,-2,1,1),"Every real x",
  "Find a lower bound for the entire left side.","The left side is at least 5, which is greater than 1. Equivalently, the required magnitude is greater than ~-2~.",
  "Every modulus is non-negative, including at the zeros of the quadratic. Every real input works.",
  ["No real x","Every real x","Only the two zeros","All x except the two zeros"]);

section("Restrict the inputs",undefined,12,[22,23,24,26],
  "Keep exact endpoints while intersecting the real solution with a permitted range. For integer samples, inspect the first and last permitted integers in each piece. For a duration, add the lengths of the permitted intervals. A count of sample times and a length of time measure different things.",
  ["Two short visits","A reading is ~|t^2-4t-1|~ during ~0\\le t\\le5~. It is at most 4 when ~1\\le(t-2)^2\\le9~. The unrestricted pieces are ~[-1,1]~ and ~[3,5]~. The observed pieces are ~[0,1]~ and ~[3,5]~, lasting 3 seconds in total. Whole-second readings pass at 0, 1, 3, 4 and 5."]);
ask("Between consecutive squares","List all integers x for which ~|x^2-8|\\le3~.",samples,sample(1,0,-8,3,0,5),[-3,3],
  "Which perfect squares lie between 5 and 11 inclusive?","The inequality is ~5\\le x^2\\le11~. The only integer square in the range is 9.",
  "Both ~x=-3~ and ~x=3~ give this square. Rounding the lower distance ~\\sqrt5~ down to 2 would admit invalid inputs.");
ask("Count three groups","How many integers x from ~-5~ to 5 inclusive satisfy ~|x^2-9|>5~?",samples,sample(1,0,-9,5,1,5),7,
  "Count the outer groups and the central group separately.","Either ~x^2>14~, giving ~-5,-4,4,5~ in range, or ~x^2<4~, giving ~-1,0,1~.",
  "The three groups contain seven integers altogether. The inputs ~\\pm2~ give equality and are excluded.");
ask("Time within tolerance","A detector is within tolerance when ~|t^2-6t-1|\\le6~. It runs from ~t=0~ to ~t=6~ seconds. Find the total time in tolerance, in seconds.",regions,cut(1,-6,-1,6,0),2,
  "Use x for time in the model. Cut each real interval down to the actual observation period.","The quadratic is ~(t-3)^2-10~, so ~4\\le(t-3)^2\\le16~. The full intervals are ~[-1,1]~ and ~[5,7]~.",
  "Only ~[0,1]~ and ~[5,6]~ are observed. Each lasts one second, so the total is 2 seconds.");
ask("Sample only whole seconds","A warning sounds at whole seconds t from 0 through 6 when ~|t^2-4t-1|>4~. List every time when it sounds.",samples,sample(1,-4,-1,4,1,6,1),[2,6],
  "Read the non-negative half of the sampler. Remember to exclude equality.","The condition becomes ~(t-2)^2>9~ or ~(t-2)^2<1~. The real solution is ~t<-1~, ~1<t<3~ or ~t>5~.",
  "In the observed period, the only whole seconds in these regions are 2 and 6. At 1, 3 and 5 the reading equals 4.");
ask("Design a five-point test","A sampler tests integers from ~-5~ to 5. Find the smallest real d for which at least five of them satisfy ~|x^2-4|\\le d~.",samples,sample(1,0,-4,3,0,5),4,
  "Consider the heights at 0, ~\\pm1~, ~\\pm2~ and ~\\pm3~. Count repeated heights separately.","At ~\\pm2~ the height is 0, at ~\\pm1~ it is 3 and at 0 it is 4. At ~\\pm3~ it reaches 5 and then increases outwards.",
  "Below 4 at most four inputs qualify. At 4 the fifth input, zero, joins them. The minimum is ~d=4~.");
ask("Add the integer solutions","Find the sum of all integer x such that ~|x^2+2x-2|\\le3~.",samples,sample(1,2,-2,3,0,5),-5,
  "Complete the square. Decide which integers lie between the exact boundaries.","We need ~0\\le(x+1)^2\\le6~. Since ~2<\\sqrt6<3~, integer ~x+1~ can range from ~-2~ to 2.",
  "The possible values of x are ~-3,-2,-1,0,1~. Their sum is ~-5~.");

section("Exit check",undefined,7,[28,29,30],
  "Give exact boundaries, decide whether each one is included and explain which regions survive. For a restricted question, return to the original list of possible inputs.",
  ["Check the tangent separately","For ~|x^2-2x|>1~, write ~|(x-1)^2-1|>1~. The two cases are ~(x-1)^2>2~ or ~(x-1)^2<0~. The second is impossible, so ~x<1-\\sqrt2~ or ~x>1+\\sqrt2~. The central point 1 gives equality and does not work."]);
ask("Exit · two closed intervals","Solve ~|x^2-4x-6|\\le6~. Give the four endpoints in increasing order.",regions,cut(1,-4,-6,6,0),[-2,0,4,6],
  "Write the quadratic as a square minus 10.","The strip gives ~4\\le(x-2)^2\\le16~. Keep distances between 2 and 4 from the point 2.",
  "On the left this gives ~-2\\le x\\le0~. On the right it gives ~4\\le x\\le6~. All four endpoints give equality.","ordered");
ask("Exit · a strict cut at the turn","Solve ~|x^2-4|>4~.",touch,plot(1,0,-4,4,1,0),"~x<-2\\sqrt2~ or ~x>2\\sqrt2~",
  "A touch at the central point does not guarantee a passing region beside it.","We require ~x^2-4>4~ or ~x^2-4<-4~. The latter would force ~x^2<0~, which is impossible.",
  "Thus ~x^2>8~. The distance from zero exceeds ~\\sqrt8=2\\sqrt2~. All equality points are excluded.",
  ["~x<-2\\sqrt2~ or ~x>2\\sqrt2~","~x\\le-2\\sqrt2~ or ~x\\ge2\\sqrt2~","~-2\\sqrt2<x<2\\sqrt2~","All real x except 0"]);
ask("Exit · keep valid settings","A switch accepts integer settings x from 0 through 5 when ~|2x^2-8x+2|\\le4~. Enter every accepted setting.",samples,sample(2,-8,2,4,0,5,1),[0,1,3,4],
  "Isolate the square about ~x=2~. Include both permitted sides of the centre.","Since ~2x^2-8x+2=2(x-2)^2-6~, the condition becomes ~1\\le(x-2)^2\\le5~.",
  "Integer distances from 2 can be 1 or 2. These give 1, 3, 0 and 4. The centre gives magnitude 6 and setting 5 gives 12, so both fail.");

export const amQuadraticBandsDeck=assemble(additionalLessons[22],groups,cards,{model:strip,seed:plot(1,0,-13,12,0,0)},{
  hook:"A test accepts readings close to zero. Can a smooth parabola pass the test twice, with a gap in the middle? What would make the gap disappear?",
  objective:"Solve quadratic modulus inequalities by comparing a signed strip with a folded graph, then find exact intervals algebraically.",
  success:"I can test every region, handle tangencies and isolated points, and distinguish a duration from a count of accepted inputs.",
  codes:"0606 · 4.2 · Quadratic modulus inequalities",
  homework:"For ~q(x)=x^2-2x-9~, solve ~|q(x)|\\le6~ and ~|q(x)|>6~. Sketch both answers on one number line. Count the integer inputs from −4 through 5 in each set and explain why the counts must add to 10.",
  examples,notes:[
    ["Signed strip","For ~d\\ge0~, the condition ~|q(x)|\\le d~ means ~-d\\le q(x)\\le d~. Include equality."],
    ["Outside","For ~d\\ge0~, use ~q(x)>d~ or ~q(x)<-d~ for the strict comparison. Exclude equality."],
    ["Tangent","Test both sides of each boundary. Equality can contribute a point even if both neighbouring regions fail."],
    ["Zero and negative heights","At zero, check the roots of q. For ~d<0~, every magnitude exceeds d and none is at most d."],
    ["Restrictions","Use exact bounds. Intersect with the permitted domain before counting samples or adding lengths."]
  ]
});
