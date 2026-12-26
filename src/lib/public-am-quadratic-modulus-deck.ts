import {additionalLessons} from "./public-additional-lessons";
import type {AmQuadraticModulusModel} from "./public-am-quadratic-modulus-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmQuadraticModulusModel>();
const fold="amFoldQuadratic",levels="amQuadLevels",counts="amQuadCounts",windowed="amQuadWindow";
const plot=(a:number,b:number,c:number,t:number)=>[Math.abs(a),Number(a<0),b,c,t,0];
const turn=(a:number,p:number,k:number,d:number)=>[Math.abs(a),Number(a<0),p,k,d,0];
const limit=(a:number,b:number,c:number,d:number,l:number,r:number)=>[Math.abs(a),Number(a<0),b,c,d,l,r,0];

section("Reflect a parabola",undefined,9,[1,2,4],
  "Draw the signed graph ~y=q(x)~ first. Mark the turning point and the zeros accurately. Make a table with columns for x, ~q(x)~ and ~|q(x)|~. Keep each non-negative height and reflect each negative height in the x-axis. The x-coordinates stay fixed.",
  ["Can a valley turn into a hill?","For ~q(x)=x^2-4~, use ~x=-3,-2,0,2,3~. The signed heights are ~5,0,-4,0,5~. The new heights are ~5,0,4,0,5~. Only the arc between the two zeros turns over. Its centre ~(0,4)~ is a local maximum. The outer arms rise above it."]);
ask("Two heights in one column","For ~q(x)=x^2-4x-5~, find ~q(1)~ and then ~|q(1)|~.",fold,plot(1,-4,-5,1),[-8,8],
  "Evaluate the expression before applying the bars.","Substitute 1 to get ~1^2-4(1)-5=-8~.",
  "The point ~(1,-8)~ reflects to ~(1,8)~. Its height above the axis is 8.","ordered");
ask("Anchor the sketch","Find both x-intercepts of ~y=|x^2-2x-3|~. Enter the x-values.",fold,plot(1,-2,-3,1),[-1,3],
  "A reflected point can lie on the axis only if the original point did.","Solve ~x^2-2x-3=0~. The factors are ~(x+1)(x-3)~.",
  "The zeros are ~-1~ and 3. The graph of the modulus touches the axis at both and has a corner at each.");
ask("Name the new turning point","The graph ~y=|(x+2)^2-6|~ has a smooth turning point at ~x=-2~. Which description fits it?",fold,plot(1,4,-2,-2),"A local maximum at height 6",
  "Inspect the heights at ~x=-3,-2,-1~ after reflection.","The signed heights are ~-5,-6,-5~, so the reflected heights are ~5,6,5~.",
  "Near the centre the graph is ~y=6-(x+2)^2~. It has a local maximum at ~(-2,6)~. The outer arms are unbounded.",
  ["A minimum at height −6","A local maximum at height 6","A corner at height 0","A maximum over all real x"]);
ask("Which points move?","Sketch ~y=4-x^2~. Select every listed input for which the point moves when the graph changes to ~y=|4-x^2|~.",fold,plot(-1,0,4,2),"-3|4",
  "Test whether the square of the input is greater than 4.","The original heights are negative when ~x^2>4~, so ~x<-2~ or ~x>2~.",
  "The heights at ~-3~ and 4 are ~-5~ and ~-12~. Both reflect upwards. A zero such as ~x=2~ stays fixed.",["-3","-2","0","2","4"]);
ask("Recover a depth","The graph ~y=|(x-1)^2-k|~ with ~k>0~ meets the axis at ~x=-2~. Find k, then the height where the graph crosses the y-axis.",fold,plot(1,-2,-8,-2),[9,8],
  "At the given intercept the expression inside the bars vanishes.","The equation ~(-2-1)^2-k=0~ gives ~k=9~.",
  "At ~x=0~ the height is ~|1-9|=8~. The unreflected turning point is ~(1,-9)~.","ordered");

