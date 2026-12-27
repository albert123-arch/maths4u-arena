import {additionalLessons} from "./public-additional-lessons";
import type {AmInverseRulesModel} from "./public-am-inverse-rules-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmInverseRulesModel>();
const undo="amUndoLine",solve="amSolveForInput",swap="amSwapGaps",ratio="amFractionInverse",test="amTestReverse";
const start=(...v:number[])=>[...v,0];

section("Undo the last operation first",undefined,9,[1,3,5],
  "If ~f(t)=y~, then ~f^{-1}(y)=t~. An inverse recovers the input. Follow the operations in reverse order and undo each one. Work with real inputs throughout and exclude any value making a denominator zero.",
  ["Reverse a calibration","A sensor reports ~s=5t-8~. Recover t by adding 8 to the reading and dividing by 5. A reading of 12 came from ~t=(12+8)/5=4~. Check that ~5(4)-8=12~."]);
ask("Recover the input","For ~f(x)=3x-2~, find ~f^{-1}(4)~.",undo,start(1,-2,4,1),2,
  "What was subtracted after multiplying by 3?","Set ~3t-2=4~. Add 2 to both sides to get ~3t=6~.",
  "Divide by 3 to obtain 2. Substitution gives ~3(2)-2=4~.");
ask("An exact fraction","For ~f(x)=4x+3~, find the exact value of ~f^{-1}(-2)~.",undo,start(2,3,-2,1),"-5/4",
  "Keep the minus sign in the given output.","Solve ~4t+3=-2~. Subtract 3 to leave ~4t=-5~.",
  "Divide by 4 to get ~-5/4~. The output is negative even before subtracting the constant.");
ask("Choose the correct order","For ~f(x)=2x+3~, which procedure gives ~f^{-1}(x)~?",undo,start(0,3,1,0),"Subtract 3, then divide by 2.",
  "The final addition must be undone first.","From ~y=2x+3~ obtain ~y-3=2x~.",
  "The inverse is ~(x-3)/2~. Dividing first would also change the effect of the shift.",
  ["Divide by 2, then subtract 3.","Subtract 3, then divide by 2.","Add 3, then divide by 2."]);
ask("A decreasing machine","Let ~f(x)=1-3x~. Give ~f(2)~ and ~f^{-1}(-2)~ in that order.",undo,start(4,1,-2,1),[-5,1],
  "The multiplier is −3.","Direct substitution gives ~1-3(2)=-5~. To reverse, solve ~1-3t=-2~.",
  "The equation becomes ~-3t=-3~, giving ~t=1~.","ordered");
ask("Inverse or reciprocal?","For ~f(x)=2x-1~, give ~f^{-1}(2)~ and then ~1/f(2)~.",undo,start(0,-1,2,1),["3/2","1/3"],
  "One instruction reverses a rule and the other takes the reciprocal of a number.","Solving ~2t-1=2~ gives ~t=3/2~.",
  "The direct output is ~f(2)=3~, so its reciprocal is ~1/3~.","ordered");

section("Rearrange the whole equation",undefined,11,[6,7,9,11],
  "Write the rule as an equation for y. Clear a constant denominator, collect the term in x, then divide by its coefficient. Read the new input as y before renaming it x in the inverse formula.",
  ["Clear the denominator","For ~y=(5x+1)/6~, multiply by 6 to give ~6y=5x+1~. Subtract 1 and divide by 5. Now ~x=(6y-1)/5~, so ~f^{-1}(x)=(6x-1)/5~."]);
ask("A numerator with a shift","Given ~f(x)=(3x+2)/4~, choose ~f^{-1}(x)~.",solve,start(1,2,4,2),"~(4x-2)/3~",
  "Which factor clears the fraction?","Write ~4y=3x+2~ and move 2 to the other side.",
  "Divide ~4y-2~ by 3, then rename the input. The inverse is ~(4x-2)/3~.",
  ["~(3x-2)/4~","~(4x-2)/3~","~4(x-2)/3~"]);
ask("Keep the coefficient negative","For ~g(x)=(4-2x)/3~, find ~g^{-1}(3)~.",solve,start(3,4,3,3),"-5/2",
  "Set the whole fraction equal to 3.","Multiplying by 3 gives ~4-2t=9~, so ~-2t=5~.",
  "Divide by −2 to obtain ~-5/2~. Check that ~(4+5)/3=3~.");
