import {advancedLessons} from "./public-advanced-lessons";
import type {P3ModulusEquationsModel} from "./public-p3-modulus-equations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ModulusEquationsModel>();
const level="p3LevelRoots",isolate="p3IsolateMod",compare="p3CompareMod",signed="p3SignedCheck",parallel="p3ParallelCases";
const start=(...v:number[])=>[...v,0];


section("Check the target before splitting",undefined,10,[1,2,4],
  "For ~|u|=d~, inspect d first. A negative distance is impossible. For zero the only case is ~u=0~. For positive d the two cases are ~u=d~ and ~u=-d~. On the graph, find every input where the modulus reaches the stated height.",
  ["A point on either side","Solve ~|3x-1|=4~. The two signed equations are ~3x-1=4~ and ~3x-1=-4~. They give ~x=5/3~ and ~x=-1~. Their midpoint ~1/3~ is the input where the distance is zero."]);
ask("Two intersections","Find the real roots of ~|2x-3|=5~.",
  level,start(5,1,-3),[-1,4],"The input to the modulus can be 5 or −5.",
  "Solve ~2x-3=5~ to get ~x=4~. Solve ~2x-3=-5~ to get ~x=-1~.",
  "The two inputs give arguments 5 and ~-5~, so both meet the target.");
ask("A single contact","Solve ~|3x+2|=0~.",
  level,start(0,2,2),"-2/3","At height zero the sign choices coincide.",
  "The argument itself must be zero. Thus ~3x+2=0~.",
  "This gives ~x=-2/3~. The graph touches the axis at that input alone.");
ask("A target below zero","How many real solutions are there to ~|x-3|=-2~?",
  level,start(-2,0,-3),0,"Use the sign of the whole left side.",
  "For every real x the distance ~|x-3|~ is non-negative.",
  "The horizontal line at height ~-2~ is below the whole graph. There are zero intersections.");
ask("A negative coefficient inside","Solve ~|1-2x|=4~. Give both inputs.",
  level,start(4,3,1),["-3/2","5/2"],"Keep the sign of the coefficient when dividing.",
  "For ~1-2x=4~, subtract 1 and divide by ~-2~ to give ~x=-3/2~.",
  "For ~1-2x=-4~ the result is ~x=5/2~. Their midpoint ~1/2~ gives the zero of the argument.");
ask("Root separation","The two roots of ~|3x-2|=d~ are two units apart, where ~d>0~. Find d.",
  level,start(3,2,-2),3,"Express both roots in terms of d before taking the difference.",
  "The roots are ~(2-d)/3~ and ~(2+d)/3~.",
  "Their difference is ~2d/3~. Equate this to 2 to obtain ~d=3~.");

section("Undo the outside operations",undefined,11,[6,7,9,10],
  "For ~a|u|+b=c~ with ~a\\ne0~, isolate ~|u|=(c-b)/a~ before choosing signs. The isolated value decides whether a split is possible. A negative multiplier outside the bars changes the direction in which the rays open.",
  ["A downward graph","For ~7-3|x+2|=1~, subtract 7 and divide by ~-3~. Now ~|x+2|=2~ gives ~x=0~ or ~x=-4~. Both make the original left side ~7-6=1~."]);
ask("Subtract from a maximum","Solve ~3-2|2x-1|=1~.",
  isolate,start(1,0,3),[0,1],"Leave the modulus alone before considering its sign cases.",
  "Subtract 3 and divide by ~-2~, giving ~|2x-1|=1~.",
  "The equations ~2x-1=1~ and ~2x-1=-1~ give 1 and 0. Each produces height 1.");
ask("A fractional distance","Find the two solutions of ~2|2x-1|-1=2~.",
  isolate,start(2,3,-1),["-1/4","5/4"],"Keep the exact fraction after dividing by two.",
  "The isolated modulus is ~3/2~. Thus ~2x=1+3/2~ or ~2x=1-3/2~.",
  "Divide by 2 to obtain ~5/4~ and ~-1/4~. They are symmetric about ~1/2~.");
