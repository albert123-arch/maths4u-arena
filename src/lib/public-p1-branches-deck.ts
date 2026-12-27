import {advancedLessons} from "./public-advanced-lessons";
import type {P1BranchesModel} from "./public-p1-branches-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1BranchesModel>();
const cut="p1HorizontalCut",undo="p1UndoChain",sign="p1BranchSign",fall="p1FallingBranch",limits="p1BranchLimits",gap="p1ReciprocalUndo",back="p1BackCheck";
const start=(...v:number[])=>[...v,0];


section("Does each output have one source?",undefined,9,[1,3,5],
  "A one-one function sends distinct inputs to distinct outputs. An inverse function takes each reached output back to its unique source. A horizontal line can miss the graph. It must never meet it twice. Sweep the line, then give an argument covering the entire domain.",
  ["A repeated height","For ~f(x)=x^2+3~ the inputs −2 and 2 both produce 7. Reversing those arrows would assign two answers to 7. Restricting to ~x\\ge0~ makes the rule strictly increasing, so each output from 3 upwards has one source."]);
ask("Two inputs defeat an inverse","Take ~f(x)=x^2-1~ for every real x. Find both inputs giving the height 3.",
  cut,start(3,2,0),[-2,2],"Solve the equation for the chosen height.",
  "Set ~x^2-1=3~ and add 1 to give ~x^2=4~.",
  "Both ~x=-2~ and ~x=2~ work. An inverse on this range would have to return both, so it would fail to be a function.");
ask("A line can miss","For ~f(x)=\\lvert x\\rvert~ on ~x\\ge0~, how many intersections are there with ~y=-2~?",
  cut,start(-2,4,1),0,"Compare the height with the range.",
  "Here ~f(x)=x~ for non-negative x and its outputs are non-negative.",
  "The horizontal line at −2 misses the graph, so there are zero intersections. This does not prevent an inverse on the range.");
ask("Decide on the whole real line","Select all the one-one rules when each has domain ~\\mathbb R~.",
  cut,start(1,3,0),"~2-x~|~x^3~","Look for strict increase or decrease, or produce two inputs that collide.",
  "The line ~2-x~ strictly decreases. Cubing strictly increases across zero as well as on either side.",
  "The other two rules give equal outputs at −1 and 1. Only the line and cubic pass the test.",
  ["~2-x~","~x^2-1~","~x^3~","~\\lvert x\\rvert~"]);
ask("One trial is insufficient","The line ~y=-1~ meets ~y=x^2-1~ exactly once on the real line. What follows?",
  cut,start(-1,2,0),"This height has a unique source","Consider one higher horizontal line as a second test.",
  "The equation ~x^2-1=-1~ gives just ~x=0~.",
  "At height 0, both −1 and 1 work. The first trial establishes uniqueness only at height −1.",
  ["The entire function is one-one","An inverse exists on its full range","This height has a unique source","All higher lines miss"]);
ask("Restrictions that work","For ~f(x)=\\lvert x\\rvert~, select every listed domain on which f is one-one.",
  cut,start(2,4,-1),"~x\\le0~|~x>1~|~{-5}\\le x\\le-2~","Decide which intervals keep only one side of the turn.",
  "For ~x\\le0~ the rule is ~-x~, which strictly decreases. Any interval contained here also works. For ~x>1~ the rule strictly increases.",
  "On the remaining interval −1 and 1 give the same result, so that interval cannot work.",
  ["~x\\le0~","~{-1}\\le x\\le2~","~x>1~","~{-5}\\le x\\le-2~"]);

section("Reverse the order",undefined,10,[6,7,9,10],
  "Start with ~y=f(x)~ and express the original x in terms of y. Name the resulting rule ~f^{-1}~ and use the original range as its domain. The symbol ~f^{-1}(t)~ asks for an input that produced t. The reciprocal ~1/f(t)~ asks for a division.",
  ["Undo two steps","Let ~f(x)=5x-8~ for real x. From ~y=5x-8~ obtain ~5x=y+8~, then ~x=(y+8)/5~. Thus ~f^{-1}(t)=(t+8)/5~ for all real t. As a check, ~f(4)=12~ and ~f^{-1}(12)=4~."]);
