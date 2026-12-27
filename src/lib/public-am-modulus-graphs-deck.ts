import {additionalLessons} from "./public-additional-lessons";
import type {AmModulusGraphsModel} from "./public-am-modulus-graphs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmModulusGraphsModel>();
const point="amReflectOutput",line="amVBuilder",fit="amRecoverLine",curve="amFoldRoots",match="amRecoverParabola";
const start=(...v:number[])=>[...v,0];

section("Move only the negative outputs",undefined,8,[1,3,5],
  "To sketch ~y=|f(x)|~, keep every input. Leave each point on or above the x-axis in place. Reflect every point below the axis in the x-axis. The domain and all zeros remain unchanged.",
  ["One point, two heights","The graph of f contains ~(-3,-7)~. Its image on the modulus graph is ~(-3,7)~. The point moves 14 units vertically. Its x-coordinate stays −3."]);
ask("Keep the input fixed","Let ~f(x)=x-1~. At ~x=-2~, give the coordinates of the point on ~y=|f(x)|~, in x then y order.",point,start(0,-2,1),[-2,3],
  "Find the signed height before reflecting.","The original height is ~-2-1=-3~. This is below the horizontal axis.",
  "Keep the input −2 and reflect the height to 3. The point is ~(-2,3)~.","ordered");
ask("An unchanged point","For ~f(x)=2-x~, which point lies on both ~y=f(x)~ and ~y=|f(x)|~?",point,start(1,-1,1),"~(-1,3)~",
  "A negative output cannot be on a modulus graph.","At −1, the original function gives ~2-(-1)=3~. Its modulus is also 3.",
  "At 3 the original gives −1 and the modulus gives 1. Neither proposed point there belongs to both.",
  ["~(3,-1)~","~(-1,3)~","~(3,1)~"]);
ask("Measure the vertical move","For ~f(x)=x^2-4~, how far does the point at ~x=1~ move when the graph becomes ~y=|f(x)|~?",point,start(2,1,1),6,
  "Measure from the original height to the reflected height.","The original output is ~1-4=-3~. The new height is 3.",
  "The distance is ~3-(-3)=6~ units.");
ask("Recognise a zero","For ~f(x)=1-x^2~, give all inputs where the modulus graph meets the x-axis.",point,start(3,-1,2),[-1,1],
  "A modulus is zero exactly when its input is zero.","Solve ~1-x^2=0~ to obtain ~x^2=1~.",
  "The inputs are −1 and 1. Taking absolute values keeps both zeros.");
ask("Which points move?","For ~f(x)=x^2-4~, select all listed inputs whose points change position on ~y=|f(x)|~.",point,start(2,0,0),"−1|0|1",
  "The original output must be strictly negative.","Solve ~x^2-4<0~. This holds when ~-2<x<2~.",
  "The listed inputs −1, 0 and 1 move. The zeros −2 and 2 stay fixed.",["−3","−2","−1","0","1","2","3"]);

section("Sketch a V from a line",undefined,11,[6,7,9,10],
  "Mark the zero of the line and one point on each side. The zero becomes a corner. Where the line is negative, change the sign of the entire expression. Read the gradient of each straight arm.",
  ["A decreasing inner line","For ~y=\\lvert 6-2x\\rvert~, the corner is at ~(3,0)~. To the left use ~6-2x~. To the right use ~2x-6~. Points ~(2,2)~ and ~(4,2)~ give equal heights on opposite sides."]);
ask("Two anchors for a sketch","For ~y=|2x-3|~, give the x-coordinate of the corner and then the y-intercept.",line,start(4,-3,0,1),["3/2",3],
  "Use a zero output, then use zero input.","At the corner ~2x-3=0~, so ~x=3/2~.",
  "At ~x=0~ the output is ~|-3|=3~.","ordered");
ask("Gradients in order","For ~y=|1-3x|~, give the gradient of the left arm and then that of the right arm.",line,start(0,1,1,1),[-3,3],
  "Where does ~1-3x~ become negative?","For ~x<1/3~ the inner line is positive and has gradient −3.",
  "For ~x>1/3~ use ~3x-1~. The right gradient is 3.","ordered");
ask("Choose the lower-input branch","For ~y=\\lvert x+2\\rvert~, which rule describes the part with ~x<-2~?",line,start(3,2,-3,1),"~y=-x-2~",
  "Negate the full expression.","The quantity ~x+2~ is negative on the stated interval.",
  "Its modulus is ~-(x+2)=-x-2~. Both terms change sign.",
  ["~y=x+2~","~y=-x+2~","~y=-x-2~"]);