ask("Identify both coefficients","Let ~f(x)=(2x-3)/4~. Write ~f^{-1}(x)=ax+b~ and enter a and b.",solve,start(0,-3,4,0),[2,"3/2"],
  "Divide both terms in the new numerator by 2.","From ~4y=2x-3~, obtain ~2x=4y+3~.",
  "Thus ~f^{-1}(x)=2x+3/2~. The constant is positive.","ordered");
ask("An inverse with a known output","Let ~f(x)=(4x-1)/3~. Solve ~f^{-1}(p)=-2~ for p.",solve,start(2,-1,3,-3),-3,
  "Apply f to both sides.","The input giving p under the original rule is −2. Hence ~p=f(-2)~.",
  "Substitute to get ~p=(-8-1)/3=-3~.");
ask("Recover a missing translation","The function ~g(x)=(3x+c)/2~ satisfies ~g^{-1}(1)=2~. Find c.",solve,start(1,0,2,1),-4,
  "Rewrite the inverse statement in the forward direction.","We have ~g(2)=1~, so ~(6+c)/2=1~.",
  "Multiply by 2 to get ~6+c=2~. Subtract 6 to find ~c=-4~.");
ask("Equivalent inverse forms","For ~f(x)=(1-3x)/2~, select all expressions equal to ~f^{-1}(x)~.",solve,start(4,1,2,2),"~(1-2x)/3~|~(2x-1)/(-3)~",
  "An overall sign can move between numerator and denominator.","Rearrange ~2y=1-3x~ to obtain ~3x=1-2y~.",
  "The inverse is ~(1-2x)/3~. Multiplying both parts of this fraction by −1 gives ~(2x-1)/(-3)~.",
  ["~(1-2x)/3~","~(2x-1)/3~","~(2x-1)/(-3)~","~1-2x/3~"]);

section("Swap the two excluded values",undefined,11,[12,13,15,16],
  "For ~y=k+a/(x-h)~ with ~a\\ne0~, the input h is excluded and the output k cannot occur. Multiplying gives ~(x-h)(y-k)=a~. Isolate x to find ~f^{-1}(y)=h+a/(y-k)~. The two exclusions exchange roles.",
  ["A missing height becomes a missing input","For ~f(x)=5/(x-4)+3~, rearrange to ~(x-4)(y-3)=5~. The inverse is ~5/(x-3)+4~ with ~x\\ne3~. It cannot return 4."]);
ask("An inverse with the same rule","For ~f(x)=6/x~, find ~f^{-1}(-3)~.",swap,start(2,0,0,-3,1),-2,
  "The product of the input and output must equal 6.","From ~y=6/x~ we obtain ~xy=6~, so the inverse also divides 6 by its input.",
  "At −3 this gives ~6/(-3)=-2~. Both inputs are allowed.");
ask("Two exclusions in order","For ~f(x)=2/(x-1)-2~, give the excluded input for f and then the excluded input for its inverse.",swap,start(0,1,-2,1,0),[1,-2],
  "One exclusion comes from the denominator and one from the range.","The denominator vanishes at 1. The fraction is never zero.",
  "Thus f never returns −2. The inverse cannot accept −2.","ordered");
ask("Read a negative numerator","For ~f(x)=-3/(x+2)+1~, find ~f^{-1}(3)~.",swap,start(4,-2,1,3,1),"-7/2",
  "Subtract the vertical shift from the given output.","Set ~2=-3/(t+2)~. The product gives ~t+2=-3/2~.",
  "Subtract 2. The recovered input is ~-7/2~, which is permitted.");
ask("Which rule reverses it?","Which expression gives the inverse of ~f(x)=6/(x+1)+2~ for ~x\\ne2~?",swap,start(2,-1,2,4,0),"~6/(x-2)-1~",
  "Make the product of the two shifted quantities equal to 6.","We have ~(x+1)(y-2)=6~, so ~x+1=6/(y-2)~.",
  "The inverse is ~6/(x-2)-1~. The numerator is unchanged.",
  ["~6/(x+2)+1~","~6/(x-2)-1~","~-6/(x-2)+1~"]);
ask("Check the missing height","For ~f(x)=-2/(x-2)+1~, select all true statements.",swap,start(3,2,1,1,1),"~f^{-1}(1)~ is undefined.|~f^{-1}(0)=4~|The inverse never returns 2.",
  "Write the inverse and track the excluded values.","The inverse is ~-2/(x-1)+2~. It excludes 1 and cannot return 2.",
  "At zero the inverse gives ~-2/(-1)+2=4~. Input 2 is allowed for the inverse.",
  ["~f^{-1}(1)~ is undefined.","~f^{-1}(0)=4~","The inverse never returns 2.","~f^{-1}(2)~ is undefined."]);