ask("Start from a machine reading","A machine displays ~f(x)=3x+2~. What input gave the reading −4?",
  undo,start(-4,1,1),-2,"Undo the addition before the multiplication.",
  "Subtract 2 from −4 to obtain −6. This is three times the input.",
  "Divide by 3 to obtain −2. Sending −2 forwards gives ~3(-2)+2=-4~.");
ask("A decreasing rule","For ~f(x)=6-2x~ on the real line choose the formula for ~f^{-1}(t)~.",
  undo,start(4,2,1),"(6 − t) ÷ 2","Keep the negative coefficient when isolating x.",
  "Starting with ~t=6-2x~ gives ~t-6=-2x~.",
  "Division by −2 gives ~x=(6-t)/2~. For example, an output of 4 came from 1.",
  ["(t − 6) ÷ 2","6 − 2t","(6 − t) ÷ 2","2(6 − t)"]);
ask("Compare two symbols","Take ~f(x)=3x+2~. Give ~f^{-1}(2)~ and then ~1/f(2)~.",
  undo,start(2,1,1),[0,0.125],"Solve a linear equation for the first entry. Evaluate before dividing for the second.",
  "To undo 2 solve ~3x+2=2~, giving ~x=0~.",
  "For the reciprocal, ~f(2)=8~, so ~1/f(2)=1/8~. The ordered answers are 0 and ~1/8~.","ordered");
ask("Undo a cube below zero","For ~g(x)=(x+3)^3~ with real x, find ~g^{-1}(-8)~.",
  undo,start(-8,3,1),-5,"There is one real cube root of a negative number.",
  "Solve ~(x+3)^3=-8~. Take the real cube root to get ~x+3=-2~.",
  "Subtract 3 to recover ~x=-5~. Cubing the shifted input gives ~(-2)^3=-8~.");
ask("Inverse of a composite","Let ~f(x)=x/2-4~ and ~g(x)=3x+2~ for real x. Find ~(gf)^{-1}(5)~.",
  undo,start(5,1,1),10,"The last operation to act forwards is the first to undo.",
  "Solve ~g(u)=5~ to get ~u=(5-2)/3=1~.",
  "Now ~f(x)=1~ gives ~x=2(1+4)=10~. Checking forwards, ~g(f(10))=g(1)=5~.");

section("Choose the side before the sign",undefined,12,[11,13,15,16],
  "A square gives two possible signs before a domain is specified. For ~f(x)=(x-h)^2+k~, a right branch satisfies ~x-h\\ge0~ and a left branch satisfies ~x-h\\le0~. Use the matching sign of the root. Both complete branches have range ~t\\ge k~.",
  ["A left branch","Take ~f(x)=(x+2)^2+5~ with ~x\\le-2~. From ~(x+2)^2=t-5~ choose ~x+2=-\\sqrt{t-5}~. Hence ~f^{-1}(t)=-2-\\sqrt{t-5}~ for ~t\\ge5~. At 14 it returns −5, which lies on the chosen side."]);
ask("Right of the vertex","Let ~f(x)=(x-2)^2+2~ for ~x\\ge2~. Find ~f^{-1}(11)~.",
  sign,start(11,2,1),5,"The distance from the axis is non-negative on the right.",
  "Set ~(x-2)^2=11-2=9~. The possible values of ~x-2~ are 3 and −3.",
  "Here ~x-2\\ge0~, so ~x=2+3=5~. The other candidate, −1, is outside the domain.");
ask("Same rule on the left","Now define ~g(x)=(x-2)^2+2~ for ~x\\le2~. Find ~g^{-1}(11)~.",
  sign,start(11,2,-1),-1,"Keep the other point at this height.",
  "Again the distance from 2 is ~\\sqrt{11-2}=3~.",
  "The left point is ~2-3=-1~. The value 5 belongs to the right branch only.");
ask("A cutoff for an entire ray","For ~f(x)=(x+1)^2+2~ with ~x\\ge a~, find the smallest possible a for which f has an inverse.",
  sign,start(3,-1,0),-1,"Place the boundary at the turning point and consider moving it left.",
  "The minimum occurs at ~x=-1~. To its right f strictly increases, so ~a=-1~ works.",
  "If ~a<-1~, then a and its reflection ~-2-a~ both belong to the ray and have equal images. Hence no smaller cutoff works.");
