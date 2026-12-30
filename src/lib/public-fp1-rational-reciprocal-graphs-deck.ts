import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RationalReciprocalModel} from "./public-fp1-rational-reciprocal-graphs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RationalReciprocalModel>();
const a="fp1RatInvertPoint",b="fp1RatInvertZero",c="fp1RatInvertHole",d="fp1RatInvertTurn",e="fp1RatInvertSlope";
const start=(...v:number[])=>[...v,0];

section("Keep the input",undefined,10,[1,2,4],
  "Pair each allowed height with its reciprocal and locate points shared by both graphs. Throughout this lesson ~g(x)=1/f(x)~.",
  ["Shared points on a line","Take ~f(x)=(x-4)/3~. At ~x=10~ the height 2 becomes ~1/2~. Where the graphs meet, ~f(x)^2=1~, so ~x-4=\\pm3~. Mark ~(1,-1)~ and ~(7,1)~ on both curves. Exclude ~x=4~ from g."]);
ask("Transfer one point","The curve ~y=f(x)~ contains ~(-2,-3/2)~. Find ~g(-2)~.",
  a,start(-2,0),"-2/3","Which coordinate stays unchanged?",
  "Keep the input ~-2~.",
  "Divide one by ~-3/2~ to get ~-2/3~.");
ask("Read the graph backwards","At ~x=0~ the reciprocal graph has height ~-2~. What is ~f(0)~?",
  a,start(0,0),"-1/2","The heights multiply to one.",
  "Solve ~-2f(0)=1~.",
  "This gives ~f(0)=-1/2~.");
ask("Small positive heights","If ~0<f(x)<1~, which description fits ~g(x)~?",
  a,start(2,0),"~g(x)>1~","Divide the inequality ~f(x)<1~ by a positive quantity.",
  "Division by ~f(x)~ keeps the order.",
  "It gives ~1<1/f(x)~.",["~g(x)<0~","~0<g(x)<1~","~g(x)>1~","~g(x)=1~"]);
ask("Find two fixed points","For ~f(x)=(x+1)/2~, give the shared inputs in increasing order.",
  a,start(-3,1),[-3,1],"Use both signs of the fixed height.",
  "Set ~x+1=-2~ or ~x+1=2~.",
  "The inputs are ~-3~ and 1.","ordered");
ask("Distinguish two operations","For ~f(x)=2x+1~, give ~g(3)~. This asks for a reciprocal, not an inverse function.",
  a,start(3,0),"1/7","Evaluate the original height first.",
  "The height is ~2(3)+1=7~.",
  "Its reciprocal is ~1/7~. An inverse function would undo the original input rule.");

section("Read the poles",undefined,10,[6,7,9,10],
  "Connect a local sign chart for f to the directions of the branches of g.",
  ["A crossing and a contact","With ~f(x)=(x-3)^2(x+2)~, g has poles at ~-2~ and 3. Near ~-2~ the square is positive, so g goes from ~-\\infty~ on the left to ~+\\infty~ on the right. Near 3 the linear factor is positive, so both sides rise to ~+\\infty~."]);
ask("Locate two walls","For ~f(x)=(x^2-4)/4~, list the poles of g from left to right.",
  b,start(2,0),[-2,2],"Find where the original curve crosses zero.",
  "Factor ~x^2-4=(x-2)(x+2)~.",
  "The reciprocal has non-zero numerator 4 at both roots.","ordered");
ask("Approach from inside","As ~x\\to-2^+~, where does ~4/(x^2-4)~ tend?",
  b,start(-2,0),"~-\\infty~","Test the signs between the roots.",
  "The denominator approaches zero through negative values.",
  "The quotient tends to ~-\\infty~.",["~+\\infty~","~-\\infty~","Zero","Four"]);
ask("Count distinct poles","If ~f(x)=x^2/4~, how many distinct vertical asymptotes does g have?",
  b,start(0,1),1,"Multiplicity does not give extra locations.",
  "The denominator of ~4/x^2~ has a double root at zero.",
  "There is only one line, ~x=0~.");
ask("Two sides agree","For ~f(x)=-(x+5)^2~, what happens to g on both sides of ~-5~?",
  b,start(-1,1),"Both fall without bound","Check the sign of the leading factor.",
  "A negative square approaches zero from below on either side.",
  "Both limits are ~-\\infty~.",["Both rise","Only the left rises","Only the right rises","Both fall without bound"]);
ask("Between two poles","For ~f(x)=(x^2-4)/4~, find the greatest height of g on ~-2<x<2~.",
  b,start(1,0),-1,"Write g as a negative fraction with a positive denominator.",
  "Here ~g=-4/(4-x^2)~ and ~0<4-x^2\\le4~.",
  "The least negative value occurs at zero and equals ~-1~.");