section("Read two signed levels",undefined,11,[6,7,9,10],
  "For ~d>0~, solve ~|q(x)|=d~ by drawing ~y=q(x)~ together with ~y=d~ and ~y=-d~. Read the x-coordinates at both levels. Fold the curve and check the same inputs at one positive height. For ~d=0~, solve just ~q(x)=0~.",
  ["Four crossings from one cut","Solve ~|x^2-5|=4~. The upper level gives ~x^2-5=4~, so ~x=\\pm3~. The lower level gives ~x^2-5=-4~, so ~x=\\pm1~. All four inputs have height 4 after reflection. On a sketch, mark the four points at that height."]);
ask("Find the inner pair too","Sketch the signed parabola for ~|x^2-10|=6~. Read both levels and enter all the x-values.",levels,plot(1,0,-10,6),[-4,-2,2,4],
  "Where does the original graph reach −6 as well as 6?","At height 6, ~x^2=16~ gives ~x=\\pm4~. At height ~-6~, ~x^2=4~ gives ~x=\\pm2~.",
  "Folding puts all four points at height 6. The solutions in increasing order are ~-4,-2,2,4~.");
ask("Shift the symmetry line","Solve ~|(x-1)^2-5|=4~. Check that the four roots form pairs about the axis of symmetry.",levels,plot(1,-2,-4,4),[-2,0,2,4],
  "Work out both possible values of the square before taking square roots.","The square is ~5+4=9~ or ~5-4=1~. Hence ~x=1\\pm3~ or ~x=1\\pm1~.",
  "The outer pair is ~-2,4~ and the inner pair is ~0,2~. Both pairs have midpoint 1.");
ask("A downward opening curve","Solve ~|5-2x^2|=3~.",levels,plot(-2,0,5,3),[-2,-1,1,2],
  "Use both signed levels even though the parabola opens downwards.","The upper level ~5-2x^2=3~ gives ~x^2=1~, so ~x=\\pm1~.",
  "The lower level ~5-2x^2=-3~ gives ~x^2=4~, so ~x=\\pm2~. Substitution gives a magnitude of 3 in both pairs.");
ask("A missing level","Find all real solutions of ~|x^2+3|=7~.",levels,plot(1,0,3,7),[-2,2],
  "Decide whether the original graph ever falls below the axis.","Since ~x^2+3\\ge3~, the graph never meets ~y=-7~.",
  "The equation ~x^2+3=7~ gives ~x^2=4~ and hence ~x=-2~ or ~x=2~.");
ask("When the lines coincide","Solve ~|2x^2-3x-2|=0~.",levels,plot(2,-3,-2,0),["-1/2",2],
  "At zero the two signed equations are identical.","Set ~2x^2-3x-2=0~ and factorise to obtain ~(2x+1)(x-2)=0~.",
  "Hence ~x=-1/2~ or ~x=2~. Each zero gives just one point on the graph.");

section("Isolate, split and solve exactly",undefined,12,[11,13,15,16],
  "First make the modulus the subject. A negative right side ends the calculation. Otherwise form the signed equations, factorise or complete the square, and keep all distinct real solutions. When a square root is irrational, keep the radical for an exact answer.",
  ["What did the bars enclose?","Solve ~2|x^2-4x+1|+1=5~. The isolated height is 2. Write ~x^2-4x+1=(x-2)^2-3~. The square is 5 or 1, giving ~x=2\\pm\\sqrt5~ or ~x=1,3~. Each value produces magnitude 2 and restores the original left side to 5."]);
ask("Remove the outer operations","Solve ~3|x^2-13|-2=34~.",levels,plot(1,0,-13,12),[-5,-1,1,5],
  "Add 2 and divide by 3 first.","The equation is ~|x^2-13|=12~. The signed values give ~x^2=25~ or ~x^2=1~.",
  "Both square roots of each number are needed, giving ~-5,-1,1,5~. Each restores ~3(12)-2=34~.");
ask("Four fractional roots","Find all solutions of ~|4x^2-5|=4~ as fractions.",levels,plot(4,0,-5,4),["-3/2","-1/2","1/2","3/2"],
  "Find both possible values of ~4x^2~.","We have ~4x^2=9~ or ~4x^2=1~, so ~x^2=9/4~ or ~x^2=1/4~.",
  "The four values are ~\\pm3/2~ and ~\\pm1/2~. Their signed heights are 4 and ~-4~ respectively.");
