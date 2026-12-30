import {advancedLessons} from "./public-advanced-lessons";
import type {FP2HyperbolicInverseModel} from "./public-fp2-inverse-hyperbolic-functions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2HyperbolicInverseModel>();
const a="fp2InverseMirror",b="fp2InversePrincipal",c="fp2InverseStrip",d="fp2InverseBranches",e="fp2InverseCompose";
const start=(...v:number[])=>[...v,0];

section("Reverse a mapping",undefined,10,[1,2,4],
  "The notation ~y=\\sinh^{-1}x~ means ~\\sinh y=x~. It is an inverse function. A reciprocal is written as ~1/\\sinh x~ or ~\\operatorname{cosech}x~. Interchange input and output to sketch an inverse.",
  ["Reflect a known point","Since ~\\sinh(\\ln2)=3/4~, the point ~(\\ln2,3/4)~ lies on the original graph. Its reflection in ~y=x~ is ~(3/4,\\ln2)~. Hence ~\\sinh^{-1}(3/4)=\\ln2~. The reciprocal of ~\\sinh(\\ln2)~ would instead be ~4/3~."]);
ask("Read a reflected coordinate","The graph of ~y=\\sinh x~ contains ~(p,15/8)~. What is the x-coordinate of the corresponding point on its inverse?",
  a,start(2,0),"15/8","Reflection in the diagonal interchanges coordinates.",
  "The reflected point is ~(15/8,p)~.",
  "The new horizontal coordinate is ~15/8~.");
ask("Invert at zero","Evaluate ~\\sinh^{-1}0~.",
  a,start(0,0),0,"Find the real argument whose sinh is zero.",
  "We have ~\\sinh0=0~ and sinh is strictly increasing.",
  "The unique inverse value is 0. The reciprocal of sinh at zero would be undefined.");
ask("Use an odd inverse","Given ~\\sinh(\\ln3)=4/3~, find ~\\sinh^{-1}(-4/3)~.",
  a,start(-3,0),"~-\\ln3~","Apply odd symmetry before reversing the mapping.",
  "Because sinh is odd, ~\\sinh(-\\ln3)=-4/3~.",
  "There is only one preimage, so the inverse returns ~-\\ln3~.",["~-\\ln3~","~\\ln3~","~-3/4~","~\\pm\\ln3~"]);
ask("Reverse a horizontal scale","Let ~f(t)=\\sinh(2t)~. Write ~f^{-1}(x)=k\\sinh^{-1}x~. Find k.",
  a,start(4,1),"1/2","Undo the outer function first.",
  "From ~x=\\sinh(2t)~ we obtain ~2t=\\sinh^{-1}x~.",
  "Divide by 2 to find ~k=1/2~.");
ask("Determine the domain","What is the real domain of ~y=\\sinh^{-1}(5x-2)~?",
  a,start(-1,1),"All real x","Think about the range of sinh.",
  "Sinh increases from negative infinity to positive infinity and attains every real value.",
  "Thus every real value of ~5x-2~ is allowed.",["~x\\ge2/5~","~-1<5x-2<1~","~x\\ne2/5~","All real x"]);

section("Choose the principal branch",undefined,10,[6,7,9,10],
  "Cosh is even. Restrict the original input to ~t\\ge0~ so that each output ~x\\ge1~ has a unique preimage. This defines ~\\cosh^{-1}x\\ge0~. Use the same input restriction for sech.",
  ["An equation versus an inverse value","Since ~\\cosh(\\ln 3)=5/3~, solving ~\\cosh t=5/3~ gives ~t=\\pm\\ln3~. The single value ~\\cosh^{-1}(5/3)~ is ~\\ln3~ because the principal range is non-negative."]);
ask("Reflect the endpoint","Give the coordinates of the endpoint of ~y=\\cosh^{-1}x~.",
  b,start(0,0),[1,0],"Reflect the left endpoint of the restricted cosh graph.",
  "The original graph begins at ~(0,1)~.",
  "Swapping coordinates gives ~(1,0)~. This endpoint belongs to the inverse.","ordered");