ask("A misleading positive target","How many real roots does ~2-|2x-1|=4~ have?",
  isolate,start(4,1,2),0,"Identify the largest possible value of the left side.",
  "Isolating gives ~|2x-1|=-2~. No distance is negative.",
  "The maximum possible height is 2, so there are no roots at height 4.");
ask("Make the roots coincide","Find the value of k for which ~2|2x-1|+k=-3~ has exactly one real root. Give k and that root.",
  isolate,start(-3,3,-3),[-3,"1/2"],"The target must meet the corner.",
  "The isolated distance is ~(-3-k)/2~. A single root requires this to vanish, giving ~k=-3~.",
  "Then ~2x-1=0~ and the root is ~1/2~.","ordered");
ask("Recover a multiplier","For ~a|2x-1|+3=0~, the value ~x=2~ is a solution. Find a and the other root.",
  isolate,start(0,1,3),[-1,-1],"Substitute the given input first.",
  "At 2 the distance is 3, so ~3a+3=0~ gives ~a=-1~.",
  "The remaining equation is ~|2x-1|=3~. The other case ~2x-1=-3~ gives ~x=-1~.","ordered");

section("Compare two moduli",undefined,10,[11,12,13,15],
  "For real u and v, ~|u|=|v|~ exactly when ~u^2=v^2~. Factor the difference of squares as ~(u-v)(u+v)=0~. Thus the arguments may be equal or opposite. The same input can satisfy both cases if both arguments vanish.",
  ["Two distances on a line","Solve ~|x-6|=|x+2|~. Equal arguments would give ~-6=2~, impossible. Opposite arguments give ~x-6=-x-2~, so ~x=2~. This is the midpoint of 6 and ~-2~."]);
ask("Equal or opposite","Solve ~|2x+1|=|x-2|~.",
  compare,start(1,-2,2),[-3,"1/3"],"Write both signed linear equations.",
  "Equal arguments give ~2x+1=x-2~, so ~x=-3~.",
  "Opposite arguments give ~2x+1=-x+2~, so ~x=1/3~. Both inputs satisfy the original equality.");
ask("A difference of squares","Use a difference of squares to solve ~|3x-2|=|x+2|~.",
  compare,start(-2,2,3),[0,2],"Subtract the two squares and factor before expanding.",
  "Factoring gives ~[(3x-2)-(x+2)][(3x-2)+(x+2)]=0~.",
  "Thus ~(2x-4)(4x)=0~, giving ~x=2~ or ~x=0~. The pairs of moduli agree in both cases.");
ask("One shared zero","For ~|3x+3|=|x+1|~, give the number of distinct real solutions and the solution itself.",
  compare,start(3,1,3),[1,-1],"Both arguments contain the same factor.",
  "The equation is ~3|x+1|=|x+1|~, so ~2|x+1|=0~.",
  "This gives just one root, ~x=-1~. Dividing by ~|x+1|~ would lose it.","ordered");
ask("Test both sign equations","Select every real solution of ~|2x-3|=|x+3|~ from the list.",
  compare,start(-3,3,2),"0|6","One route compares the arguments directly and one changes a whole sign.",
  "The first equation ~2x-3=x+3~ gives ~x=6~.",
  "The second ~2x-3=-x-3~ gives ~x=0~. These two cases exhaust the possibilities.",
  ["−6","0","2","6"]);
ask("Product of the inputs","Find the product of the two real roots of ~|3x+1|=|x-3|~.",
  compare,start(1,-3,3),-1,"Calculate both inputs before multiplying.",
  "The equal case gives ~2x=-4~, so ~x=-2~. The opposite case gives ~4x=2~, so ~x=1/2~.",
  "Their product is ~(-2)(1/2)=-1~.");

section("Check a signed right side",undefined,10,[16,17,19],
  "For ~|u|=v~, first require ~v\\ge0~. Only then can ~u=v~ or ~u=-v~ give valid solutions. Squaring alone tests ~|u|=|v|~ and may produce an extra input. Substitute every candidate in the original equation.",
  ["A candidate below zero","For ~|x-2|=2x+1~ we require ~x\\ge-1/2~. The equal case gives ~x=-3~, whose right side is ~-5~. Reject it. The opposite case gives ~x=1/3~. Both sides then equal ~5/3~."]);
