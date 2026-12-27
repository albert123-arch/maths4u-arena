import {additionalLessons} from "./public-additional-lessons";
import type {AmInverseBranchesModel} from "./public-am-inverse-branches-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmInverseBranchesModel>();
const branch="amChooseRoot",turn="amVertexInverse",ends="amBoundInverse",root="amUndoRadical",check="amCheckBranch";
const start=(...v:number[])=>[...v,1,0];

section("Make the domain choose the sign",undefined,9,[1,3,5],
  "For ~y=(x-h)^2~, the distance from x to h is ~\\sqrt y~. The right branch has ~x=h+\\sqrt y~ and the left has ~x=h-\\sqrt y~. The inverse must return values in the original domain. A square root denotes the non-negative value.",
  ["Same height on opposite sides","The height 16 on ~y=(x-3)^2~ occurs at ~3\\pm4~. On ~x\\leq3~ only −1 is allowed. On ~x\\geq3~ only 7 is allowed. Each restriction gives a different inverse."]);
ask("Go to the right","For ~f(x)=(x+2)^2~ with ~x\\geq-2~, find ~f^{-1}(4)~.",branch,start(-2,0,4),0,
  "Start at −2 and use the non-negative distance.","Solve ~(t+2)^2=4~. The possible inputs are −4 and 0.",
  "Only 0 satisfies ~t\\geq-2~. The inverse returns 0.");
ask("Go to the left","The function ~f(x)=(x-2)^2~ is restricted to ~x\\leq2~. Find ~f^{-1}(1)~.",branch,start(2,1,1),1,
  "Move one unit to the left of the vertex.","The two solutions are ~2-1~ and ~2+1~.",
  "The input 3 is excluded. The correct return is 1.");
ask("Write the left branch","For ~f(x)=(x+1)^2~ with ~x\\leq-1~, choose the inverse rule for ~x\\geq0~.",branch,start(-1,1,4),"~-1-\\sqrt{x}~",
  "Which sign always returns a value at most −1?","For the original input t, ~t+1~ is non-positive. Thus ~t+1=-\\sqrt y~.",
  "The inverse is ~-1-\\sqrt{x}~. The restriction forces the minus sign.",
  ["~1-\\sqrt{x}~","~-1+\\sqrt{x}~","~-1-\\sqrt{x}~"]);
ask("Where both rules agree","Take the two inverse branches of ~y=(x-1)^2~ separately. At which inverse input do they return the same value?",branch,start(1,0,0),0,
  "Equate the two expressions for the returned input.","The equality ~1+\\sqrt{t}=1-\\sqrt{t}~ requires ~2\\sqrt{t}=0~.",
  "The input is 0. The common return value is 1.");
ask("An exact irrational return","Find the exact value of ~f^{-1}(3)~ if ~f(x)=(x-2)^2~ for ~x\\leq2~.",branch,start(2,1,3),"~2-\\sqrt3~",
  "Keep the square root exact and check the original interval.","The input lies a distance ~\\sqrt3~ from 2. It must be at most 2.",
  "The answer is ~2-\\sqrt3~. Squaring its difference from 2 returns 3.",
  ["~2+\\sqrt3~","~2-\\sqrt3~","~\\sqrt3-2~"]);

section("Read the vertex before inverting",undefined,12,[6,7,9,11],
  "Complete the square to see the vertex. The direction in which the parabola opens determines the inverse domain. The side of the vertex selected by the original domain determines the sign before the square root.",
  ["A falling right branch","Let ~f(x)=6x-x^2-4~ for ~x\\geq3~. Then ~f(x)=5-(x-3)^2~. Its range is ~y\\leq5~. Since ~x-3\\geq0~, the inverse is ~f^{-1}(x)=3+\\sqrt{5-x}~ for ~x\\leq5~."]);