ask("Find the lower limit","The real domain of ~\\cosh^{-1}(3x-2)~ is ~x\\ge a~. Find a.",
  b,start(2,0),1,"The entire argument must be at least one.",
  "We need ~3x-2\\ge1~, hence ~3x\\ge3~.",
  "It follows that ~x\\ge1~ with equality allowed.");
ask("Count possible arguments","How many distinct real solutions are there to ~\\cosh t=9/5~?",
  b,start(3,0),2,"Contrast the full graph with its right half.",
  "The level ~9/5~ exceeds the minimum of 1.",
  "The two solutions are ~\\pm\\cosh^{-1}(9/5)~, one on each side of the origin.");
ask("Switch to the reciprocal curve","Which is the real domain of ~\\operatorname{sech}^{-1}x~ using the non-negative original branch?",
  b,start(4,1),"~0<x\\le1~","Identify the full set of values of sech on that branch.",
  "For ~t\\ge0~, ~1/\\cosh t~ decreases from 1 towards zero.",
  "It attains 1 but never zero. The inverse domain is ~0<x\\le1~.",["~x\\ge1~","~0<x\\le1~","~0\\le x<1~","~-1<x<1~"]);
ask("Undo a reciprocal output","For ~x=4/5~, write ~\\operatorname{sech}^{-1}x=\\cosh^{-1}a~. Find a.",
  b,start(1,1),"5/4","Use the same non-negative preimage for both functions.",
  "The equation ~1/\\cosh t=4/5~ means ~\\cosh t=5/4~.",
  "The required input for inverse cosh is ~a=5/4~.");

section("Exchange limits and boundaries",undefined,11,[11,12,14,15],
  "Tanh has range ~(-1,1)~ and is strictly increasing on all real numbers. Its inverse has domain ~(-1,1)~, range the whole real line and two vertical asymptotes.",
  ["A transformed open interval","For ~y=\\tanh^{-1}(2x+1)~, solve ~-1<2x+1<1~. This gives ~-1<x<0~. The two vertical asymptotes are ~x=-1~ and ~x=0~. Neither endpoint can be substituted."]);
ask("Mark both asymptotes","Give the x-coordinates of the vertical asymptotes of ~y=\\tanh^{-1}x~ in increasing order.",
  c,start(6,0),[-1,1],"Reflect the two horizontal asymptotes of tanh.",
  "The original limits are ~y=-1~ and ~y=1~.",
  "Reflection gives the two vertical lines ~x=-1~ and ~x=1~.","ordered");
ask("Find the open endpoints","Give the endpoints of the domain of ~\\tanh^{-1}(4x-3)~ in increasing order.",
  c,start(-4,0),["1/2",1],"Keep both inequalities strict.",
  "We require ~-1<4x-3<1~, giving ~2<4x<4~.",
  "The interval is ~1/2<x<1~ with endpoints ~1/2,1~.","ordered");
ask("Invert a slower curve","For ~f(t)=\\tanh(t/2)~, find k if ~f^{-1}(x)=k\\tanh^{-1}x~ on its domain.",
  c,start(0,1),2,"Start from ~x=f(t)~.",
  "For ~-1<x<1~, applying the inverse gives ~t/2=\\tanh^{-1}x~.",
  "It follows that ~t=2\\tanh^{-1}x~, so ~k=2~.");
ask("Exclude a limiting height","How many real t satisfy ~\\tanh t=1~?",
  c,start(8,0),0,"Check whether the limiting value is attained.",
  "For finite t the expression ~1-2/(e^{2t}+1)~ is strictly below 1.",
  "Thus no real t exists, and ~\\tanh^{-1}1~ has no real value.");
ask("An exact inverse value","Given ~\\tanh(\\ln2)=3/5~, evaluate ~\\tanh^{-1}(-3/5)~.",
  c,start(-2,1),"~-\\ln2~","Tanh is odd and one-to-one.",
  "Odd symmetry gives ~\\tanh(-\\ln2)=-3/5~.",
  "Inverting gives the single value ~-\\ln2~.",["~-5/3~","~\\ln2~","~-\\ln2~","~\\pm\\ln2~"]);