ask("One false crossing","Solve ~|2x-3|=3x+1~. Enter only the valid root.",
  signed,start(1,-3,3),"2/5","The straight line must have non-negative height.",
  "Require ~x\\ge-1/3~. The signed equations give ~2x-3=3x+1~ or ~2x-3=-3x-1~, hence ~-4~ or ~2/5~.",
  "At ~-4~ the right side is negative. At ~2/5~ both sides equal ~11/5~, so retain only ~2/5~.");
ask("Two genuine crossings","Find all solutions of ~|2x-3|=x+1~.",
  signed,start(1,-3,1),["2/3",4],"Check against ~x\\ge-1~.",
  "Equal arguments give ~x=4~. Opposite arguments give ~3x=2~, hence ~x=2/3~.",
  "At these inputs both sides are respectively 5 and ~5/3~. Both are valid.");
ask("Every candidate fails","How many roots of ~|2x+1|=x-2~ are real solutions of the original equation?",
  signed,start(-2,1,1),0,"The right side requires an input at least 2.",
  "The cases ~2x+1=x-2~ and ~2x+1=-x+2~ give ~x=-3~ and ~x=1/3~.",
  "Both make the right side negative. Neither can equal a modulus, so the equation has zero solutions.");
ask("A falling line","Solve ~|2x+1|=-3x-3~.",
  signed,start(-3,1,2),-2,"Start by writing the restriction on x.",
  "The right side requires ~x\\le-1~. The two linear cases give ~5x=-4~ or ~2x+1=3x+3~, hence ~-4/5~ or ~-2~.",
  "The first candidate is too large. At ~x=-2~ both sides are 3.");
ask("Name the rejected candidate","Squaring ~|2x+2|=3x~ produces two candidates. Give the rejected value first, then the valid root.",
  signed,start(0,2,3),["-2/5",2],"A valid value must satisfy ~3x\\ge0~.",
  "From ~2x+2=3x~ get ~x=2~. From ~2x+2=-3x~ get ~x=-2/5~.",
  "The negative value gives a negative right side. The positive value gives 6 on both sides.","ordered");

section("Investigate parallel lines and overlaps",undefined,12,[21,22,24,27],
  "A sign equation can simplify to an identity or a contradiction. If an entire algebraic branch works, combine it with the original sign restriction. For ~|x-h|=m(x-h)+d~, the line is d units above the corner at ~x=h~ when d is positive. Compare its gradient with both rays.",
  ["Half a line survives","For ~|x+2|=-x-2~, the right side must be non-negative, so ~x\\le-2~. Every such x gives ~|x+2|=-(x+2)~. The solution is the whole left ray, including the corner."]);
ask("The right ray coincides","Select the complete solution set of ~|x-1|=x-1~.",
  parallel,start(0,1,1),"x ≥ 1","The straight line coincides with a ray and passes through the corner.",
  "For ~x\\ge1~ the argument is non-negative and the modulus returns ~x-1~.",
  "For ~x<1~ the right side is negative. Hence the whole solution set is ~x\\ge1~.",
  ["x = 1 only","x ≥ 1","x > 1","All real x"]);
ask("The other ray","Select the complete solution set of ~|x-2|=2-x~.",
  parallel,start(0,2,-1),"x ≤ 2","Write the right side as the negative of the argument.",
  "The right side is non-negative for ~x\\le2~. There ~|x-2|=-(x-2)=2-x~.",
  "For larger x the right side is negative. Include 2, where both sides vanish.",
  ["x < 2","x ≥ 2","x ≤ 2","x = 2 only"]);
ask("Parallel but higher","Solve ~|x-1|=x+1~.",
  parallel,start(2,1,1),0,"Compare the equation on each side of 1.",
  "On ~x\\ge1~ the equation ~x-1=x+1~ is impossible. On ~x<1~ it becomes ~1-x=x+1~.",
  "This gives ~x=0~, which is on the correct branch and makes both sides 1.");
ask("Parallel but lower","How many real solutions does ~|x-1|=x-2~ have?",
  parallel,start(-1,1,1),0,"Compare ~x-2~ directly with the argument ~x-1~.",
  "For any real x, ~|x-1|\\ge x-1~.",
  "But ~x-1>x-2~ always, so the graph lies strictly above the line. There are no solutions.");