ask("From expanded form to a value","Let ~f(x)=x^2-2x+3~ on ~x\\geq1~. Find ~f^{-1}(3)~.",turn,start(1,2,0,0,3),2,
  "Write the rule as a square plus a constant.","We have ~f(t)=(t-1)^2+2~. Setting this equal to 3 leaves ~(t-1)^2=1~.",
  "The right branch gives ~t=1+1=2~.");
ask("A left branch above a minimum","For ~f(x)=x^2+4x+3~ on ~x\\leq-2~, choose the inverse for ~x\\geq-1~.",turn,start(-2,-1,1,0,3),"~-2-\\sqrt{x+1}~",
  "Locate the minimum by adding and subtracting 4.","The equation is ~y=(t+2)^2-1~. Thus ~(t+2)^2=y+1~.",
  "Since ~t+2\\leq0~, the inverse is ~-2-\\sqrt{x+1}~.",
  ["~-2-\\sqrt{x+1}~","~-2+\\sqrt{x+1}~","~2-\\sqrt{x-1}~"]);
ask("Maximum and inverse boundary","Let ~f(x)=1+2x-x^2~ on ~x\\geq1~. Enter the largest input of its inverse and then the corresponding return.",turn,start(1,2,0,1,2),[2,1],
  "The maximum of the original is the upper endpoint of the inverse domain.","Complete the square to obtain ~2-(x-1)^2~. The maximum is 2 at input 1.",
  "Therefore the inverse accepts inputs at most 2 and sends 2 to 1.","ordered");
ask("Separate opening from side","Find ~f^{-1}(-3)~ for ~f(x)=-x^2-2x~ on ~x\\leq-1~.",turn,start(-1,1,1,1,-3),-3,
  "The curve opens downwards and the chosen side is left.","Rewrite as ~1-(t+1)^2=-3~. Then ~(t+1)^2=4~.",
  "Use ~t+1=-2~. Thus ~t=-3~ and the alternative value 1 is excluded.");
ask("Choose every legal input","For ~f(x)=x^2-4x+2~ restricted to ~x\\geq2~, select all listed inputs accepted by ~f^{-1}~.",turn,start(2,-2,0,0,-2),"−2|−1|2",
  "Use the minimum of the original function.","The rule is ~(x-2)^2-2~ and its range begins at −2.",
  "The inverse accepts −2, −1 and 2. Only −3 is below the minimum.",["−3","−2","−1","2"]);
ask("A complete inverse statement","For ~f(x)=-x^2+4x-5~ on ~x\\geq2~, choose the inverse with its domain.",turn,start(2,-1,0,1,-2),"~2+\\sqrt{-1-x},\\ x\\leq-1~",
  "Check the sign inside the root and the sign before it separately.","Write ~y=-1-(t-2)^2~. The square equals ~-1-y~, requiring ~y\\leq-1~.",
  "Since ~t\\geq2~, take the positive offset and get ~2+\\sqrt{-1-x}~.",
  ["~2-\\sqrt{-1-x},\\ x\\leq-1~","~2+\\sqrt{-1-x},\\ x\\leq-1~","~2+\\sqrt{x+1},\\ x\\geq-1~"]);

section("Swap intervals and endpoints",undefined,11,[12,13,15,16],
  "List the two endpoint pairs in the original direction. Keep track of which points are included. Swap the coordinates. If the function decreases, put the new inputs back in increasing order.",
  ["An open end changes position","For ~f(x)=(x-4)^2~ on ~1<x\\leq4~, the endpoint pairs are ~(1,9)~ excluded and ~(4,0)~ included. The inverse is ~4-\\sqrt x~ with domain ~0\\leq x<9~ and range ~1<y\\leq4~."]);
ask("Both endpoints included","For ~f(x)=(x+1)^2+1~ on ~[-1,1]~, enter the smallest and largest inverse inputs.",ends,start(-1,1,0,0,0,0,5),[1,5],
  "Evaluate at the two ends of the rising branch.","At −1 the height is 1 and at 1 it is ~2^2+1=5~.",
  "All heights between them occur, including both endpoints. The inverse domain is ~[1,5]~.","ordered");
