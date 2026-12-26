import {additionalLessons} from "./public-additional-lessons";
import type {AmCubicGraphsModel} from "./public-am-cubic-graphs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmCubicGraphsModel>();
const axes="amCubicAxes",scale="amCubicScale",roots="amCubicRoots",fold="amCubicFold";
const plot=(a:number,b:number,c:number,k=1,t=0)=>[a,b,c,Math.abs(k),Number(k<0),t,0];

section("Label both axes from the factors",undefined,9,[1,2,4],
  "Start with ~y=k(x-a)(x-b)(x-c)~, where ~k\\ne0~. On the x-axis, y is zero. Each factor gives a possible x-coordinate. On the y-axis, x is zero. Substitute into the whole product, including k. Mark and label every intercept on your sketch before adding the curve.",
  ["Four labels without expanding","For ~y=(x+2)(x-1)(x-3)~, set each factor equal to zero. Mark ~(-2,0)~, ~(1,0)~ and ~(3,0)~. Putting ~x=0~ gives ~2(-1)(-3)=6~, so label ~(0,6)~. Check that your mark on the y-axis lies above the x-axis."]);
ask("Place the three crossings","Sketch the axes for ~y=(x-4)(x+1)(x+3)~. Mark the x-intercepts. Give their three x-coordinates.",axes,plot(-3,-1,4),[-3,-1,4],
  "Set each bracket equal to zero in turn.","The product vanishes when ~x-4=0~, ~x+1=0~ or ~x+3=0~.",
  "From left to right the points are ~(-3,0)~, ~(-1,0)~ and ~(4,0)~. Each factor occurs once, so the curve crosses at each point.");
ask("Keep the outside multiplier","For ~y=-2(x+3)(x-1)(x-2)~, find the y-coordinate of the y-intercept. Add this point to a sketch.",axes,plot(-3,1,2,-2),-12,
  "Which coordinate must be zero on the vertical axis?","Use ~x=0~. The three brackets give ~3~, ~-1~ and ~-2~, with product 6.",
  "Multiply by ~-2~ to get ~-12~. Label ~(0,-12)~ below the origin, between the crossings at ~x=-3~ and ~x=1~.");
ask("A root between grid lines","Mark the x-intercepts of ~y=(2x-3)(x+2)(x-4)~. Give the three x-coordinates exactly.",axes,plot(-2,1.5,4,2),[-2,"3/2",4],
  "A bracket starting with ~2x~ takes one extra step.","From ~2x-3=0~ obtain ~x=3/2~. The other factors give ~x=-2~ and ~x=4~.",
  "Mark ~(-2,0)~, ~(3/2,0)~ and ~(4,0)~. The middle crossing lies halfway between 1 and 2.");
ask("One point on two axes","Label every point where ~y=x(x+4)(2x-1)~ meets either axis. How many distinct points have you labelled?",axes,plot(-4,0,0.5,2,1),3,
  "Test whether your y-intercept already appears on the x-axis.","The three roots are ~-4~, 0 and ~1/2~, so label ~(-4,0)~, ~(0,0)~ and ~(1/2,0)~.",
  "At ~x=0~ the product is already zero. The origin is on both axes, so there are just three points.");
ask("Audit a set of labels","A sketch of ~y=(3-x)(x+2)(2x+1)~ shows four labels. Which one needs correcting?",axes,plot(-2,-0.5,3,-2),"~(1/2,0)~",
  "Check the sign in the bracket containing ~2x~.","The roots are ~3~, ~-2~ and ~-1/2~. At ~x=0~ the product is ~3(2)(1)=6~.",
  "Replace ~(1/2,0)~ with ~(-1/2,0)~. The other three labels agree with the equation.",["~(-2,0)~","~(1/2,0)~","~(3,0)~","~(0,6)~"]);

section("Join the points using signs",undefined,10,[6,7,8,10],
  "Read the sign of the leading coefficient from the product of the x-coefficients. A positive cubic rises to the right and falls to the left. A negative cubic reverses both ends. Check each gap between roots with a test value. Draw a continuous smooth curve, crossing at each simple root.",
  ["Trace a negative cubic","For ~y=(2-x)(x+3)(x+1)~, label ~(-3,0)~, ~(-1,0)~, ~(2,0)~ and ~(0,6)~. From left to right the signs are positive, negative, positive, negative. In particular, at ~x=-2~ the value is ~4(1)(-1)=-4~. Start high on the left, dip below the axis, climb through the y-intercept and fall through the last root."]);