ask("Reflect a marked input","Sketch ~y=|2x+2|~. One point of height 4 has input 1. Find the other input with that height.",line,start(4,2,1,2),-3,
  "Use the symmetry line through the corner.","The corner has input −1. The input 1 is two units to its right.",
  "Go two units to the left of −1 to get −3. Checking gives ~|2(-3)+2|=4~.");
ask("Pick the right sketch","Which description matches ~y=|-2x-2|~?",line,start(1,-2,0,1),"Corner at ~(-1,0)~, through ~(0,2)~.",
  "Check both axis intercepts.","Setting ~-2x-2=0~ gives the corner at ~x=-1~.",
  "At zero input the output is 2. The graph rises on both sides away from the corner.",
  ["Corner at ~(1,0)~, through ~(0,2)~.","Corner at ~(-1,0)~, through ~(0,-2)~.","Corner at ~(-1,0)~, through ~(0,2)~."]);

section("Recover the equation of a V",undefined,10,[11,13,15],
  "A corner at ~(h,0)~ gives the form ~y=a|x-h|~ with ~a>0~. Use another point to find a by dividing the height by the horizontal distance from the corner. Opposite inner signs produce the same modulus.",
  ["Use the run from the corner","A V has corner ~(4,0)~ and passes through ~(1,12)~. The horizontal distance from 4 to 1 is 3. Thus ~a=12/3=4~ and the equation is ~y=4|x-4|~."]);
ask("A corner to the left","A V has corner ~(-2,0)~ and passes through ~(0,6)~. Write ~y=a|x-h|~ with a positive. Enter a and h.",fit,start(-2,2,3,1,0),[3,-2],
  "Measure the horizontal run from −2 to 0.","The corner gives ~h=-2~. The marked point gives ~6=2a~.",
  "Thus ~a=3~ and ~y=3|x+2|~. The parameters are 3 and −2.","ordered");
ask("Read a marked rise","The graph of ~y=|m(x-1)|~ contains ~(3,4)~. Find the positive value of m.",fit,start(1,2,2,1,0),2,
  "Substitute the second point.","At ~x=3~ we obtain ~|2m|=4~.",
  "The magnitude is 2. With the positive choice, ~m=2~.");
ask("Two rules, one graph","A V has corner ~(2,0)~ and contains ~(3,3)~. Select all equations of this graph.",fit,start(2,1,3,2,0),"~y=\\lvert 3x-6\\rvert~|~y=\\lvert 6-3x\\rvert~",
  "An overall sign inside the bars cannot be recovered.","The rise is 3 for one horizontal unit, so the graph is ~y=3|x-2|~.",
  "The inner lines ~3x-6~ and ~6-3x~ differ by an overall minus sign. Both work.",
  ["~y=\\lvert 3x-6\\rvert~","~y=\\lvert 3x+6\\rvert~","~y=\\lvert 6-3x\\rvert~","~y=\\lvert x-2\\rvert~"]);
ask("Back to gradient and constant","A V passes through ~(-1,0)~ and ~(1,4)~. Its equation is ~y=|mx+c|~ with ~m>0~. Give m and c.",fit,start(-1,2,2,1,0),[2,2],
  "The zero tells you how m and c are related.","The gradient magnitude is ~4/2=2~, so ~m=2~. At −1 the inner value is zero.",
  "Solve ~-2+c=0~ to obtain ~c=2~.","ordered");
ask("Predict a second height","A V has corner ~(1,0)~ and contains ~(2,3)~. Find its height at ~x=-2~.",fit,start(1,1,3,1,1),9,
  "Use the marked point to find the rise per horizontal unit.","The graph is ~y=3|x-1|~ since the output rises by 3 in one unit.",
  "At −2 the horizontal distance is 3. The required height is ~3\\times3=9~.");

section("Fold a parabola at its crossings",undefined,12,[16,17,19,21],
  "Factor the quadratic to locate any zeros. Mark the turning point and check the sign in each interval. A simple root gives a sharp corner after folding. At a repeated root the quadratic touches the axis smoothly.",
  ["Three key points","For ~y=|x^2+2x-8|~, the factors are ~(x+4)(x-2)~. The zeros are −4 and 2. At the midpoint −1 the original height is −9. Reflect the arc between the zeros to give a local maximum at ~(-1,9)~."]);
ask("Locate two corners","Sketch ~y=|(x-1)^2-4|~. Give the x-coordinates of its two corners.",curve,start(1,0,0,0,1),[-1,3],
  "The corners occur at simple zeros.","Solve ~(x-1)^2=4~. The two values of ~x-1~ are −2 and 2.",
  "The original curve changes sign at both −1 and 3. It reflects between them.");