ask("Keep the radicals","Select all pairs of exact solutions to ~|x^2+4x-1|=2~.",levels,plot(1,4,-1,2),"~-2\\pm\\sqrt7~|~-2\\pm\\sqrt3~",
  "Complete the square. Each answer card represents a pair.","The expression inside the bars is ~(x+2)^2-5~. At the upper level, ~(x+2)^2=7~ gives ~x=-2\\pm\\sqrt7~.",
  "At the lower level, ~(x+2)^2=3~ gives ~x=-2\\pm\\sqrt3~. Both pairs have midpoint ~-2~.",
  ["~-2\\pm\\sqrt7~","~2\\pm\\sqrt7~","~-2\\pm\\sqrt3~","~-2\\pm3~"]);
ask("Detect an impossible square","Solve ~|2x^2-4x-1|=5~ over the reals.",levels,plot(2,-4,-1,5),[-1,3],
  "Rewrite the expression as ~2(x-1)^2-3~.","Setting the expression equal to 5 gives ~(x-1)^2=4~, so ~x=1\\pm2~.",
  "Setting it equal to ~-5~ gives ~(x-1)^2=-1~, which is impossible over the reals. Only ~-1~ and 3 remain.");
ask("Check before squaring","How many real solutions does ~5-2|x^2+2x-4|=9~ have?",levels,plot(1,2,-4,-2),0,
  "Find the greatest possible value of the entire left side.","The modulus is non-negative, so subtracting twice its value from 5 can never produce 9.",
  "Equivalently, isolation gives ~|x^2+2x-4|=-2~. Squaring would lose the sign contradiction. There are no solutions.");
ask("Two different factorisations","Solve ~|3x^2+2x-3|=2~. Give every root exactly.",levels,plot(3,2,-3,2),["-5/3",-1,"1/3",1],
  "Move each signed level to the left and factorise the two resulting trinomials.","At height 2, ~3x^2+2x-5=(3x+5)(x-1)=0~, giving ~x=-5/3,1~.",
  "At height ~-2~, ~3x^2+2x-1=(3x-1)(x+1)=0~, giving ~x=1/3,-1~. The two pairs are distinct.");

section("Investigate the number of solutions",undefined,10,[17,18,19,21],
  "For each permitted signed level, count the intersections with the original parabola. A tangent contributes one distinct root. Two crossings contribute two. A line that misses contributes none. For a positive height the two levels have no roots in common. Compare the line with the turning height before doing any algebra.",
  ["One touch and two crossings","For ~|(x-3)^2-2|=2~, the lower line touches the original parabola at ~(3,-2)~. The upper line meets it at ~x=3\\pm2~. Folding gives three points on ~y=2~, with x-coordinates 1, 3 and 5."]);
ask("A root counted once","Solve ~|x^2-8|=8~. Give each distinct solution once.",counts,turn(1,0,-8,8),[-4,0,4],
  "One signed level passes through the turning point.","The upper line gives ~x^2=16~, hence ~x=\\pm4~.",
  "The lower line gives ~x^2=0~. Its repeated root is the single value 0. All three inputs have height 8.");
ask("Only a tangent","How many real solutions does ~|(x+1)^2+4|=4~ have?",counts,turn(1,-1,4,4),1,
  "Find the lowest signed height.","The minimum is 4, attained only at ~x=-1~. The signed graph cannot reach ~-4~.",
  "The upper line touches at ~(-1,4)~. The only solution is ~x=-1~, so the count is 1.");
ask("A range for the height","For which values of d does ~|(x-2)^2-9|=d~ have four distinct real solutions?",counts,turn(1,2,-9,5),"~0<d<9~",
  "For two separate pairs, the possible values of the square must be positive and different.","For ~d\\ge0~ the square must be ~9+d~ or ~9-d~. The smaller value is positive precisely when ~d<9~.",
  "At zero the levels coincide, while at 9 the lower level is tangent. Only ~0<d<9~ gives four distinct solutions.",
  ["~0\\le d<9~","~0<d\\le9~","~0<d<9~","~d>9~"]);