ask("Which way do the ends go?","Sketch ~y=(1-2x)(x+3)(x-2)~ with all intercepts labelled. Which description fits the ends?",axes,plot(-3,0.5,2,-2,3),"Left up, right down",
  "Multiply just the x-terms from the brackets.","The leading term is ~-2x^3~. Label the roots ~-3~, ~1/2~, ~2~ on the x-axis and ~(0,-6)~ on the y-axis.",
  "For large positive x the cubic is negative. For large negative x it is positive. Draw it from upper left to lower right through the three crossings.",
  ["Left up, right down","Left down, right up","Both up","Both down"]);
ask("A checkpoint between two roots","The curve ~y=(x+4)(x-1)(x-3)~ crosses at ~x=1~ and ~x=3~. Check your sketch by finding its height at ~x=2~.",axes,plot(-4,1,3,1,2),-6,
  "Evaluate the three brackets separately.","At ~x=2~ the factors are 6, 1 and ~-1~. Exactly one is negative.",
  "Their product is ~-6~. The point ~(2,-6)~ confirms that the arc between the last two crossings lies below the axis.");
ask("Find the arcs above the axis","Sketch ~y=-(x+2)(x-1)(x-4)~. Choose all intervals where the curve lies above the x-axis.",axes,plot(-2,1,4,-1,2),"~x<-2~|~1<x<4~",
  "Start on the right with three positive brackets and a negative multiplier.","Label ~(-2,0)~, ~(1,0)~, ~(4,0)~ and ~(0,-8)~. Each root is simple, so each crossing changes the sign.",
  "From left to right the signs are positive, negative, positive, negative. Draw the upper arcs for ~x<-2~ and ~1<x<4~.",
  ["~x<-2~","~-2<x<1~","~1<x<4~","~x>4~"]);
ask("Repair an impossible arc","A student joins the roots at ~-3~ and ~-1~ of ~y=(x+3)(x+1)(x-4)~ with an arc below the axis. Find the y-value at ~x=-2~ to check this.",axes,plot(-3,-1,4,1,-2),6,
  "The product of two negative factors is positive.","Substitute ~x=-2~ to obtain ~1(-1)(-6)=6~.",
  "The point ~(-2,6)~ lies above the axis. No other factor vanishes in this gap, so the entire arc must be above the axis.");
ask("A sketch from two test points","Sketch ~y=2x(x+2)(x-2)~. Enter the heights at ~x=-1~ and ~x=1~, in that order.",axes,plot(-2,0,2,2,-1),[6,-6],
  "Use the origin as the middle crossing and test on either side.","Label ~(-2,0)~, ~(0,0)~ and ~(2,0)~. At ~x=-1~ the height is ~2(-1)(1)(-3)=6~.",
  "At ~x=1~ it is ~2(1)(3)(-1)=-6~. Join the upper left arc to the lower right arc through the origin. The far right end rises.","ordered");

section("When roots come together",undefined,11,[11,13,14],
  "Count how many times a linear factor vanishes at the same x. This count is the multiplicity of the root. A simple root gives a crossing. A double root has a squared factor, so the curve touches the axis and turns back. A triple root gives a crossing with a horizontal tangent. Test either side before you draw.",
  ["Two different contacts","For ~y=(x+1)^2(x-3)~, the square is positive on both sides of ~-1~ and ~x-3~ is negative there. The curve touches ~(-1,0)~ from below, passes through ~(0,-3)~ and crosses upwards at ~(3,0)~. Bring the third root to ~-1~. The cubic becomes ~(x+1)^3~ and now crosses with a flat tangent."]);
ask("Which root is a touch?","Sketch ~y=(x+2)(x-3)^2~. Give the x-coordinate where it touches the axis without crossing.",roots,plot(-2,3,3),3,
  "Find the factor that occurs twice.","The simple root ~-2~ gives a crossing. The factor ~(x-3)^2~ gives a double root at ~3~.",
  "Near 3 the remaining factor is positive, so the curve touches ~(3,0)~ from above. Label ~(0,18)~ as well as ~(-2,0)~.");
ask("Read the side of contact","For ~y=-(x-1)^2(x+4)~, describe how the graph meets the x-axis at ~x=1~.",roots,plot(1,1,-4,-1),"Touches from below",
  "Look at the sign of the part outside the square near 1.","On either side of 1 the square is positive and ~-(x+4)~ is negative.",
  "The height rises to zero at ~x=1~ and immediately becomes negative again. Draw a smooth touch from below.",
  ["Crosses upwards","Touches from below","Touches from above","Crosses downwards"]);