ask("Keep the open circle open","For ~f(x)=(x-1)^2~ on ~-1<x\\leq1~, what is the inverse domain?",ends,start(1,0,1,0,0,2,4),"~[0,4)~",
  "The excluded input is at the high end of the graph.","At input 1 the height is 0, included. As the input approaches −1 the height approaches 4.",
  "The left endpoint is excluded and this branch never reaches 4. Thus ~0\\leq x<4~ for the inverse.",
  ["~(0,4]~","~[0,4]~","~[0,4)~"]);
ask("A boundary away from the vertex","Let ~f(x)=x^2-1~ on ~1<x\\leq2~. Select every listed input accepted by its inverse.",ends,start(0,-1,0,0,1,1,0),"1|2|3",
  "The allowed domain starts to the right of the turning point.","The output approaches 0 from above at the excluded input 1. At 2 the height is 3.",
  "The inverse accepts ~0<x\\leq3~, so 1, 2 and 3 work.",["−1","0","1","2","3","4"]);
ask("A downward arc","For ~f(x)=1-x^2~ on ~0\\leq x<2~, give the inverse domain.",ends,start(0,1,0,1,0,2,-3),"~(-3,1]~",
  "The smallest limiting height is at the excluded right endpoint.","At zero the height is 1, included. At the missing endpoint 2 it would be −3.",
  "The inverse domain is ~-3<x\\leq1~.",["~[-3,1)~","~(-3,1]~","~[0,2)~"]);
ask("Recover the two endpoint values","For ~f(x)=(x+1)^2~ on ~[-3,-2]~, give ~f^{-1}(1)~ then ~f^{-1}(4)~.",ends,start(-1,0,1,0,1,0,4),[-2,-3],
  "The original interval is on the left of −1.","We have ~f(-2)=1~ and ~f(-3)=4~.",
  "The inverse sends the smaller height to the larger original input. The returns are −2 and −3.","ordered");

section("Reverse a square-root rule",undefined,11,[17,18,20,22],
  "First isolate the root. Its value must be non-negative, which restricts the inverse input. Then square both sides. Only the part of the new quadratic consistent with the original range belongs to the inverse.",
  ["A decreasing root","For ~y=5-\\sqrt{x+3}~, rearrange to ~5-y=\\sqrt{x+3}~. Thus ~y\\leq5~ and ~x=(5-y)^2-3~. The inverse rule is ~(5-x)^2-3~ on ~x\\leq5~."]);
ask("Undo a positive root","Let ~f(x)=1+\\sqrt{x-2}~. Find ~f^{-1}(3)~.",root,start(1,2,0,0,2),6,
  "Subtract 1 before squaring.","Solve ~\\sqrt{t-2}=2~. Squaring gives ~t-2=4~.",
  "The recovered input is 6. Substitution gives ~1+\\sqrt4=3~.");
ask("The lost restriction","For ~f(x)=2-\\sqrt{x+1}~, choose the complete inverse.",root,start(2,-1,1,0,-1),"~(x-2)^2-1,\\ x\\leq2~",
  "The original output cannot exceed 2.","From ~2-y=\\sqrt{t+1}~ we need ~2-y\\geq0~. Squaring gives ~t=(2-y)^2-1~.",
  "The rule becomes ~(x-2)^2-1~ on ~x\\leq2~. Ignoring the restriction would introduce extra inputs.",
  ["~(x-2)^2-1,\\ x\\geq2~","~(x-2)^2-1,\\ x\\leq2~","~(x+2)^2-1,\\ x\\leq2~"]);
ask("A reversed radicand","Let ~f(x)=\\sqrt{2-x}-1~. Find ~f^{-1}(1)~.",root,start(-1,2,0,1,2),-2,
  "The unknown appears with a negative coefficient inside the root.","Add 1 to give ~\\sqrt{2-t}=2~. Thus ~2-t=4~.",
  "The input is −2. It is permitted since the original input must be at most 2.");