ask("Place the middle peak","Sketch ~y=|x^2+2x-3|~. Give the coordinates of the local maximum in x then y order.",curve,start(-1,0,0,-1,1),[-1,4],
  "Complete the square before taking the modulus.","Write the inner expression as ~(x+1)^2-4~. Its minimum is at ~(-1,-4)~.",
  "The nearby heights are negative, so the reflected arc has a local maximum at ~(-1,4)~.","ordered");
ask("Locate the reflected intervals","For ~y=|1-x^2|~, which inputs give points that move from their positions on the original parabola?",curve,start(0,1,1,-2,1),"~x<-1~ or ~x>1~",
  "Test the sign outside the roots as well as between them.","Move a point when ~1-x^2<0~, so ~x^2>1~.",
  "Both exterior intervals reflect. The arc from −1 to 1 stays fixed.",
  ["~-1<x<1~","~x<-1~ or ~x>1~","~x\\leq -1~ or ~x\\geq1~"]);
ask("Smooth or sharp at zero?","Compare ~y=|x^2|~ with ~y=x^2~. Which statement is correct?",curve,start(0,2,0,0,1),"The curves coincide and the origin is smooth.",
  "Check the sign immediately to either side of 0.","The squared input is non-negative everywhere. No point moves.",
  "The zero is repeated. The parabola touches the axis smoothly at the origin.",
  ["There is a new corner at zero.","The curves coincide and the origin is smooth.","The left half reflects downwards."]);
ask("An entire curve moves","Find the minimum value of ~y=|-(x-1)^2-2|~ and the input where it occurs. Enter the value first.",curve,start(1,3,1,1,1),[2,1],
  "Can the original curve ever reach zero?","The original is always at most −2. Reflect it all to obtain ~y=(x-1)^2+2~.",
  "The square is zero at 1. The minimum height is 2 there.","ordered");
ask("A horizontal test","Sketch ~y=|x^2-4|~. How many distinct points lie on both this graph and the line ~y=4~?",curve,start(0,0,0,0,2),3,
  "The horizontal line touches the middle arc and cuts each outer arm.","Solve ~x^2-4=4~ or ~x^2-4=-4~.",
  "The outer arms give ~x=\\pm\\sqrt8~. The middle gives ~x=0~ just once. There are three points.");

section("Find a quadratic from the graph",undefined,12,[22,23,25,27],
  "If the graph of the modulus of a quadratic has two zeros p and q, write ~y=a|(x-p)(x-q)|~ with ~a>0~. Use a third point away from the zeros. Divide its height by the absolute value of the product.",
  ["From intercepts to scale","A folded quadratic has zeros 2 and 8 and height 18 at 5. The factor product at 5 is ~3(-3)=-9~. So ~a=18/9=2~ and ~y=2|(x-2)(x-8)|~. At 0 the height is 32."]);
ask("A scale from the central arch","A folded quadratic has zeros −1 and 3. Its middle peak is ~(1,12)~. Find a in ~y=a|(x+1)(x-3)|~.",match,start(1,2,3,1,0),3,
  "Evaluate the product at the peak.","At 1 the factors give ~2(-2)=-4~. Thus ~4a=12~.",
  "The multiplier is 3. The middle arc is three times as high as the unit model.");
ask("Pick both possible expressions","A modulus graph of a quadratic has zeros −2 and 0 and contains ~(-1,2)~. Select all possible expressions inside the modulus.",match,start(-1,1,2,1,0),"~2x(x+2)~|~-2x^2-4x~",
  "Find the factors first. Then check the scale.","The inner quadratic has the form ~kx(x+2)~. At −1 its modulus is ~|k|=2~.",
  "The signs of k give ~2x(x+2)~ and ~-2x^2-4x~. Their absolute values coincide.",
  ["~2x(x+2)~","~2x(x-2)~","~x(x+2)~","~-2x^2-4x~"]);
ask("Extrapolate outside the zeros","A folded quadratic meets the axis at −2 and 2 and reaches 8 at their midpoint. Find its height at 3.",match,start(0,2,2,3,0),10,
  "Use symmetry to locate the middle input.","At 0 the modulus of ~(x+2)(x-2)~ is 4, so the multiplier is ~8/4=2~.",
  "At 3 the height is ~2|5\\times1|=10~.");