ask("A flattened crossing","Sketch ~y=-2(x+1)^3~ and label the intercepts. What happens at the only root?",roots,plot(-1,-1,-1,-2),"Crosses downwards with a horizontal tangent",
  "An odd number of equal factors still changes sign.","The triple root gives ~(-1,0)~. At ~x=0~ the value is ~-2~, so label ~(0,-2)~.",
  "To the left of ~-1~ the value is positive and to the right it is negative. The cube flattens at the root and crosses downwards.",
  ["Touches from below","Crosses downwards with a horizontal tangent","Crosses upwards with a horizontal tangent","Touches from above"]);
ask("Hidden repeat in two brackets","For ~y=(2x+2)(x+1)(x-3)~, give the x-coordinate of the touch and then the x-coordinate of the crossing.",roots,plot(-1,-1,3,2),[-1,3],
  "Take a common numerical factor out of the first bracket.","Rewrite the product as ~2(x+1)^2(x-3)~. The roots are ~-1~ twice and 3 once.",
  "The graph touches at ~(-1,0)~ from below, goes through ~(0,-6)~ and crosses at ~(3,0)~.","ordered");
ask("Crossings after a merger","In ~y=(x+3)(x-p)(x-2)~, move p from 0 to 2. How many places does the final graph cross the x-axis?",roots,plot(-3,0,2),1,
  "Keep a count of crossings separate from the count of distinct intercepts.","At ~p=2~ the graph is ~y=(x+3)(x-2)^2~. It has intercepts ~(-3,0)~ and ~(2,0)~ on the x-axis.",
  "At 2 it touches from above. Only the simple root at ~-3~ changes sign, giving one crossing.");

section("Recover the scale from one point",undefined,11,[16,17,19,21],
  "The roots and their multiplicities fix the factors. To find the vertical scale, put a known point into ~y=k(x-a)(x-b)(x-c)~. Divide its height by the product of the three brackets. Use a point away from the roots. In the model, start at ~k=1~ and adjust the multiplier to reach the target.",
  ["Rebuild the curve","A cubic crosses at ~-2~ and touches at 1. It passes through ~(0,-6)~. Use ~y=k(x+2)(x-1)^2~. The given point gives ~-6=2k~, so ~k=-3~. Starting high on the left, the graph crosses down through ~(-2,0)~, passes through ~(0,-6)~ and touches ~(1,0)~ from below."]);
ask("Stretch through a given height","A cubic ~y=k(x+1)(x-2)(x-4)~ has y-intercept ~(0,24)~. Find k. Adjust the model to check your answer.",scale,plot(-1,2,4),3,
  "Use the known height at zero before drawing the rest of the graph.","At zero the bracket product is ~1(-2)(-4)=8~. The scaled height is ~8k~.",
  "Solve ~8k=24~ to get ~k=3~. All three x-intercepts stay fixed when each height is trebled.");
ask("Recover a negative multiplier","The graph ~y=k(x+3)(x-1)(x-2)~ contains ~(3,-24)~. Find k and sketch the ends.",scale,plot(-3,1,2,1,3),-2,
  "Compare the given height with the height at 3 when ~k=1~.","At ~x=3~ the product of the three brackets is ~6(2)(1)=12~. Hence ~12k=-24~.",
  "The multiplier is ~-2~. Label ~(-3,0)~, ~(1,0)~, ~(2,0)~ and ~(0,-12)~. The left end rises and the right end falls.");
ask("Can the origin fix the scale?","Which single point determines k uniquely for ~y=kx(x+3)(x-1)~?",scale,plot(-3,0,1,1,2),"~(2,20)~",
  "Choose a point at which the three factors have a non-zero product.","At ~-3~, 0 or 1 the product is zero for every k. None of those intercepts fixes the multiplier.",
  "At ~x=2~ the product is ~2(5)(1)=10~. Using ~(2,20)~ gives ~10k=20~, fixing ~k=2~.",
  ["~(-3,0)~","~(0,0)~","~(1,0)~","~(2,20)~"]);
ask("Recover the missing root","The graph ~y=2(x-1)(x+2)(x-r)~ meets the vertical axis at ~(0,12)~. Find r. Replace the third root in the model and verify the height.",scale,plot(1,-2,0,2),3,
  "The third bracket is ~-r~ at the y-axis.","Substitution gives ~12=2(-1)(2)(-r)=4r~.",
  "Divide by 4 to get ~r=3~. Label the x-intercepts at ~-2~, 1 and 3. The value ~2(-1)(2)(-3)=12~ confirms the height.");
ask("Compare two sketches","The graph of ~y=f(x)=(x+2)(x+1)(x-3)~ is replaced by ~y=-3f(x)~. Give the original and new y-intercept heights, in order.",scale,plot(-2,-1,3,-3),[-6,18],
  "A change of scale acts on the entire height.","The original height at zero is ~2(1)(-3)=-6~.",
  "The new height is ~-3(-6)=18~. The two curves still meet the x-axis in the same places, with opposite crossing directions.","ordered");
