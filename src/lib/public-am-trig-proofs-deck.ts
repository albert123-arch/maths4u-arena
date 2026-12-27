import {additionalLessons} from "./public-additional-lessons";
import type {AmTrigProofsModel} from "./public-am-trig-proofs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmTrigProofsModel>();
const test="amClaimCheck",chain="amProofChain",join="amJoinFractions",cancel="amConjugatePath",audit="amProofReview";
const start=(i:number,x=30,n=1)=>[i,x,n,0];
const review=(i:number,x=30)=>[i,x,3,(i+1)%4,0];

section("A test or a proof?",undefined,8,[1,3,4],
  "An identity holds for every input in its stated domain. One counterexample can disprove a claim. To prove it, start on the left, justify each change and finish at the right side. Write your argument before using Check, which checks the requested step or value. In the labs, ~s=\\sin x~ and ~c=\\cos x~.",
  ["A test that misses an error","A learner claims ~\\cos x=\\cos^2x~ for every x. At 0° both values are 1. At 60° the left side is ~1/2~ and the right side is ~1/4~. One failure is enough to disprove the claim."]);
ask("Same reading at 45°","A learner tests ~\\sin^2x=\\cos^2x~ at 45°. Which conclusion is justified?",test,start(1,45),"The equality holds at 45°.",
  "Distinguish one angle from all real angles.","At 45° both squares equal ~1/2~. This establishes one instance.",
  "The test alone tells us nothing about every other angle. At 0° the squares differ.",
  ["The equality is an identity.","The equality holds at 45°.","All angles in the first quadrant work."]);
ask("Find a counterexample","To challenge ~\\sin^2x=\\cos^2x~, put ~x=90^\\circ~. Give the left value and then the right value.",test,start(1,90),[1,0],
  "Read the top of the unit circle.","Sine is 1 and cosine is zero there.",
  "The two squares are 1 and 0. These different values disprove a claim about all angles.","ordered");
ask("Name the legal inputs","On what domain can you prove ~\\sec^2x-\\tan^2x=1~ as written?",test,start(2,90),"~\\cos x\\ne0~",
  "Write both functions with a denominator.","Secant is ~1/\\cos x~ and tangent is ~\\sin x/\\cos x~.",
  "Where cosine is non-zero the difference is ~(1-\\sin^2x)/\\cos^2x=1~. If cosine is zero, both original terms fail.",
  ["All real angles","~\\sin x\\ne0~","~\\cos x\\ne0~","Only acute angles"]);
ask("A product with two restrictions","For ~\\tan x\\cot x=1~, select every input excluded by the original product.",test,start(3,180),"0°|90°|180°|270°",
  "Check the denominators in both ratios.","Tangent requires non-zero cosine. Cotangent requires non-zero sine. On this common domain the reciprocal factors multiply to 1.",
  "The listed multiples of 90° each make one denominator zero. Both 45° and 300° are allowed.",
  ["0°","45°","90°","180°","270°","300°"]);
ask("Prove a constant","Start from ~7\\sin^2x+7\\cos^2x-4~. Prove that it is constant and enter the constant.",test,start(0,75),3,
  "Factor the common coefficient before using an identity.","Rewrite the expression as ~7(\\sin^2x+\\cos^2x)-4~.",
  "The bracket is 1 for all real x. The expression is therefore ~7-4=3~.");

section("Build a chain from the left",undefined,10,[6,7,9,10],
  "Look at the target to plan the last step. Work with the expression on the left only. Write each new expression with a reason alongside it. Keep the original restrictions even if a denominator disappears.",
  ["A useful target","Prove ~\\cos x\\tan x=\\sin x~ where ~\\cos x\\ne0~. Start with ~\\cos x\\tan x~. Replace tangent to obtain ~\\cos x\\cdot\\frac{\\sin x}{\\cos x}~. The common factor is non-zero, so cancelling leaves ~\\sin x~."]);