ask("Expand a recovered rule","The graph ~y=|ax^2+bx+c|~, with ~a>0~, has zeros −3 and 1 and passes through ~(-1,8)~. Enter a, b and c in order.",match,start(-1,2,2,1,1),[2,4,-6],
  "Use the two zeros and substitute the third point before expanding.","The inner quadratic is ~a(x+3)(x-1)~. The point gives ~8=4a~, so ~a=2~.",
  "Expand ~2(x+3)(x-1)=2x^2+4x-6~. The three coefficients are 2, 4 and −6.","ordered");
ask("Information from the zeros","A sketch shows just two zeros, 0 and 2, of a folded quadratic. Which extra fact determines the graph?",match,start(1,1,3,2,0),"The height at 1 is 3.",
  "Test the alternatives against different vertical scales.","All graphs ~y=a|x(x-2)|~ with ~a>0~ have symmetry line ~x=1~ and non-negative outputs.",
  "The height at 1 equals a. Setting it to 3 selects exactly one graph.",
  ["It is symmetric about ~x=1~.","The height at 1 is 3.","It has no negative outputs."]);
ask("A missing intercept","A folded quadratic has zeros −1 and 3. At the midpoint its height is 8. Find its y-intercept.",match,start(1,2,2,3,1),6,
  "Find the scale, then substitute zero.","The midpoint is 1. The factor product there is −4, so the graph is ~y=2|(x+1)(x-3)|~.",
  "At zero the output is ~2|1(-3)|=6~.");

section("Exit check",undefined,7,[28,29,30],
  "Draw the key points before using the model. Check the sign on each side of a zero and verify a recovered equation at a point away from the axis.",
  ["A repeated zero below the axis","For ~y=|-2(x+3)^2|~, the entire original curve except the point ~(-3,0)~ reflects upwards. The graph is ~y=2(x+3)^2~ with a smooth minimum there."]);
ask("Exit · find the two parameters","A V has corner ~(2,0)~ and goes through ~(4,4)~. In ~y=|mx+c|~ take ~m<0~. Enter m then c.",fit,start(2,2,2,1,1),[-2,4],
  "The rise per unit gives a magnitude. Use the requested sign.","The magnitude of the gradient is ~4/2=2~, so ~m=-2~.",
  "The corner gives ~-4+c=0~. Hence ~c=4~.","ordered");
ask("Exit · a downward parabola","For ~y=|4-(x-1)^2|~, select all true statements.",curve,start(1,0,1,0,0),"The corners are at inputs −1 and 3.|The y-intercept is 3.|The middle peak has height 4.",
  "Locate the zeros and turning point before testing the intercept.","The signed quadratic has two crossings at ~1\\pm2~. Its value at zero is ~4-1=3~.",
  "The middle arc is positive and keeps its peak at ~(1,4)~. The two exterior parts reflect.",
  ["The corners are at inputs −1 and 3.","The y-intercept is 3.","The arch between the zeros is reflected.","The middle peak has height 4."]);
ask("Exit · choose the inner sign","A folded quadratic has zeros −2 and 2 and height 12 at zero. Write it as ~y=|ax^2+c|~ with ~a<0~. Give a and c.",match,start(0,2,3,1,0),[-3,12],
  "The factor product is ~x^2-4~. Choose its multiplier carefully.","The height at zero is ~4|a|=12~. The negative multiplier is −3.",
  "The inner rule is ~-3(x^2-4)=-3x^2+12~. Both zeros and the given height agree.","ordered");

export const amModulusGraphsDeck=assemble(additionalLessons[73],groups,cards,{model:point,seed:start(2,-1,1)},{
  hook:"A point rises by six units when you take the modulus of its height. Can you recover the original height? Can you always recover the original curve?",
  objective:"Sketch the modulus of a linear or quadratic function and recover an equation from the graph.",
  success:"I can mark zeros, identify reflected intervals and use a further point to determine a scale and explain the sign ambiguity.",
  codes:"0606 · 1.4a · Linear and quadratic modulus graphs",
  homework:"Sketch ~y=|3x+6|~ and give the two gradients. Sketch ~y=|9-(x+2)^2|~ and label the corners and the middle peak. Recover a folded quadratic with zeros 1 and 5 that passes through ~(2,9)~. Give both possible inner rules.",
  examples,notes:[
    ["Output","Keep x fixed and replace the signed height by its absolute value."],
    ["Line","A non-horizontal line gives a V. The corner is the zero of the line."],
    ["Quadratic","A crossing becomes a corner. A repeated zero remains smooth."],
    ["Scale","Use a point away from the zeros to fix the positive multiplier."],
    ["Signs","The graphs of ~y=|f(x)|~ and ~y=|-f(x)|~ coincide."]
  ]
});