ask("A steep line through the corner","Solve ~|x+1|=2x+2~.",
  parallel,start(0,-1,2),-1,"The line has a different gradient from either ray.",
  "For ~x\\ge-1~ the equation becomes ~x+1=2(x+1)~, giving ~x=-1~.",
  "For ~x<-1~ the right side is negative. Only the corner at ~x=-1~ works.");
ask("Always the same distance","How many real x satisfy ~|x-1|=1-x~ or ~|x-1|=x-1~? Choose the correct description.",
  parallel,start(0,1,-1),"Every real input","The lab starts with the first equation. Tap Next slope twice to see the second, then combine the rays.",
  "The first equality holds for ~x\\le1~ and the second for ~x\\ge1~.",
  "Their union covers every real x. At the corner both equalities hold.",
  ["No real input","One input","Two inputs","Every real input"]);
ask("The overlap parameter","The equation ~|x+2|=x+d~ has infinitely many solutions. Give d and the smallest solution.",
  parallel,start(0,-2,1),[2,-2],"The line can overlap only the branch with gradient 1.",
  "The rising branch has equation ~y=x+2~ for ~x\\ge-2~. The line coincides with it exactly when ~d=2~.",
  "The left ray meets this line at the corner only. Thus the smallest solution is ~-2~.","ordered");

section("Substitute into the original equation",undefined,7,[28,29,30],
  "Identify the target, choose the correct sign cases, check the original domain and combine repeated candidates once. When one equation is an identity, state every x for which it applies.",
  ["A shared root","For ~|2x+2|=|x+1|~, equality of the arguments gives ~x=-1~. The opposite case also gives ~x=-1~. Both original moduli vanish there. Record one distinct root."]);
ask("Exit · isolate first","Solve ~3-2|2x-1|=-1~.",
  isolate,start(-1,0,3),["-1/2","3/2"],"The negative target is possible because of the outside multiplier.",
  "Rearrange to ~|2x-1|=2~.",
  "The two cases give ~2x=3~ or ~2x=-1~, so the roots are ~3/2~ and ~-1/2~.");
ask("Exit · two linear moduli","Solve ~|3x-1|=|x+3|~.",
  compare,start(-1,3,3),["-1/2",2],"Use both equality and opposition.",
  "For equal arguments, ~2x=4~, so ~x=2~. For opposites, ~4x=-2~, so ~x=-1/2~.",
  "The common heights are 5 and ~5/2~ respectively. Both roots work.");
ask("Exit · keep the right sign","Find every real solution of ~|2x+1|=3x+2~.",
  signed,start(2,1,3),"-3/5","Check that the right side is at least zero.",
  "The equal case gives ~x=-1~. The opposite case gives ~5x=-3~, hence ~x=-3/5~.",
  "At ~-1~ the line is below zero. At ~-3/5~ the two sides both equal ~1/5~. Keep only ~-3/5~.");

export const p3ModulusEquationsDeck=assemble(advancedLessons.find(l=>l.id==="p3ModulusEquations")!,groups,cards,{model:signed,seed:start(1,-3,3)},{
  hook:"Two candidates survive squaring. Why does the graph show just one crossing?",
  objective:"Solve linear modulus equations against a constant, a second modulus or a signed line, including cases with a whole ray of solutions.",
  success:"I can justify the two sign cases, reject a negative target and give the entire solution set when a line overlaps a ray.",
  codes:"9709 P3 · 3.1 Algebra · Modulus equations",
  homework:"Solve ~|4x+1|=7~. Solve ~|2x-5|=|x+1|~. A pupil claims ~|x+4|=2x-1~ has two roots. Find both candidates and explain which survive.",
  examples,notes:[
    ["Target","A modulus is non-negative. Zero can give coincident sign cases."],
    ["Outside operations","Undo addition and scaling before choosing signs."],
    ["Two moduli","The arguments are equal or opposite. Both cases matter."],
    ["Signed line","Check the original right side at every candidate."],
    ["Identity","A coincident ray can supply infinitely many valid inputs."]
  ]
});