ask("The missing numerator","For ~\\sin x\\ne0~, start with ~\\sin x+\\cos x\\cot x~. Which numerator appears over ~\\sin x~ immediately after using one denominator, before simplifying?",chain,start(0,60,2),"~\\sin^2x+\\cos^2x~",
  "The first term must also be written over sine.","The second term is ~\\cos^2x/\\sin x~. Rewrite the first as ~\\sin^2x/\\sin x~.",
  "The combined numerator is ~\\sin^2x+\\cos^2x~. This is 1, so the result is ~\\operatorname{cosec}x~.",
  ["~\\sin x+\\cos^2x~","~\\sin^2x+\\cos^2x~","~2\\sin x\\cos x~"]);
ask("Scale the whole proof","For ~\\cos x\\ne0~, prove ~5\\cos x+5\\sin x\\tan x=k\\sec x~. Find k.",chain,start(1,45),5,
  "Factor 5 out of both terms.","Replace tangent to write the left side as ~5(\\cos^2x+\\sin^2x)/\\cos x~.",
  "The numerator inside the factor is 1. We obtain ~5/\\cos x=5\\sec x~, so ~k=5~.");
ask("Work backwards in your planning","You want to prove ~\\sec x-\\cos x=\\sin x\\tan x~. After writing the left side over cosine, which identity moves you towards the target?",chain,start(2,30,2),"~1-\\cos^2x=\\sin^2x~",
  "Keep the proof itself moving from left to right.","The left side becomes ~(1-\\cos^2x)/\\cos x~ for non-zero cosine.",
  "Use ~1-\\cos^2x=\\sin^2x~. Then ~\\sin^2x/\\cos x=\\sin x\\tan x~.",
  ["~1-\\cos^2x=\\sin^2x~","~1+\\cos^2x=\\sin^2x~","~1-\\cos x=\\sin x~"]);
ask("Finish with cotangent","Assume ~\\sin x\\ne0~. Prove that ~\\operatorname{cosec}x-\\sin x~ equals one of these expressions. Select it.",chain,start(3,75),"~\\cos x\\cot x~",
  "First obtain a difference over sine.","Starting on the left gives ~(1-\\sin^2x)/\\sin x=\\cos^2x/\\sin x~.",
  "Split off one cosine. The remaining ratio is cotangent, giving ~\\cos x\\cot x~.",
  ["~\\sin x\\cot x~","~\\cos x\\tan x~","~\\cos x\\cot x~"]);
ask("Recover a missing coefficient","Find a so that ~a\\cos x+3\\sin x\\tan x=3\\sec x~ holds for every x with non-zero cosine. Prove your choice.",chain,start(1,0),3,
  "One angle can identify a candidate. Now prove it works generally.","At 0° the tangent term vanishes, so a must be 3.",
  "For this value the left side is ~3(\\cos^2x+\\sin^2x)/\\cos x=3\\sec x~ on the stated domain.");

section("Combine fractions before cancelling",undefined,12,[11,13,15,16],
  "Use a common denominator when the target has one term. Multiply each numerator by its missing factor, keep brackets and simplify the combined numerator. Only then look for common factors.",
  ["One shared denominator","For ~\\cos x\\ne0~, simplify ~\\frac{2+\\sin x}{\\cos x}+\\frac{1-\\sin x}{\\cos x}~. Add the numerators to get ~3/\\cos x~. This is ~3\\sec x~."]);
ask("One shared product","When combining ~\\tan x+\\cot x~ using their sine and cosine definitions, which denominator uses both original factors once?",join,start(0,30),"~\\sin x\\cos x~",
  "The two denominators are cosine and sine.","With both non-zero, the sum becomes ~\\frac{\\sin^2x+\\cos^2x}{\\sin x\\cos x}~.",
  "The denominator is ~\\sin x\\cos x~. The numerator is 1, giving ~\\sec x\\operatorname{cosec}x~.",
  ["~\\sin x+\\cos x~","~\\sin x\\cos x~","~\\cos^2x~"]);
ask("A coefficient after combining","Prove that ~6\\tan x+6\\cot x=k\\sec x\\operatorname{cosec}x~ whenever both sides exist. Give k.",join,start(0,120),6,
  "Factor out the shared 6.","For non-zero sine and cosine the left side is ~6(\\sin^2x+\\cos^2x)/(\\sin x\\cos x)~.",
  "This is ~6/(\\sin x\\cos x)~. Using both reciprocal definitions gives ~k=6~.");