ask("Above the original maximum","Predict the number of real roots of ~|6-2(x+1)^2|=8~ without solving for x.",counts,turn(-2,-1,6,8),2,
  "Compare both 8 and −8 with the maximum of the original parabola.","The signed graph opens downwards and has maximum 6. It cannot reach 8.",
  "The line ~y=-8~ lies strictly below the maximum. It crosses each arm once, giving two solutions after reflection.");
ask("Design exactly three meetings","Find the positive value of d for which ~|2x^2-8x+3|=d~ has exactly three distinct real roots.",counts,turn(2,2,-5,2),5,
  "One line must touch the signed graph and the other must cut it twice.","Completing the square gives ~2(x-2)^2-5~. The minimum is ~-5~, so the tangent must be ~y=-d=-5~.",
  "Hence ~d=5~. The other line gives ~(x-2)^2=5~, providing two further roots, distinct from 2.");
ask("Trace the changes","For ~|(x+1)^2-4|=d~, give the numbers of distinct roots at ~d=0,1,4,5~ in that order.",counts,turn(1,-1,-4,1),[2,4,3,2],
  "Move the height through zero, the central turning height and above it.","At zero solve ~(x+1)^2=4~ once, giving two roots. At 1 the possible squares are 5 and 3, giving four roots.",
  "At 4 the squares are 8 and 0, giving three roots. At 5 only 9 is possible, giving two roots.","ordered");

section("Test restrictions in context",undefined,11,[23,24,27],
  "Solve on the whole real line first. Compare each exact root with both ends of the permitted interval. Check any extra condition, such as a whole number of seconds. The graph can help you spot a missing point, especially at an endpoint.",
  ["A finite observation","A sensor records ~|t^2-5|=4~ during ~0\\le t\\le3~. Solving gives ~t=\\pm1~ and ~t=\\pm3~. Discard the negative times. Keep 1 and 3, including the final instant. Substitution gives readings of 4 at both times."]);
ask("A boundary is a solution","Solve ~|x^2-2x-9|=6~ for ~-1\\le x\\le5~.",windowed,limit(1,-2,-9,6,-1,5),[-1,3,5],
  "Translate the square by one unit, then compare all four answers with the interval.","The inside is ~(x-1)^2-10~. The signed equations give ~x=1\\pm4~ or ~x=1\\pm2~.",
  "From ~-3,-1,3,5~, only ~-3~ is outside. Both endpoints ~-1~ and 5 are included along with 3.");
ask("Do not round an endpoint","Find the exact solution to ~|(x-1)^2-4|=1~ for ~0\\le x\\le3~.",windowed,limit(1,-2,-3,1,0,3),"~1+\\sqrt3~",
  "Locate each radical between consecutive integers by comparing squares.","The solutions without the restriction are ~1\\pm\\sqrt5~ and ~1\\pm\\sqrt3~. Both minus signs give negative results.",
  "Since ~\\sqrt3<2<\\sqrt5~, only ~1+\\sqrt3~ is at most 3. The other positive value exceeds the upper bound.",
  ["~1+\\sqrt3~","~1+\\sqrt5~","~1-\\sqrt3~","~3~"]);
ask("A moving marker","A marker has position ~9-t^2~ metres at time t seconds. Select every time during ~0\\le t\\le5~ when it is exactly 7 m from the origin.",windowed,limit(-1,0,9,7,0,5),"~\\sqrt2~|~4~",
  "Model the distance as a magnitude. The graph uses x for time.","The equation ~|9-t^2|=7~ gives ~t^2=2~ or ~t^2=16~.",
  "Both negative times are outside the observation. At ~t=\\sqrt2~ the position is 7 m, and at ~t=4~ it is −7 m.",
  ["~-4~","~\\sqrt2~","~2~","~4~"]);
ask("Integer readings","An instrument samples ~|x^2-4|~ at each integer x from 0 to 3 inclusive. At which input does it read 3?",windowed,limit(1,0,-4,3,0,3),1,
  "An intersection inside the shaded band must also be at an integer.","The equations ~x^2-4=3~ and ~x^2-4=-3~ give ~x=\\pm\\sqrt7~ or ~x=\\pm1~.",
  "The interval keeps ~\\sqrt7~ and 1. Since ~4<7<9~, the first is not an integer. Only ~x=1~ gives a sampled reading of 3.");