section("Preserve exclusions",undefined,11,[11,12,14,15],
  "Track an old pole and a new pole separately even after simplifying the formula.",
  ["A removable gap in the reciprocal","If ~f=(2x-8)/(x+3)~, then ~g=(x+3)/(2x-8)~ only for ~x\\ne-3,4~. Draw a pole at 4 and an open circle at ~(-3,0)~. The horizontal asymptote is ~y=1/2~. No reciprocal of a finite non-zero number can be zero."]);
ask("Why the gap survives","For ~f=(x+2)/(x-1)~, which input is excluded from g because f itself has no value there?",
  c,start(1,0),1,"Inspect the original denominator.",
  "At ~x=1~ the divisor of f vanishes.",
  "The swapped expression suggests zero, but this input remains excluded.");
ask("New pole","For the same explicit rule ~f=(x+2)/(x-1)~, give the vertical asymptote input of g.",
  c,start(-2,0),-2,"Inspect the numerator of f.",
  "The zero of f is ~x=-2~.",
  "The reciprocal denominator vanishes there while its numerator is ~-3~.");
ask("Negative limiting height","For ~f=(6-3x)/(x+4)~, find the horizontal asymptote height of g.",
  c,start(3,1),"-1/3","Compare the leading terms.",
  "The original height tends to ~-3~.",
  "Taking its reciprocal gives ~-1/3~.");
ask("A hole away from zero","Let ~f=(x^2-9)/(x-3)~. Find the limiting value of g at the missing input 3.",
  c,start(0,0),"1/6","Cancel only away from 3.",
  "For ~x\\ne3~, ~f=x+3~.",
  "Then ~1/(x+3)~ approaches ~1/6~ at the hole.");
ask("Can the reciprocal cross zero?","For ~f=(x^2+1)/(x^2-9)~, how many actual x-intercepts does g have?",
  c,start(-3,0),0,"Check both apparent zeros against the domain.",
  "The swapped expression has numerator zero at ~\\pm3~.",
  "Both are excluded by f, so neither is an intercept.");

section("Reclassify stationary points",undefined,10,[16,17,19],
  "Use the derivative and the sign of the source curve to predict the shape.",
  ["An inverted minimum","For ~f=3+(x-2)^2~, the minimum at ~(2,3)~ becomes a maximum at ~(2,1/3)~. In fact ~g'=-f'/f^2~ changes from positive to negative at 2. As the squared term grows without bound, g tends to zero from above."]);
ask("Vertex height","For ~f=(x^2+1)/2~, give the maximum of g.",
  d,start(0,0),2,"Find the least positive denominator.",
  "The smallest value of ~x^2+1~ is 1.",
  "Thus ~2/(x^2+1)~ reaches 2 when ~x=0~.");
ask("Negative branch","At the vertex of ~f=-(x^2+1)/2~, which point lies on g and how is it classified?",
  d,start(0,1),"Minimum at ~(0,-2)~","Compare the central height with nearby heights.",
  "The reciprocal at zero is ~-2~. For ~x\\ne0~, ~-2/(x^2+1)>-2~.",
  "The central point is a minimum.",["Maximum at ~(0,-2)~","Minimum at ~(0,-2)~","Minimum at ~(0,2)~","Pole at zero"]);
ask("Slope at a shared point","Suppose ~f(1)=-1~ and ~f'(1)=7~. Calculate ~g'(1)~.",
  d,start(1,0),-7,"Differentiate the power ~[f(x)]^{-1}~.",
  "The chain rule gives ~g'=-f'/f^2~.",
  "Substitution gives ~-7/(-1)^2=-7~.");
ask("Reverse a slope","At ~x=2~, ~f=-4~ and ~f'=-6~. Find the gradient of g.",
  d,start(2,1),"3/8","The squared denominator is positive.",
  "Substitute into ~-f'/f^2~.",
  "The gradient is ~6/16=3/8~.");
ask("Stationary but lost","For ~f=(x-2)^2~, count the stationary points of g.",
  d,start(0,0),0,"Does the vertex belong to g?",
  "The derivative ~-2/(x-2)^3~ is non-zero on the domain.",
  "The stationary zero of f gives a pole instead.");

section("Rebuild the tails",undefined,12,[21,22,24,26],
  "Derive oblique asymptotes and use exact levels to place the branches.",
  ["A sloping asymptote from decay","If ~f=3x/(x^2+4)~, then ~g=x/3+4/(3x)~ for ~x\\ne0~. The correction tends to zero and is positive on the right. Differentiating gives ~g'=(x^2-4)/(3x^2)~. Mark a minimum at ~(2,4/3)~ and a maximum at ~(-2,-4/3)~."]);
ask("Read a gradient","For ~f=2x/(x^2+1)~, find the slope of the oblique asymptote of g.",
  e,start(4,0),"1/2","Divide the new numerator by ~2x~.",
  "Write ~g=x/2+1/(2x)~.",
  "The vanishing correction leaves slope ~1/2~.");