ask("Expand the squared bracket","Let ~s=\\sin x~ and ~c=\\cos x~ with ~s\\ne0~. Combine ~\\frac{1+c}{s}+\\frac{s}{1+c}~. Write the numerator over ~s(1+c)~ as ~a+bc~ and enter a and b.",join,start(1,60),[2,2],
  "The first numerator becomes a square.","The numerator is ~(1+c)^2+s^2=1+2c+c^2+s^2~.",
  "Since ~s^2+c^2=1~, it becomes ~2+2c~. Hence a and b are both 2.","ordered");
ask("Is cancellation allowed?","Let ~s=\\sin x~ and ~c=\\cos x~. If ~s\\ne0~, why may you cancel ~1+c~ in ~\\frac{2(1+c)}{s(1+c)}~?",join,start(1,180,3),"If ~c=-1~, then ~s=0~, which is excluded.",
  "Test what would have to happen for the factor to be zero.","A zero factor would require ~c=-1~. The unit circle then gives ~s^2=1-c^2=0~.",
  "This contradicts the restriction. The factor is non-zero, so the expression becomes ~2/s~.",
  ["Cosine is always positive.","If ~c=-1~, then ~s=0~, which is excluded.","Any matching terms can cancel."]);
ask("A change of sign","For ~s=\\sin x~, ~c=\\cos x~ and ~c\\ne0~, prove ~\\frac{1-s}{c}+\\frac{c}{1-s}=k\\sec x~. Find k.",join,start(2,45),2,
  "Combine over ~c(1-s)~.","The numerator is ~(1-s)^2+c^2=2-2s=2(1-s)~.",
  "Non-zero cosine rules out ~s=1~. Cancel the factor to get ~2/c=2\\sec x~, so k is 2.");
ask("Symmetric fractions","For ~\\cos x\\ne0~, prove ~\\frac{1}{1+\\sin x}+\\frac{1}{1-\\sin x}=a\\sec^b x~. Enter the positive integers a and b.",join,start(3,60),[2,2],
  "The two denominators are a sum and a difference.","The numerator becomes ~1-\\sin x+1+\\sin x=2~. The denominator is ~1-\\sin^2x=\\cos^2x~.",
  "We obtain ~2/\\cos^2x=2\\sec^2x~. Both the coefficient and the exponent are 2.","ordered");

section("Keep the original domain",undefined,11,[17,18,20],
  "A sum times the matching difference gives a difference of squares. Use this to factor a numerator or simplify a product. An excluded input stays excluded even if the final expression has a value there.",
  ["A removable gap","For ~\\sin x\\ne-1~, start with ~\\cos^2x/(1+\\sin x)~. Replace the numerator by ~1-\\sin^2x~ and factor it. Cancelling ~1+\\sin x~ leaves ~1-\\sin x~. At 270° the original fraction has no value, even though the shorter expression gives 2."]);
ask("A factor on each side of the bar","Prove a simpler form of ~\\frac{\\sin^2x}{1+\\cos x}~ when ~\\cos x\\ne-1~. Select the result.",cancel,start(0,120),"~1-\\cos x~",
  "Write sine squared as a difference of squares.","The numerator becomes ~1-\\cos^2x=(1-\\cos x)(1+\\cos x)~.",
  "The common factor is non-zero on the stated domain. Cancelling it leaves ~1-\\cos x~.",
  ["~1+\\cos x~","~1-\\cos x~","~\\sin x~"]);
ask("Where the original fraction fails","On ~0^\\circ\\le x<360^\\circ~, find the excluded angle for ~\\frac{\\cos^2x}{1-\\sin x}~. Then give the value of the simplified expression ~1+\\sin x~ there.",cancel,start(1,90),[90,2],
  "Separate the original fraction from its extension.","The denominator vanishes at ~\\sin x=1~, so exclude 90°. Elsewhere the numerator factors as ~(1-\\sin x)(1+\\sin x)~.",
  "After cancellation the shorter expression is ~1+\\sin x~. It gives 2 at 90°, while the original fraction still has no value.","ordered");
ask("A reciprocal pair","For ~\\cos x\\ne0~, find the product of ~\\sec x+\\tan x~ and ~\\sec x-\\tan x~. Prove it is constant.",cancel,start(2,30),1,
  "Multiply the sum and difference.","The product is ~\\sec^2x-\\tan^2x~.",
  "Use ~\\sec^2x=1+\\tan^2x~. Subtracting the tangent square leaves 1.");