ask("End a ray on the left","Find the greatest b for which ~g(x)=(x-1)^2+2~ is one-one on ~x\\le b~.",
  sign,start(6,1,-1),1,"Find the largest left branch.",
  "The axis is ~x=1~. All inputs at or below 1 lie on a strictly decreasing branch.",
  "Any ~b>1~ includes the pair b and ~2-b~, equally far from the axis. The greatest valid b is 1.");
ask("Complete the square before inverting","Let ~f(x)=x^2+4x+6~ for ~x\\le-2~. Choose its inverse rule on ~t\\ge2~.",
  sign,start(6,-2,-1),"~{-2}-\\sqrt{t-2}~","Write the original rule as a shifted square.",
  "Complete the square to get ~t=(x+2)^2+2~. Therefore ~(x+2)^2=t-2~.",
  "Since ~x+2\\le0~, the required sign is negative. This gives ~x=-2-\\sqrt{t-2}~.",
  ["~2-\\sqrt{t-2}~","~{-2}+\\sqrt{t-2}~","~{-2}-\\sqrt{t-2}~","~{-2}-\\sqrt{t+2}~"]);
ask("The sign of the leading term","For ~f(x)=10-2(x-1)^2~ on ~x\\le1~, find ~f^{-1}(2)~.",
  fall,start(2,1,-1),-1,"First isolate the square. The domain decides the sign of its root.",
  "From ~10-2(x-1)^2=2~ obtain ~2(x-1)^2=8~ and so ~(x-1)^2=4~.",
  "The condition ~x\\le1~ requires ~x-1=-2~. Hence ~x=-1~. Substitution gives ~10-2(4)=2~.");

section("Carry the endpoints across",undefined,11,[17,18,20,22],
  "The domain of the inverse is the range of the original function. Its range is the original domain. A root expression may have a wider real domain than the inverse is allowed to use. Transfer each endpoint with its inclusion mark, and reverse their order if f decreases.",
  ["An open end changes sides","For ~f(x)=(x-1)^2-1~ on ~-2<x\\le1~, the value 8 at −2 is excluded and the value −1 at 1 is attained. Thus ~f^{-1}(t)=1-\\sqrt{t+1}~ for ~-1\\le t<8~. This inverse has range ~-2<x\\le1~."]);
ask("Map two included endpoints","Let ~f(x)=(x-1)^2-1~ for ~1\\le x\\le4~. Enter the least and greatest inputs to the inverse in that order.",
  limits,start(3,1,0),[-1,8],"The original function is increasing along this entire interval.",
  "The two endpoint outputs are ~f(1)=-1~ and ~f(4)=3^2-1=8~.",
  "Every height between them occurs once, including the ends. The inverse accepts inputs from −1 to 8.","ordered");
ask("Follow an excluded endpoint","Suppose ~f(x)=(x-1)^2-1~ on ~-2\\le x<1~. Choose the domain of ~f^{-1}~.",
  limits,start(-1,2,2),"~{-1}<t\\le8~","Decide which original endpoint produces the maximum.",
  "This branch decreases from 8 at the included point −2 towards −1 at the excluded point 1.",
  "The inverse domain therefore contains 8 and omits −1, giving ~-1<t\\le8~.",
  ["~{-2}\\le t<1~","~{-1}\\le t<8~","~{-1}<t\\le8~","~{-1}<t<8~"]);
ask("Use an interior height","Take ~g(x)=(x-1)^2-1~ for ~-2<x\\le0~. Find ~g^{-1}(3)~.",
  limits,start(3,4,1),-1,"Solve for both candidates and check each against the interval.",
  "From ~(x-1)^2=4~ the candidates are −1 and 3.",
  "Only −1 is greater than −2 and at most 0. It returns ~(-2)^2-1=3~.");
ask("A real root may still be inadmissible","Let ~h(x)=(x-1)^2-1~ for ~2<x\\le4~. Select every listed input available to ~h^{-1}~.",
  limits,start(0,3,1),"1|3|8","The root can be real even when its value lies outside the branch.",
  "As x increases from 2 to 4, h increases from 0 to 8. The lower endpoint is excluded.",
  "Apply ~0<t\\le8~ to the list. Only 1, 3 and 8 remain.",
  ["−1","0","1","3","8","9"]);