section("Reflect the disconnected branches",undefined,10,[16,17,19],
  "Cosech takes every non-zero real value once. Coth takes exactly the values with magnitude greater than one. Neither function needs its original domain reduced further.",
  ["The missing interval","If ~y=\\coth^{-1}x~ then ~\\tanh y=1/x~. We need ~\\lvert1/x\\rvert<1~, giving ~\\lvert x\\rvert>1~. Thus ~\\coth^{-1}x=\\tanh^{-1}(1/x)~ on this domain. There is no inverse value at either endpoint."]);
ask("One missing input","Which real x is omitted from the domain of ~\\operatorname{cosech}^{-1}x~?",
  d,start(-2,0),0,"Think about possible values of ~1/\\sinh t~.",
  "A reciprocal can never be zero. For non-zero x solve ~\\sinh t=1/x~ uniquely.",
  "Thus zero is the sole excluded input.");
ask("Find the accepted values","How many of ~-3,-1,0,1/2,1,4~ are in the real domain of ~\\coth^{-1}x~?",
  d,start(2,1),2,"Compare absolute values with one.",
  "The domain condition is ~\\lvert x\\rvert>1~, excluding both endpoints.",
  "Only ~-3~ and 4 remain. The count is 2.");
ask("A negative inverse argument","Express ~\\operatorname{cosech}^{-1}(-7/3)~ as ~\\sinh^{-1}a~. Give a.",
  d,start(-3,0),"-3/7","The new argument is the reciprocal of the given value.",
  "If ~1/\\sinh t=-7/3~, then ~\\sinh t=-3/7~.",
  "Sinh is one-to-one, so ~a=-3/7~.");
ask("A transformed gap","What are the two boundary points of the domain of ~\\coth^{-1}(2x-5)~? Give them in increasing order.",
  d,start(1,1),[2,3],"Solve the two strict inequalities separately.",
  "Either ~2x-5<-1~ or ~2x-5>1~, so ~x<2~ or ~x>3~.",
  "The excluded interval has endpoints 2 and 3.","ordered");
ask("Check the range after reflection","Which statement describes the range of ~y=\\operatorname{cosech}^{-1}x~?",
  d,start(0,0),"All non-zero real values","The original domain becomes the inverse range.",
  "Cosech is one-to-one on its two branches taken together because their values have opposite signs.",
  "The original argument can be any non-zero real number. This gives the full inverse range.",["All non-zero real values","All real values","Positive values only","Values of magnitude above one"]);

section("Check the order of composition",undefined,12,[21,22,24,26],
  "The inverse undoes the forward function on its chosen branch. Applying inverse cosh to cosh of a negative input produces the non-negative partner.",
  ["A sign lost in a composition","If ~u=-4~, then ~\\cosh^{-1}(\\cosh u)=\\cosh^{-1}(\\cosh4)=4~. For all real u this composition equals ~\\lvert u\\rvert~. In the other order ~\\cosh(\\cosh^{-1}v)=v~ requires ~v\\ge1~."]);
ask("Recover the principal argument","Find ~\\cosh^{-1}(\\cosh(-3))~.",
  e,start(-3,0),3,"Use even symmetry before inverting.",
  "The inside value equals ~\\cosh3~.",
  "The non-negative preimage is 3.");
ask("Keep the original sign","Evaluate ~\\sinh^{-1}(\\sinh(-2))~.",
  e,start(-2,1),-2,"The original sinh function is one-to-one.",
  "The inverse is defined on every real output of sinh.",
  "It therefore returns the original input ~-2~ without a sign change.");
ask("A shifted composition","Solve ~\\cosh^{-1}(\\cosh(x-2))=5~. Give both solutions in increasing order.",
  e,start(-1,0),[-3,7],"Replace the composition by an absolute value.",
  "We get ~\\lvert x-2\\rvert=5~, so ~x-2=\\pm5~.",
  "The two solutions are ~x=-3~ and ~x=7~.","ordered");