ask("Two scaled factors","Let ~a=\\operatorname{cosec}x~ and ~b=\\cot x~. Prove that ~(3a-3b)(3a+3b)~ is constant for ~\\sin x\\ne0~. Enter the constant.",cancel,start(3,45),9,
  "Each bracket contributes a factor of 3.","The product becomes ~9(a-b)(a+b)=9(a^2-b^2)~.",
  "Here ~a^2=1+b^2~, so the difference is 1. The product is 9.");
ask("Recover the restriction","A proof ends at ~1-\\cos x~ after simplifying ~\\frac{\\sin^2x}{1+\\cos x}~. Which restriction must accompany it?",cancel,start(0,180),"~\\cos x\\ne-1~",
  "Use the expression before cancellation.","The original divisor is ~1+\\cos x~, which cannot be zero.",
  "Exclude exactly the angles with ~\\cos x=-1~. At ~\\cos x=1~ the divisor is 2 and no restriction is needed.",
  ["~\\cos x\\ne1~","~\\sin x\\ne0~","~\\cos x\\ne-1~"]);

section("Write a reason for every line",undefined,12,[22,23,25,27],
  "Check the step immediately above a proposed reason. A proof needs a legal identity, expansion or cancellation at every transition. In a two-column proof, a reader should be able to reconstruct the argument from the statements and reasons.",
  ["Explain the change","A proof of ~\\tan x\\cos x+\\sin x=2\\sin x~ starts on the left. The first term becomes ~\\frac{\\sin x}{\\cos x}\\cos x~ by the tangent definition. Since cosine is non-zero, cancellation leaves ~\\sin x+\\sin x~. Collecting gives the right side."]);
ask("Which reason belongs here?","For ~s=\\sin x~ and ~c=\\cos x\\ne0~, a proof moves from ~\\frac{1-s^2}{c}~ to ~\\frac{c^2}{c}~. Which reason justifies this line?",audit,review(0),"Use ~s^2+c^2=1~.",
  "Only the numerator changes at this step.","The unit circle gives ~s^2+c^2=1~, so ~1-s^2=c^2~.",
  "Cancellation is a later step. It is legal because c is non-zero.",
  ["Cancel the denominator.","Use ~s^2+c^2=1~.","Multiply both sides by c."]);
ask("Division by a reciprocal square","For ~\\cos x\\ne0~, prove a simpler expression for ~\\tan^2x/\\sec^2x~. Choose the result.",audit,review(1),"~\\sin^2x~",
  "Dividing by secant squared multiplies by cosine squared.","Starting from the left, write ~\\frac{\\sin^2x}{\\cos^2x}\\cdot\\cos^2x~.",
  "The non-zero cosine square cancels, leaving ~\\sin^2x~.",
  ["~\\cos^2x~","~\\sin^2x~","~1/\\sin^2x~"]);
ask("Audit the cancellation","A learner crosses out sine in ~\\frac{1+\\sin x}{\\sin x}~. Which replacement is valid for non-zero sine?",audit,review(1),"~\\operatorname{cosec}x+1~",
  "A common factor must multiply the entire numerator.","Split into ~1/\\sin x+\\sin x/\\sin x~.",
  "The result is ~\\operatorname{cosec}x+1~. Only the second fraction has matching factors.",
  ["~1~","~2~","~\\operatorname{cosec}x+1~"]);
ask("Two products, one fraction","Suppose sine and cosine are both non-zero. Prove ~\\sin x\\sec x+\\cos x\\operatorname{cosec}x=\\frac{k}{\\sin x\\cos x}~. Find k.",audit,review(2),1,
  "Which denominator is common to the two reciprocal terms?","The left side becomes ~\\sin x/\\cos x+\\cos x/\\sin x~.",
  "Combining gives numerator ~\\sin^2x+\\cos^2x=1~ over ~\\sin x\\cos x~. Hence ~k=1~.");