ask("Infer the level from one point","An arch sensor reports ~|-x^2+6x-4|~ on ~0\\le x\\le6~. Find the reading at ~x=2~, then the number of other positions with this reading.",windowed,limit(-1,6,-4,4,0,6),[4,3],
  "Find the signed height at 2, then compare the other intersections with the interval.","At 2 the reading is ~|-4+12-4|=4~. The signed expression is ~5-(x-3)^2~, so ~(x-3)^2=1~ or ~9~.",
  "The positions are 2, 4, 0 and 6, all permitted. Excluding the given position leaves three others, at 0, 4 and 6.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Solve a four-root equation, find a critical height and interpret a restricted set of solutions. Record the sign of the original quadratic at each root and check that no boundary is lost.",
  ["Quick consistency test","For ~|x^2+2x-4|=5~, the expression is ~(x+1)^2-5~. The two squared distances from ~-1~ are 10 and 0. There are three distinct roots, ~-1-\\sqrt{10},-1,-1+\\sqrt{10}~. Their symmetry about ~-1~ checks the calculation."]);
ask("Exit · four exact values","Solve ~|3x^2+6x-12|=12~.",levels,plot(3,6,-12,12),[-4,-2,0,2],
  "Divide the magnitude by 3 before completing the square.","We obtain ~|x^2+2x-4|=4~, or ~|(x+1)^2-5|=4~.",
  "The square is 9 or 1. The solutions ~-1\\pm3~ and ~-1\\pm1~ give the four values ~-4,-2,0,2~.");
ask("Exit · one tangent","For ~|x^2+6x+1|=d~ find the height d that gives exactly three real solutions, then the x-coordinate of the repeated root of the tangent equation.",counts,turn(1,-3,-8,4),[8,-3],
  "Find the turning point of the original parabola.","The quadratic is ~(x+3)^2-8~, so the lower line must touch at ~(-3,-8)~. Hence ~d=8~.",
  "The tangent equation gives the repeated root ~x=-3~. The other line gives ~x=-3\\pm4~, two more distinct roots.","ordered");
ask("Exit · stop the clock","A display shows ~2|t^2-6t-1|+1~ from ~t=0~ to ~t=6~ seconds inclusive. At which times does it show 13?",windowed,limit(1,-6,-1,6,0,6),[1,5],
  "Isolate the magnitude, then solve at both signed heights before testing the times.","The required magnitude is 6. Since ~t^2-6t-1=(t-3)^2-10~, we have ~(t-3)^2=16~ or 4.",
  "The times are ~-1,7,1,5~ before restriction. Only 1 s and 5 s lie in the interval. In both cases the quadratic gives ~-6~, so the display shows 13.");

export const amQuadraticModulusDeck=assemble(additionalLessons[20],groups,cards,{model:fold,seed:plot(1,0,-4,0)},{
  hook:"A horizontal line can meet a parabola twice. After the part below the axis folds up, how could that same line meet the graph four times?",
  objective:"Sketch the modulus of a quadratic, use both signed levels to find exact solutions and explain how the number of solutions changes.",
  success:"I can account for tangencies, reject impossible levels, keep exact radicals and justify every endpoint decision.",
  codes:"0606 · 4.1 · Quadratic modulus equations",
  homework:"Sketch ~y=|x^2-4x-6|~. Find the four roots at height 6, then restrict x to the interval from 0 to 6 inclusive. Find the positive height giving three roots on the unrestricted graph and justify it.",
  examples,notes:[
    ["Reflect","Keep every x-coordinate. Replace only negative heights by their opposites."],
    ["Check the height","For ~d<0~ there are no solutions. At ~d=0~ solve ~q(x)=0~ once."],
    ["Two levels","For ~d>0~, solve both ~q(x)=d~ and ~q(x)=-d~. Use exact arithmetic to check the readings."],
    ["Count","Each line contributes zero, one or two intersections. Count a repeated root once. A quadratic modulus can have up to four distinct roots at a fixed height."],
    ["Restrict","Keep a value only if it satisfies the original equation and all input conditions. Include a permitted endpoint."]
  ]
});