ask("Signed vertical error","For ~f=4x/(x^2+1)~, evaluate ~g(-4)-(-4)/4~.",
  e,start(-4,1),"-1/16","Retain the remainder term.",
  "The difference from ~y=x/4~ is ~1/(4x)~.",
  "Substituting ~-4~ gives ~-1/16~.");
ask("Shift the asymptote","If ~f=(x+1)/(x^2+5x+9)~, give the intercept of the sloping asymptote of g.",
  e,start(3,0),4,"Divide by ~x+1~.",
  "The reciprocal is ~x+4+5/(x+1)~.",
  "The limiting line has intercept 4.");
ask("Positive turn","For ~f=2x/(x^2+1)~, give the positive turning point of g as ~x,y~.",
  e,start(1,0),[1,1],"Differentiate the divided expression.",
  "From ~g'=(x^2-1)/(2x^2)~, the positive stationary input is 1.",
  "Here ~g=1~ and the gradient changes from negative to positive.","ordered");
ask("Count shared points","How many distinct real points do ~f=2x/(x^2+1)~ and g share?",
  e,start(-1,0),2,"Solve ~f=1~ and ~f=-1~.",
  "The equations become ~(x-1)^2=0~ and ~(x+1)^2=0~.",
  "Each contributes one allowed point.");
ask("A larger numerator","How many distinct real points do ~f=4x/(x^2+1)~ and g share?",
  e,start(2,1),4,"Count roots for each fixed height.",
  "The equations ~x^2\\pm4x+1=0~ each have discriminant 12.",
  "Both have two distinct non-zero roots and the two pairs cannot overlap.");
ask("Missing central heights","For ~f=4x/(x^2+1)~, give the least positive height of g.",
  e,start(3,1),"1/2","Restrict attention to positive x.",
  "For ~x>0~, ~x+1/x\\ge2~ since ~(x-1)^2\\ge0~.",
  "Divide by four. Equality occurs at ~x=1~.");

section("Exit check",undefined,7,[28,29,30],
  "Combine a domain check, an asymptote and a point that stays fixed.",
  ["Check a claim before drawing","For ~f=(x+4)/(2x-1)~, the reciprocal is ~(2x-1)/(x+4)~ away from ~1/2~ and ~-4~. Its hole lies at ~(1/2,0)~ and its vertical asymptote at ~x=-4~. The shared point at height 1 has ~x+4=2x-1~, so its input is 5."]);
ask("Exit · restore the domain","For ~f=(x-5)/(x-2)~, give the hole input then the pole input of g.",
  c,start(2,0),[2,5],"Record where f is unavailable before locating its zero.",
  "At 2 the original pole forces a hole.",
  "At 5 the source zero gives a pole.","ordered");
ask("Exit · horizontal line","For ~f=(5x+2)/(3-2x)~, give the limiting height of g as ~x\\to-\\infty~.",
  c,start(-1,1),"-2/5","Swap the polynomials before comparing leading terms.",
  "The new ratio is ~(3-2x)/(5x+2)~.",
  "Dividing top and bottom by x gives limit ~-2/5~.");
ask("Exit · a negative fixed height","For ~f=(x+7)/(2x-1)~, find the shared input at height ~-1~.",
  a,start(1,1),-2,"Set the original expression equal to negative one.",
  "Solve ~x+7=1-2x~, so ~3x=-6~.",
  "At ~x=-2~ the denominator is non-zero and the reciprocal is also ~-1~.");

export const fp1RationalReciprocalDeck=assemble(advancedLessons.find(l=>l.id==="fp1RationalReciprocal")!,groups,cards,{model:a,seed:start(-2,0)},{
  hook:"A pole of one graph seems to give a zero of the other. Should that point be filled in?",
  objective:"Build the graph of ~g(x)=1/f(x)~ from a sketch of f, keeping the original exclusions.",
  success:"I can justify shared points, pole directions, missing inputs, turns and changing asymptotes.",
  codes:"9231 Further Pure Mathematics 1 · 1.2 Rational functions and graphs · Reciprocal graphs",
  homework:"Sketch the reciprocal of ~f=(x-1)/(x^2+3)~. Derive its oblique asymptote and the two stationary points. Determine whether the two graphs have any points in common.",
  examples,notes:[
    ["Coordinates","Replace a non-zero height h by ~1/h~ at the same input."],
    ["Fixed heights","Only ~1~ and ~-1~ remain unchanged."],
    ["Domain","Exclude every unavailable input of f as well as each zero."],
    ["Slope","Wherever f is differentiable and non-zero, ~g'=-f'/f^2~."],
    ["Ends","If f tends to zero, divide the reciprocal expression to investigate its tails."]
  ]
});