ask("Reverse the order","For which real x is ~\\cosh(\\cosh^{-1}(x+4))=x+4~ meaningful and true? Give the least possible x.",
  e,start(2,0),-3,"Only the inner inverse creates a restriction.",
  "We require ~x+4\\ge1~.",
  "The composition then restores ~x+4~. The smallest input is ~-3~.");
ask("A tanh composition","Find ~\\tanh(\\tanh^{-1}(7/9))~.",
  e,start(1,1),"7/9","Check the input interval first.",
  "Since ~-1<7/9<1~, the inverse returns a unique argument.",
  "Applying tanh restores the original value ~7/9~.");
ask("Inverse of an even reciprocal","Evaluate ~\\operatorname{sech}^{-1}(\\operatorname{sech}(-6))~ on the principal branch.",
  e,start(-2,0),6,"Choose the non-negative preimage.",
  "Sech is even, so the inside value is also ~\\operatorname{sech}6~.",
  "The restricted inverse therefore gives 6.");
ask("Track both stages","Evaluate ~\\cosh^{-1}(\\cosh(\\sinh^{-1}(\\sinh(-7))))~.",
  e,start(-1,1),7,"Evaluate from the innermost pair outwards.",
  "The sinh pair returns ~-7~.",
  "The cosh pair then takes its absolute value, giving 7.");

section("Exit check",undefined,7,[28,29,30],
  "Check the domain, choose the branch and identify whether the problem asks for an inverse value or the complete solution set of an equation.",
  ["A domain with two pieces","For ~\\cosh^{-1}(x^2-3)~ we require ~x^2-3\\ge1~, hence ~x\\le-2~ or ~x\\ge2~. Both endpoints give inverse value zero."]);
ask("Exit · a single inverse","How many real values are represented by the expression ~\\cosh^{-1}7~?",
  b,start(2,0),1,"Distinguish this expression from solving ~\\cosh t=7~.",
  "Seven lies in the real inverse domain.",
  "The principal inverse returns exactly one non-negative number.");
ask("Exit · two open boundaries","Give the boundary points for the real domain of ~\\tanh^{-1}(x/3)~ in ascending order.",
  c,start(-4,1),[-3,3],"Constrain the inner expression.",
  "The condition is ~-1<x/3<1~.",
  "Thus ~-3<x<3~. Both boundary points are excluded.","ordered");
ask("Exit · restore the branch","Solve ~\\cosh^{-1}(\\cosh(2x+1))=3~. Give the two real roots in order.",
  e,start(-2,0),[-2,1],"Apply the absolute value rule.",
  "We have ~2x+1=-3~ or ~2x+1=3~.",
  "These give ~x=-2~ and ~x=1~, respectively.","ordered");

export const fp2HyperbolicInverseDeck=assemble(advancedLessons.find(l=>l.id==="fp2HyperbolicInverse")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"A graph can meet a level twice. How can its inverse still return a single number?",
  objective:"Read inverse graphs by exchanging coordinates, state their domains and ranges and use the selected branches in compositions.",
  success:"I can distinguish inverse notation from a reciprocal and explain the sign returned by a principal inverse.",
  codes:"9231 Further Pure Mathematics 2 · 2.1 Hyperbolic functions · Inverses and branches",
  homework:"Find the domain of ~\\tanh^{-1}(2x-5)~. Solve ~\\cosh^{-1}(\\cosh(3x-2))=4~. Sketch ~y=\\coth^{-1}x~ by reflecting both branches and label every asymptote.",
  examples,notes:[
    ["Reflection","The diagonal ~y=x~ exchanges inputs with outputs."],
    ["Principal value","Inverse cosh and inverse sech return non-negative values."],
    ["Open interval","Inverse tanh accepts only arguments strictly between ~-1~ and 1."],
    ["Reciprocal curves","Inverse cosech requires ~x\\ne0~. Inverse coth requires ~\\lvert x\\rvert>1~."],
    ["Composition","~\\cosh^{-1}(\\cosh x)=\\lvert x\\rvert~ but ~\\sinh^{-1}(\\sinh x)=x~."]
  ]
});