section("Collect x from both sides",undefined,12,[17,18,20,22],
  "When x appears above and below a fraction bar, multiply by the denominator first. Bring all terms containing x together. Factor x out, then divide. Check separately whether the original and new denominators can vanish.",
  ["Collect before dividing","For ~y=(3x+5)/(x-2)~, write ~xy-2y=3x+5~. Collect to obtain ~x(y-3)=2y+5~. Thus ~f^{-1}(x)=(2x+5)/(x-3)~. The original excludes 2. The inverse excludes 3."]);
ask("Complete the factorisation","For ~y=(2x+1)/(x-1)~, rearrange to ~x(y-a)=y+b~. Enter a then b.",ratio,start(1,1,2,3,0),[2,1],
  "Expand ~y(x-1)~ first.","From ~xy-y=2x+1~, move the term ~2x~ to the left and the term ~-y~ to the right.",
  "This gives ~x(y-2)=y+1~, so a is 2 and b is 1.","ordered");
ask("Read the inverse fraction","Let ~f(x)=(4-x)/(x+2)~. Which rule gives ~f^{-1}(x)~ on its domain?",ratio,start(2,-2,-1,2,0),"~(4-2x)/(x+1)~",
  "Collect the input terms from both sides after clearing the denominator.","Rearrange ~xy+2y=4-x~ to ~x(y+1)=4-2y~.",
  "Divide by ~y+1~. The inverse is ~(4-2x)/(x+1)~ for ~x\\ne-1~.",
  ["~(4+2x)/(x-1)~","~(4-2x)/(x+1)~","~(x+2)/(4-x)~"]);
ask("Recover the input for zero","For ~f(x)=(2x+1)/(x-1)~, find ~f^{-1}(0)~.",ratio,start(1,1,2,0,1),"-1/2",
  "When does the original fraction have value zero?","The numerator must vanish, so ~2t+1=0~ gives ~t=-1/2~.",
  "At this input the denominator is ~-3/2~, which is non-zero. The answer is valid.");
ask("A sign in each coefficient","For ~f(x)=(-2x-1)/(x-1)~, write ~f^{-1}(x)=(x+a)/(x+b)~. Give a and b.",ratio,start(4,1,-2,-1,1),[-1,2],
  "Move the negative term containing x to the left.","Start from ~xy-y=-2x-1~. This becomes ~x(y+2)=y-1~.",
  "The inverse is ~(x-1)/(x+2)~. Thus ~a=-1~ and ~b=2~.","ordered");
ask("What if the gaps coincide?","Let ~g(x)=(x+2)/(x-1)~. Which statement is correct?",ratio,start(1,1,1,2,0),"The inverse rule is g itself on the same domain.",
  "Rearrange the equation and compare both rules.","We have ~xy-y=x+2~, so ~x(y-1)=y+2~.",
  "Solving for x gives the same fraction with y as input. Both rules exclude 1.",
  ["The function has no inverse.","The inverse is the reciprocal of the given fraction.","The inverse rule is g itself on the same domain."]);
ask("Recover a non-integer input","Let ~g(x)=(x-4)/(x-2)~. Find ~g^{-1}(-2)~.",ratio,start(3,2,1,-2,1),"8/3",
  "Substitute the desired output before solving.","We need ~-2(t-2)=t-4~, so ~-2t+4=t-4~.",
  "This gives ~3t=8~. The value ~8/3~ differs from the excluded input 2.");

section("Test both orders",undefined,10,[23,25,27],
  "If g is the inverse of f, then ~g(f(x))=x~ throughout the domain of f and ~f(g(y))=y~ throughout its range. A single failed input disproves a proposed inverse. Use algebra to prove both identities.",
  ["A successful return","For ~f(x)=5x+7~ and ~g(x)=(x-7)/5~, substitution gives ~g(f(x))=(5x+7-7)/5=x~ and ~f(g(x))=5(x-7)/5+7=x~. Both identities hold for every real input."]);
ask("A misleading test input","Let ~f(x)=3x+1~ and ~g(x)=(1-x)/3~. For which single input t does ~g(f(t))=t~ hold?",test,start(1,1,0,0,1),0,
  "Simplify the composition before solving.","Substitution gives ~g(f(t))=(1-3t-1)/3=-t~.",
  "Only ~-t=t~ at ~t=0~. That single success does not establish an inverse.");
ask("A quick disproof","For ~f(x)=2x-3~ and the proposed inverse ~g(x)=2(x+3)~, calculate ~g(f(2))~.",test,start(0,-3,2,0,2),8,
  "The proposed inverse multiplies where it might need to divide.","First ~f(2)=1~. Then ~g(1)=2(1+3)=8~.",
  "The returned value 8 differs from the starting input 2. The proposal fails.");