ask("Identify the missing condition","After inverting ~f(x)=\\sqrt{x+2}~, a learner writes ~g(x)=x^2-2~ for all real x. Which input shows the error because ~f(g(x))\\ne x~?",root,start(0,-2,0,0,-2),"−2",
  "Compare the original output range with the proposed inverse domain.","The composition is ~\\sqrt{x^2}=|x|~. For −2 it gives 2.",
  "The other two options are non-negative and work. The inverse rule needs ~x\\geq0~.",["0","2","−2"]);
ask("Read two limiting values","Let ~f(x)=-1-\\sqrt{1-x}~. Give the largest input of its inverse and then the greatest value the inverse can return.",root,start(-1,1,1,1,0),[-1,1],
  "Identify the domain and range before reversing.","The original accepts ~x\\leq1~ and returns ~y\\leq-1~. Both boundary values occur together.",
  "Its inverse accepts inputs up to −1 and returns values up to 1.","ordered");
ask("Check after squaring","For ~f(x)=1-\\sqrt{x-2}~, which statement about the claim ~f^{-1}(3)=6~ is correct?",root,start(1,2,1,0,2),"3 is outside the inverse domain.",
  "Return to the equation before squaring.","The equation would require ~\\sqrt{t-2}=-2~, which is impossible. Squaring hides this sign condition.",
  "At 6 the original gives −1. No input can return 3 because every original output is at most 1.",
  ["The claim is correct.","3 is outside the inverse domain.","The inverse sends 3 to −6."]);

section("Check the branch by substitution",undefined,10,[23,25,27],
  "For a proposed inverse g test both the returned value and its membership in the original domain. Use ~\\sqrt{z^2}=|z|~ to simplify a composition. The sign of z matters.",
  ["The vertex hides a wrong sign","For ~f(x)=(x-4)^2~ on ~x\\leq4~, the trial ~g(y)=4+\\sqrt y~ works at zero. But ~f(2)=4~ and ~g(4)=6~, outside the original domain. The correct inverse is ~4-\\sqrt y~."]);
ask("Use an input away from the vertex","Let ~f(x)=(x-1)^2~ on ~x\\leq1~. For the attempted inverse ~g(x)=1+\\sqrt{x}~, find ~g(f(-1))~.",check,start(1,0,1,0,1,2),3,
  "Compute the original image first.","At −1 the original height is ~(-1-1)^2=4~.",
  "The proposed rule returns ~1+2=3~, different from −1 and outside the original domain.");
ask("Why the boundary test fails","For ~f(x)=(x+2)^2+1~ on ~x\\geq-2~, a candidate is ~g(x)=-2-\\sqrt{x-1}~. Which single allowed input t satisfies ~g(f(t))=t~?",check,start(-2,1,0,0,1,0),-2,
  "The proposed rule returns a value at most −2.","The original requires ~t\\geq-2~ while ~g(f(t))\\leq-2~. Equality is possible only at −2.",
  "Indeed ~f(-2)=1~ and ~g(1)=-2~. The vertex cannot distinguish the signs.");
ask("Simplify the absolute value","Let ~f(x)=(x-2)^2-1~ on ~x\\leq2~. In checking ~g(f(x))~ for ~g(x)=2-\\sqrt{x+1}~, which expression replaces ~\\sqrt{(x-2)^2}~ throughout the original domain?",check,start(2,-1,1,0,0,1),"~2-x~",
  "The principal square root is non-negative.","We have ~\\sqrt{(x-2)^2}=|x-2|~. On this domain ~x-2\\leq0~.",
  "Thus the root is ~2-x~. Substitution gives ~2-(2-x)=x~.",
  ["~x-2~","~2-x~","~x+2~"]);