ask("Infer the repeated factor","A cubic touches the x-axis at ~-2~, crosses at 3 and passes through ~(1,36)~. Write it as a product of monic linear factors times k. Find k.",scale,plot(-2,-2,3,1,1),-2,
  "Each monic factor starts with x. Use two copies for the touch.","Write ~y=k(x+2)^2(x-3)~. Putting in the given point gives ~36=k(3)^2(-2)=-18k~.",
  "Hence ~k=-2~. The graph touches from above at ~(-2,0)~, has y-intercept ~(0,24)~ and crosses downwards at ~(3,0)~.");

section("Reflect the negative parts",undefined,12,[22,23,24,27],
  "To draw ~y=\\lvert f(x)\\rvert~, sketch the cubic first. Every point above the x-axis stays put. Reflect each point below the axis vertically to the same distance above it. The roots stay fixed. A simple crossing becomes a corner. A double root still gives a smooth touch, while a triple crossing becomes a flat minimum.",
  ["Two separate reflections","Take ~f(x)=(x+3)(x+1)(x-2)~. Label ~(-3,0)~, ~(-1,0)~, ~(2,0)~ and ~(0,-6)~. The negative pieces occur for ~x<-3~ and ~-1<x<2~. Reflect both. The new y-intercept is ~(0,6)~, there are three corners on the x-axis and both ends rise."]);
ask("Move a point straight up","For ~f(x)=(x+2)(x-1)(x-4)~, mark the point at ~x=2~. Give its y-coordinates on ~y=f(x)~ and ~y=\\lvert f(x)\\rvert~, in order.",fold,plot(-2,1,4,1,2),[-8,8],
  "Find the signed height before taking its modulus.","The cubic has ~f(2)=4(1)(-2)=-8~, so mark ~(2,-8)~.",
  "The new height is ~\\lvert-8\\rvert=8~. Its x-coordinate stays 2. Mark ~(2,8)~ directly above the old point.","ordered");
ask("Which pieces must move?","For ~f(x)=(3-x)(x+2)(x-1)~, sketch ~y=\\lvert f(x)\\rvert~. Select every interval that must be reflected.",fold,plot(-2,1,3,-1),"~-2<x<1~|~x>3~",
  "Identify every negative part of the original graph, including the ends.","The original graph crosses at ~-2~, 1 and 3. The leading coefficient is negative, so the signs from left to right are positive, negative, positive, negative.",
  "Reflect the parts for ~-2<x<1~ and ~x>3~. Keep all three roots. Replace ~(0,-6)~ with ~(0,6)~.",
  ["~x<-2~","~-2<x<1~","~1<x<3~","~x>3~"]);
ask("Separate corners from smooth contacts","Sketch ~y=\\lvert(x-2)^2(x+3)\\rvert~. Give the x-coordinate of the corner, then that of the smooth touch.",fold,plot(2,2,-3,1,-4),[-3,2],
  "Locate the simple root and the double root before reflecting.","Only ~x=-3~ changes the sign of the original product. The left tail folds up there, forming a corner at ~(-3,0)~.",
  "At ~x=2~ the square already touches zero from above. Keep this smooth touch at ~(2,0)~ and label ~(0,12)~.","ordered");
ask("A flat minimum","Sketch ~y=\\lvert 2(x-1)^3\\rvert~. Which description fits the graph at ~(1,0)~?",fold,plot(1,1,1,2),"Flat minimum",
  "Compare the shape of a triple crossing with a simple one.","The original cubic crosses at 1 with a horizontal tangent. Its left side is negative and its right side is positive.",
  "Reflect the left side. Both sides meet with a horizontal tangent at height zero. Label the flat minimum ~(1,0)~ and the y-intercept ~(0,2)~.",
  ["Sharp corner","Flat minimum","Crossing","Local maximum"]);
ask("What does the fold conceal?","A graph of ~y=\\lvert k(x+1)(x-1)(x-2)\\rvert~ passes through ~(0,8)~. Give every possible real k.",fold,plot(-1,1,2,1),[-4,4],
  "Two opposite signed heights can both give 8 after reflection.","At ~x=0~ the product of the brackets is ~1(-1)(-2)=2~, so ~\\lvert2k\\rvert=8~.",
  "Solving ~2k=8~ or ~2k=-8~ gives ~k=4~ or ~k=-4~. Reversing the sign changes the original cubic but leaves its modulus unchanged.");