ask("Two orders can disagree","For ~f(x)=2x+3~ and ~g(x)=(3-x)/2~, enter ~g(f(1))~ then ~f(g(1))~.",test,start(0,3,1,0,1),[-1,5],
  "Start a fresh chain for each order.","We have ~f(1)=5~, giving ~g(5)=-1~.",
  "In the other order, ~g(1)=1~ and ~f(1)=5~. Neither result is the original input.","ordered");
ask("An inverse with a negative multiplier","Let ~f(x)=-3x+2~. Choose the candidate g for which both compositions are the identity.",test,start(4,2,-2,1,0),"~g(x)=(2-x)/3~",
  "The inverse must undo addition of 2 before dividing by −3.","With ~g(x)=(2-x)/3~, the composition ~g(f(x))=(2+3x-2)/3=x~.",
  "Also ~f(g(x))=-(2-x)+2=x~. Both rules accept every real input.",
  ["~g(x)=(x-2)/3~","~g(x)=(2-x)/3~","~g(x)=3(2-x)~"]);
ask("What proves the claim?","For ~f(x)=4x-1~ and ~g(x)=(x+1)/4~, which explanation establishes that they are inverses?",test,start(2,-1,3,1,0),"Both substitutions simplify to x for every real x.",
  "The claim is about the whole domain.","Compute ~g(f(x))=(4x-1+1)/4=x~ and ~f(g(x))=4(x+1)/4-1=x~.",
  "These equalities cover every permitted input. A matching test value or two increasing graphs would be insufficient.",
  ["Both functions are increasing.","They work at zero.","Both substitutions simplify to x for every real x."]);

section("Exit check",undefined,7,[28,29,30],
  "Recover an exact input, exchange the two exclusions, then rearrange a fraction and check the result at a permitted point.",
  ["An inverse at one height","For ~f(x)=7/(x+2)-3~, solving ~f(t)=-1~ gives ~2(t+2)=7~, so ~t=3/2~. This is allowed because only −2 is excluded from the original domain."]);
ask("Exit · recover a fraction","Let ~f(x)=(2x+1)/3~. Find ~f^{-1}(-2)~.",solve,start(0,1,3,-2),"-7/2",
  "Clear the denominator first.","Solve ~2t+1=-6~ to get ~2t=-7~.",
  "Divide by 2 to obtain ~-7/2~.");
ask("Exit · exchange two gaps","Let ~g(x)=-6/(x+2)+1~. Enter the value excluded from the domain of the inverse, then the value excluded from its range.",swap,start(5,-2,1,0,1),[1,-2],
  "The original domain and range exchange roles.","The original function excludes input −2 and can never give 1.",
  "The inverse therefore excludes input 1 and has no output −2.","ordered");
ask("Exit · collect and verify","For ~f(x)=(2x+4)/(x+1)~, enter the value excluded from the inverse domain and then ~f^{-1}(3)~.",ratio,start(0,-1,2,3,1),[2,1],
  "Multiply to obtain ~xy+y=2x+4~.","Collect terms to get ~x(y-2)=4-y~. The inverse is ~(4-x)/(x-2)~, excluding 2.",
  "At 3 this gives 1. Checking the original gives ~f(1)=6/2=3~.","ordered");

export const amInverseRulesDeck=assemble(additionalLessons[76],groups,cards,{model:undo,seed:start(0,1,1,0)},{
  hook:"A machine doubles a number and then adds 1. If you halve its output first, what happens to the extra 1?",
  objective:"Find and check inverse rules for linear and reciprocal functions, including fractions with the input in both parts.",
  success:"I can rearrange the complete equation, give exact inverse values and check the domain and both compositions.",
  codes:"0606 · 1.6a · Linear and reciprocal inverses",
  homework:"Find the inverse of ~f(x)=(7-4x)/5~ and evaluate it at 2. Invert ~g(x)=8/(x-3)+4~ and state its exclusions. Rearrange ~h(x)=(3x+1)/(x+2)~ and verify both compositions wherever they are defined.",
  examples,notes:[
    ["Operations","Undo the last operation first."],
    ["Notation","An inverse recovers the input. A reciprocal divides 1 by a non-zero output."],
    ["Fraction","Clear denominators, collect the input terms and factor out the input."],
    ["Restrictions","The inverse domain is the original range. The inverse range is the original domain."],
    ["Check","Verify both compositions on the appropriate domains."]
  ]
});