ask("Range after reversing","Suppose ~g(x)=(x-1)^2-1~ for ~-2<x<0~. Which interval is the range of ~g^{-1}~?",
  limits,start(4,4,3),"~{-2}<x<0~","Which original set contains the recovered inputs?",
  "The inverse accepts the original output interval ~0<t<8~.",
  "It returns exactly the original inputs. Both ends were excluded, so its range is ~-2<x<0~.",
  ["~0<t<8~","~{-2}<x<0~","~{-2}\\le x\\le0~","~x\\le1~"]);
ask("Reconstruct the missing boundary","The rule ~f(x)=(x-1)^2-1~ has domain ~a\\le x\\le1~. Its inverse has domain ~-1\\le t\\le8~. Find a.",
  limits,start(8,2,0),-2,"Use the top of the range on the decreasing branch.",
  "At the left endpoint the output is 8, so ~(a-1)^2=9~.",
  "The original condition gives ~a\\le1~. Take ~a-1=-3~, giving ~a=-2~.");

section("Invert and check for exclusions",undefined,11,[23,24,26],
  "For a shifted reciprocal, find the input that makes the denominator zero and the output the fraction can never produce. Solve for the original input only after ruling out division by zero. A gap in the original range becomes a gap in the inverse domain.",
  ["Two different gaps","For ~f(x)=4+5/(x-3)~ with ~x\\ne3~, writing ~t-4=5/(x-3)~ shows ~t\\ne4~. Rearranging gives the unique input ~x=3+5/(t-4)~ for each other t. Thus the inverse has domain ~t\\ne4~ and range ~x\\ne3~."]);
ask("Which target stops the chain?","Let ~f(x)=2+6/(x+1)~ for ~x\\ne-1~. Give the single real value excluded from the domain of the inverse.",
  gap,start(2,-1,2),2,"Can the fractional term be zero?",
  "If the output were 2, we would need ~6/(x+1)=0~, which is impossible.",
  "For every ~t\\ne2~, the equation has the solution ~x=6/(t-2)-1~. Hence only 2 is missing.");
ask("Recover a negative input","Let ~g(x)=-1+6/(x-2)~ on its largest real domain. Evaluate ~g^{-1}(-3)~.",
  gap,start(-3,2,-1),-1,"Subtract the vertical shift, then divide 6 by what remains.",
  "From ~-3=-1+6/(x-2)~ obtain ~-2=6/(x-2)~.",
  "Thus ~x-2=-3~ and ~x=-1~. This avoids the original gap at 2.");
ask("Write the complete inverse","Take ~f(x)=1+6/(x+2)~ with ~x\\ne-2~. Choose its inverse with the correct domain.",
  gap,start(4,-2,1),"~{-2}+6/(t-1),\\ t\\ne1~","Exchange the two gaps as well as reversing the operations.",
  "Rearrange ~t-1=6/(x+2)~ to obtain ~x+2=6/(t-1)~.",
  "So ~f^{-1}(t)=-2+6/(t-1)~. The prohibited inverse input is 1, the unattainable output of f.",
  ["~1+6/(t+2),\\ t\\ne-2~","~2+6/(t-1),\\ t\\ne1~","~{-2}+6/(t-1),\\ t\\ne-2~","~{-2}+6/(t-1),\\ t\\ne1~"]);
ask("Find an inverse from a quotient","Take ~f(x)=(2x+4)/(x-1)~ with ~x\\ne1~. Find ~f^{-1}(6)~.",
  gap,start(6,1,2),2.5,"Solve directly or rewrite the numerator as twice the denominator plus 6.",
  "Substitute the target to get ~6(x-1)=2x+4~. Then ~4x=10~.",
  "So ~x=5/2~. This differs from 1, and the check is ~9/(3/2)=6~.");