ask("Read a horizontal line","Sketch ~y=\\lvert x(x-2)(x+2)\\rvert~ with all intercepts labelled. How many times does the horizontal line ~y=2~ meet this graph?",fold,plot(-2,0,2,1,1),6,
  "Check the folded heights at ~-1~ and 1. Count the outer parts as well. Use Compare y = 2 to test your prediction.","The zeros are ~-2~, 0 and 2. At ~x=-1~ and ~x=1~ the folded height is 3. Each inner arch rises above 2 and returns to zero, giving at least four intersections. Each outer tail rises past 2, giving at least two more.",
  "Each meeting solves either ~x^3-4x=2~ or ~x^3-4x=-2~. Each cubic has at most three roots, so six is also the upper limit. There are exactly six meetings.");

section("Exit check",undefined,7,[28,29,30],
  "Draw each sketch without the model first. Label the intersections with both axes, use the leading term to set the ends and inspect every repeated root. Compare with the model only after committing to your answer.",
  ["Check a folded sketch","For ~y=\\lvert(2x+1)(x-2)^2\\rvert~, the corner is ~(-1/2,0)~, the smooth minimum is ~(2,0)~ and the y-intercept is ~(0,4)~. The two ends rise. A sketch with two sharp corners would miss the effect of the square."]);
ask("Exit · a fractional crossing","Sketch ~y=(2x-1)(x+3)(2-x)~. Give the middle x-intercept's x-coordinate and then the y-intercept's y-coordinate.",axes,plot(0.5,-3,2,-2),["1/2",-6],
  "Use the three brackets for one axis and their constant terms for the other.","Mark ~(-3,0)~, ~(1/2,0)~ and ~(2,0)~. The middle crossing is at ~x=1/2~.",
  "At zero the height is ~(-1)(3)(2)=-6~. Label ~(0,-6)~. Start high on the left and finish low on the right, crossing at all three roots.","ordered");
ask("Exit · touch and scale","A cubic crosses the axis at ~x=-1~, touches it at ~x=2~ and meets the y-axis at ~(0,-12)~. Find its height at ~x=1~.",scale,plot(-1,2,2,1,1),-6,
  "Use the repeated root to write the cubic, then fix the scale with the y-intercept.","Write ~y=k(x+1)(x-2)^2~. At zero we get ~4k=-12~, hence ~k=-3~.",
  "At ~x=1~ the height is ~-3(2)(-1)^2=-6~. The graph stays below the axis on both sides of the touch at 2.");
ask("Exit · fold and label","Sketch ~y=\\lvert (x-3)(x+2)^2\\rvert~. Enter the x-coordinate of the smooth touch, the x-coordinate of the corner and the y-intercept height, in that order.",fold,plot(3,-2,-2),[-2,3,12],
  "First mark the repeated root, the simple crossing and the signed height at zero.","The original cubic touches from below at ~(-2,0)~, crosses at ~(3,0)~ and has ~f(0)=(-3)(2)^2=-12~.",
  "Reflect the negative parts to the left of 3. Keep the smooth contact at ~-2~, form a corner at 3 and label ~(0,12)~. Both ends now rise.","ordered");

export const amCubicGraphsDeck=assemble(additionalLessons[24],groups,cards,{model:axes,seed:plot(-2,1,3)},{
  hook:"Three brackets can give three crossings, one crossing and a touch, or just a single flat crossing. Which clues in the factors tell you what to draw?",
  objective:"Sketch a cubic given as three linear factors and sketch its modulus, labelling every intersection with the coordinate axes.",
  success:"I can justify the ends and the shape at each root, recover the scale from a point and identify exactly which arcs to reflect.",
  codes:"0606 · 4.4 · Cubic graphs and their moduli",
  homework:"For ~f(x)=k(x+3)(x-p)(x-1)~, take ~k=2~ and sketch the cubic and its modulus for ~p=-1~, ~p=1~ and ~p=-3~. Label every intercept. Explain which corners disappear as roots meet and predict what changes if ~k=-2~.",
  examples,notes:[
    ["Axes","Solve each linear factor equal to zero for x. Substitute zero for x in the entire product to obtain the y-intercept."],
    ["Ends","Multiply the x-coefficients. A positive leading term gives a rising right end. A negative one gives a falling right end."],
    ["Contact","Simple roots cross. Double roots touch. Triple roots cross with a horizontal tangent."],
    ["Scale","Away from a root, divide the given height by the unscaled product to recover k."],
    ["Modulus","Keep the positive arcs. Reflect the negative arcs in the x-axis. Label the roots again and take the modulus of the original y-intercept height."]
  ]
});