ask("Explain the minus sign","Let ~s=\\sin x~, ~c=\\cos x~ and ~s\\ne0~. In the difference ~\\frac{1+c}{s}-\\frac{s}{1+c}~, the new numerator is ~(1+c)^2-s^2~. Express it using c only, then evaluate it at ~c=-1/2~.",audit,review(3),"-1/2",
  "Subtract the entire expression ~1-c^2~.","Expand to get ~1+2c+c^2-(1-c^2)~.",
  "Collecting gives ~2c+2c^2~. At ~c=-1/2~ this gives ~-1+1/2=-1/2~.");
ask("Complete a difference proof","With ~s=\\sin x\\ne0~ and ~c=\\cos x~, prove ~\\frac{1+c}{s}-\\frac{s}{1+c}=k\\cot x~ and enter k.",audit,review(3,120),2,
  "The target suggests leaving one cosine over sine.","Combine the left side over ~s(1+c)~. Its numerator is ~(1+c)^2-s^2=2c(1+c)~.",
  "Since ~s\\ne0~, also ~1+c\\ne0~. Cancelling gives ~2c/s=2\\cot x~, so ~k=2~.");

section("Exit check",undefined,7,[28,29,30],
  "Write a proof from left to right on paper or in your notes. Check the missing step or coefficient only after you have explained the domain and each line.",
  ["Check a proof by division","To prove ~\\sin^2x\\operatorname{cosec}x=\\sin x~, require non-zero sine. The left side becomes ~\\sin^2x/\\sin x~ by the reciprocal definition. Cancelling gives the desired sine on the original domain."]);
ask("Exit · an excluded input","On ~0^\\circ\\le x<360^\\circ~, which angles does the original expression ~\\tan^2x/\\sec^2x~ exclude even after it simplifies to ~\\sin^2x~? Give degrees.",audit,review(1,90),[90,270],
  "Check both functions in the original expression.","Both require non-zero cosine. When defined, secant is never zero, so the division imposes no further restriction.",
  "The missing angles are 90° and 270°. The simplified expression alone would accept them.");
ask("Exit · prove a scaled product","Assume ~\\cos x\\ne0~. Prove that ~(4\\sec x+4\\tan x)(4\\sec x-4\\tan x)~ is constant. Enter its value.",cancel,start(2,60),16,
  "Take a 4 from each bracket.","The left side becomes ~16(\\sec^2x-\\tan^2x)~ by a difference of squares.",
  "Replace secant squared by ~1+\\tan^2x~. This leaves 16.");
ask("Exit · one fraction at the end","For ~\\cos x\\ne0~, use a common denominator to prove ~\\frac{3}{1+\\sin x}+\\frac{3}{1-\\sin x}-6=k\\tan^2x~. Give k.",join,start(3,45),6,
  "Write each new numerator in brackets and keep the factor 3.","For the first two terms the combined numerator is ~3(1-\\sin x)+3(1+\\sin x)=6~. The product of the denominators is ~1-\\sin^2x=\\cos^2x~.",
  "The left side is now ~6\\sec^2x-6=6\\tan^2x~. Both original denominators are non-zero on this domain, and ~k=6~.");

export const amTrigProofsDeck=assemble(additionalLessons[69],groups,cards,{model:test,seed:start(1,45)},{
  hook:"A calculator shows equal readings at 45°. Would you trust the equality at every angle? Try moving the point before you decide.",
  objective:"Prove relationships involving all six trigonometric functions by transforming the left side and justifying every step.",
  success:"I can distinguish evidence from proof, choose a common denominator, state restrictions and give a reason for every line.",
  codes:"0606 · 10.6 · Proving trigonometric identities",
  homework:"Give a counterexample to ~\\sin x=\\sin^2x~. Prove ~\\cos x\\cot x+\\sin x=\\operatorname{cosec}x~ and ~\\frac{1}{1-\\cos x}+\\frac{1}{1+\\cos x}=2\\operatorname{cosec}^2x~ in statement and reason columns. State the domain of each proof.",
  examples,notes:[
    ["Evidence","A single failure disproves a universal claim. Matching at a few angles is insufficient."],
    ["Direction","Start from the left side. Aim for the form on the right."],
    ["Fractions","Use a common denominator and keep the brackets until you expand."],
    ["Cancellation","Cancel common non-zero factors. Preserve all original restrictions."],
    ["Reasons","Name the identity or algebraic step that takes each line to the next."]
  ]
});