ask("What does the wrong formula return?","For the right branch ~f(x)=(x-1)^2+2~, ~x\\ge1~, test the proposed rule ~q(t)=1-\\sqrt{t-2}~. Find ~q(f(4))~.",
  back,start(4,1,0),-2,"Evaluate the proposal exactly as given, then compare with 4.",
  "The output of f at 4 is ~3^2+2=11~.",
  "The proposal sends 11 to ~1-\\sqrt9=-2~. It fails to recover 4 and returns an input outside the right branch.");

section("Exit check · verify both directions",undefined,7,[28,29,30],
  "For inverse functions, ~f^{-1}(f(x))=x~ for x in the domain of f, and ~f(f^{-1}(t))=t~ for t in the range of f. The identity ~\\sqrt{u^2}=\\lvert u\\rvert~ explains why choosing the wrong sign can undo only one direction.",
  ["A convincing but incomplete check","Let ~f(x)=(x-1)^2+2~ on ~x\\ge1~. With ~g(t)=1+\\sqrt{t-2}~ for ~t\\ge2~, we have ~f(g(t))=t~ and ~g(f(x))=1+\\lvert x-1\\rvert=x~. The minus sign would return values below 1 for ~t>2~, outside the domain of f."]);
ask("Exit · an inverse on the left","Let ~f(x)=(x+2)^2+2~ for ~x\\le-2~. Find ~f^{-1}(6)~.",
  back,start(-4,-2,0),-4,"The original input lies no further right than −2.",
  "The equation gives ~(x+2)^2=4~. Its candidates are −4 and 0.",
  "Only −4 belongs to the left branch, and ~f(-4)=6~.");
ask("Exit · transfer a half-open interval","Let ~f(x)=(x-1)^2-1~ on ~2\\le x<4~. Choose the complete inverse.",
  limits,start(8,3,2),"~1+\\sqrt{t+1},\\ 0\\le t<8~","Take the right branch and transfer both endpoints.",
  "On this increasing interval ~x-1~ is positive, so recovering x gives ~1+\\sqrt{t+1}~.",
  "The attained lower output is 0. The upper limit 8 is excluded. Thus the inverse requires ~0\\le t<8~.",
  ["~1-\\sqrt{t+1},\\ 0\\le t<8~","~1+\\sqrt{t+1},\\ t\\ge-1~","~1+\\sqrt{t+1},\\ 0\\le t<8~","~1+\\sqrt{t+1},\\ 0<t\\le8~"]);
ask("Exit · decide the identity domain","For real x set ~p(x)=2-\\sqrt{(x-2)^2}~. Choose the complete set of x for which ~p(x)=x~.",
  back,start(1,2,0),"~x\\le2~","The square root of a square gives an absolute value.",
  "Write ~p(x)=2-\\lvert x-2\\rvert~. For ~x\\le2~ this is ~2-(2-x)=x~.",
  "For ~x>2~ it becomes ~4-x~, which would equal x only at 2, outside this case. Hence the full set is ~x\\le2~.",
  ["All real x","~x\\le2~","~x\\ge2~","Only 2"]);

export const p1BranchesDeck=assemble(advancedLessons.find(l=>l.id==="p1Branches")!,groups,cards,{model:cut,seed:start(3,2,0)},{
  hook:"A sensor squares a displacement. Could you reconstruct its starting position from just one reading?",
  objective:"Decide whether an inverse exists, restrict a domain, and find and verify a complete inverse rule.",
  success:"I can justify the sign of a root, transfer endpoint conditions and verify both compositions on their proper domains.",
  codes:"9709 P1 · 1.2 Functions · One-one rules and inverse branches",
  homework:"Invert ~f(x)=7-3x~ for real inputs. Give the complete inverse of ~g(x)=(x+3)^2-4~ for ~-6<x\\le-3~. For ~h(x)=5+8/(x-2)~ on its largest domain, identify the two gaps and check both inverse compositions.",
  examples,notes:[
    ["One-one","No two different inputs may produce the same output. A horizontal line can meet the graph at most once."],
    ["Undo","Reverse both the operations and their order. A reciprocal is a different operation."],
    ["Branch","Choose the sign of the square root from the original side of the axis."],
    ["Endpoints","The original range becomes the inverse domain. Retain each open or closed endpoint."],
    ["Check","Verify both directions and include every relevant exclusion."]
  ]
});