ask("Is the second step allowed?","Let ~f(x)=1-(x+1)^2~ on ~x\\geq-1~ and ~g(x)=-1-\\sqrt{1-x}~. Which statement about ~f(g(0))~ is correct?",check,start(-1,1,0,1,1,1),"It is undefined because the inner value is −2.",
  "Evaluate g before using the formula for f.","The value ~g(0)=-2~ is below the allowed input boundary of −1.",
  "The second step is forbidden. Substituting −2 into the quadratic expression alone would ignore the restriction.",
  ["It equals zero.","It equals −2.","It is undefined because the inner value is −2."]);
ask("Return to the original input","On ~x\\leq1~, let ~f(x)=2-(x-1)^2~ and ~g(x)=1-\\sqrt{2-x}~. Enter ~f(-1)~ and ~g(f(-1))~.",check,start(1,2,1,1,0,2),[-2,-1],
  "The inverse uses a negative offset from 1.","First ~f(-1)=2-4=-2~. Then ~g(-2)=1-\\sqrt{4}~.",
  "The return is −1. It is in the original domain and equals the starting value.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Find the vertex, select the side and check any endpoint. Then use the inverse to recover one legal input.",
  ["A one-sided inverse","For ~f(x)=7-(x-3)^2~ restricted to ~x<3~, the range is ~y<7~. Hence the inverse is ~3-\\sqrt{7-x}~ for ~x<7~. At input 6 it returns 2."]);
ask("Exit · choose the correct side","For ~f(x)=x^2+2x-1~ on ~x\\leq-1~, give the minimum inverse input and then ~f^{-1}(2)~.",turn,start(-1,-2,1,0,2),[-2,-3],
  "Find the completed square and its minimum.","We have ~f(x)=(x+1)^2-2~, so the inverse domain begins at −2.",
  "At height 2 the distance from −1 is 2. Move left to get −3.","ordered");
ask("Exit · exchange endpoints","For ~f(x)=1-(x-1)^2~ on ~1<x\\leq3~, choose the inverse domain.",ends,start(1,1,0,1,0,1,1),"~[-3,1)~",
  "The vertex is excluded here.","The limiting height at 1 is 1, excluded. At 3 the height is −3, included.",
  "The new inputs therefore satisfy ~-3\\leq x<1~.",["~(-3,1]~","~[-3,1)~","~(1,3]~"]);
ask("Exit · reverse the root","For ~f(x)=2-\\sqrt{1-x}~, find ~f^{-1}(0)~ and then the largest allowed input for ~f^{-1}~.",root,start(2,1,1,1,-2),[-3,2],
  "Isolate the non-negative square root.","From ~\\sqrt{1-t}=2~ obtain ~1-t=4~, so ~t=-3~.",
  "The original outputs are at most 2. Its inverse therefore accepts inputs up to and including 2.","ordered");

export const amInverseBranchesDeck=assemble(additionalLessons[77],groups,cards,{model:branch,seed:start(1,1,4)},{
  hook:"A parabola gives two possible inputs for a height. If you know the original domain, can you decide which one must be returned?",
  objective:"Find inverses of restricted quadratic and square-root functions and give their domains and ranges.",
  success:"I can choose the correct sign, exchange endpoint conditions and reject an invalid branch using substitution.",
  codes:"0606 · 1.6b · Inverses on restricted domains",
  homework:"Invert ~f(x)=x^2-6x+5~ on ~x\\leq3~. For ~g(x)=4-(x+1)^2~ on ~-1<x\\leq2~, give the inverse with its domain. Invert ~h(x)=3-\\sqrt{x+4}~ and check both compositions with the necessary restrictions.",
  examples,notes:[
    ["Square root","The square root of a square is an absolute value."],
    ["Branch","The side of the vertex determines the sign before the root."],
    ["Domain","The inverse accepts exactly the range of the original."],
    ["Endpoints","After swapping coordinates an open point remains open."],
    ["Check","Test an input away from the vertex and check that the return is permitted."]
  ]
});
