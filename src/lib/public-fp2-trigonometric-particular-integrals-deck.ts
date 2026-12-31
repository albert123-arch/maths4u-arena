import {advancedLessons} from "./public-advanced-lessons";
import type {FP2TrigonometricPIModel} from "./public-fp2-trigonometric-particular-integrals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2TrigonometricPIModel>();
const a="fp2TrigonometricPIPhase",b="fp2TrigonometricPISign",c="fp2TrigonometricPIFrequency",d="fp2TrigonometricPISum",e="fp2TrigonometricPIProduct";
const start=(...v:number[])=>[...v,0];

section("Why does a cosine need a sine?",undefined,10,[1,2,4],
  "Work in radians. Differentiating ~\\cos kx~ produces ~-k\\sin kx~. Differentiating ~\\sin kx~ gives ~k\\cos kx~. A first derivative can mix the two waves. For a forcing at frequency k, start with a particular integral (PI) ~A\\cos kx+B\\sin kx~ if this pair does not already belong to the complementary function (CF).",
  ["Cancel the unwanted sine","Solve ~y'+2y=5\\cos x~. Substitution gives ~(2A+B)\\cos x+(2B-A)\\sin x~. Thus ~2A+B=5~ and ~2B-A=0~. With ~A=2B~ we get ~B=1,A=2~. The homogeneous rate is ~-2~, so ~y=Ce^{-2x}+2\\cos x+\\sin x~. At zero the PI has height 2 and slope 1, giving ~1+2(2)=5~."]);
ask("Choose a closed pair","For ~y'+3y=7\\sin 2x~, which trial allows both components created by differentiation?",
  a,start(0,0),"~A\\cos 2x+B\\sin 2x~","Keep the frequency unchanged.",
  "The derivative of a multiple of ~\\sin 2x~ contains ~\\cos 2x~.",
  "Include both terms at frequency 2 to allow the cosine coefficient on the left to become zero.",["~A\\sin 2x~","~A\\cos 2x+B\\sin 2x~","~A\\cos x+B\\sin x~"]);
ask("Keep the chain factor","For ~u=4\\cos 3x-2\\sin 3x~, give the coefficients of ~\\cos 3x,\\sin 3x~ in ~u'~, in that order.",
  a,start(2,1),[-6,-12],"Differentiate the two terms separately.",
  "The first term gives ~-12\\sin 3x~ and the second gives ~-6\\cos 3x~.",
  "In cosine then sine order the pair is ~-6,-12~.","ordered");
ask("Check at the origin","For ~y=A\\cos x+B\\sin x~, evaluate ~y'(0)+2y(0)~ when ~A=-1,B=2~.",
  a,start(0,1),0,"Evaluate both functions at zero.",
  "We have ~y(0)=A=-1~ and ~y'(0)=B=2~.",
  "Their combination is ~2+2(-1)=0~, consistent with a pure sine input at zero.");
ask("Solve a first-order pair","Find ~A,B~ if ~A\\cos x+B\\sin x~ is a PI for ~y'+3y=10\\cos x~.",
  a,start(4,0),[3,1],"Match the missing sine to zero.",
  "The equations are ~3A+B=10~ and ~3B-A=0~.",
  "Substitute ~A=3B~. Then ~10B=10~, giving ~B=1,A=3~.","ordered");
ask("Double the frequency","A PI for ~y'+y=5\\sin 2x~ is ~A\\cos 2x+B\\sin 2x~. Give ~A,B~.",
  a,start(6,1),[-2,1],"A missing cosine still gives an equation.",
  "Matching gives ~A+2B=0~ and ~B-2A=5~.",
  "Put ~A=-2B~ into the second equation to obtain ~5B=5~. Hence ~A=-2,B=1~.","ordered");

section("Match a second-order equation",undefined,10,[6,7,9,10],
  "For ~u=A\\cos kx+B\\sin kx~, the second derivative is ~-k^2u~. In ~u''+pu'+qu~ the cosine coefficient is ~(q-k^2)A+pkB~ and the sine coefficient is ~(q-k^2)B-pkA~. Derive these from the derivatives to keep the signs clear.",
  ["Force a damped equation","Solve ~y''+2y'+5y=10\\sin x~. For a trial at frequency 1 the coefficients give ~4A+2B=0~ and ~4B-2A=10~. Thus ~B=-2A~, so ~-10A=10~ and ~A=-1,B=2~. The auxiliary roots are ~-1\\pm2i~. Hence ~y=e^{-x}(C\\cos 2x+D\\sin 2x)-\\cos x+2\\sin x~."]);
ask("Square the frequency","For ~u=3\\cos 4x+2\\sin 4x~, what number m satisfies ~u''=mu~?",
  b,start(0,0),-16,"Differentiate twice.",
  "The first derivative is ~-12\\sin 4x+8\\cos 4x~.",
  "The next is ~-48\\cos 4x-32\\sin 4x=-16u~, so ~m=-16~.");
ask("Reverse one sign","For ~y''-2y'+5y=10\\sin x~, find ~A,B~ in ~y_p=A\\cos x+B\\sin x~.",
  b,start(2,1),[1,2],"Include the minus sign on the first derivative.",
  "Matching gives ~4A-2B=0~ and ~4B+2A=10~.",
  "With ~B=2A~ the second equation becomes ~10A=10~, so ~A=1,B=2~.","ordered");
ask("Read the input from the output","Let ~u=2\\cos 2x+\\sin 2x~. Find ~P,Q~ such that ~u''+2u'+7u=P\\cos 2x+Q\\sin 2x~.",
  b,start(3,0),[10,-5],"Combine the second derivative with seven copies of u.",
  "Since ~u''=-4u~, the expression reduces to ~3u+2u'~.",
  "The coefficients are ~6+4=10~ and ~3-8=-5~.","ordered");
ask("Solve with two input terms","For ~y''+y'+3y=7\\cos x-\\sin x~, find ~A,B~ in a PI ~A\\cos x+B\\sin x~.",
  b,start(5,0),[3,1],"Write down two simultaneous equations.",
  "Matching gives ~2A+B=7~ and ~2B-A=-1~.",
  "Substitute ~B=7-2A~. Then ~14-5A=-1~, giving ~A=3,B=1~.","ordered");
ask("A coefficient can vanish","For ~y''+3y'+4y=12\\cos 2x~, find ~A,B~ if ~y_p=A\\cos 2x+B\\sin 2x~.",
  b,start(7,1),[0,2],"Check which terms cancel automatically.",
  "Here ~y_p''+4y_p=0~. Only ~3y_p'=6B\\cos 2x-6A\\sin 2x~ remains.",
  "Comparing both coefficients gives ~B=2~ and ~A=0~.","ordered");

section("Predict a change of sign",undefined,11,[11,12,14,15],
  "With no first derivative, ~y''+qy~ multiplies each sine or cosine at frequency k by ~q-k^2~. A negative multiplier reverses the sign. A zero multiplier signals overlap with the CF. Check the multiplier before dividing.",
  ["Two inputs, one operator","Consider ~y''+5y=4\\cos kx~. A trial ~A\\cos kx~ gives ~(5-k^2)A=4~. For ~k=1~ we get ~A=1~. For ~k=3~ we get ~A=-1~. The general solution in either case is ~C\\cos(\\sqrt5 x)+D\\sin(\\sqrt5 x)+A\\cos kx~. At zero the two PIs therefore have opposite heights."]);
ask("Negative response","Determine A in a PI ~A\\cos 3x~ for ~y''+2y=14\\cos 3x~.",
  c,start(0,0),-2,"The second derivative contributes nine times the negative of the trial.",
  "The coefficient equation is ~(2-9)A=14~.",
  "Thus ~A=14/(-7)=-2~.");
ask("Find the forbidden frequency","For ~y''+16y=\\sin kx~, what positive k makes every ~A\\cos kx+B\\sin kx~ give zero on the left?",
  c,start(1,1),4,"Set the common multiplier to zero.",
  "We need ~16-k^2=0~.",
  "The roots are ~4,-4~. The positive frequency is 4.");
ask("Explain the failure","Why does a trial ~A\\sin 5x~ fail for ~y''+25y=6\\sin 5x~?",
  c,start(4,0),"Every such trial belongs to the CF","Substitute before selecting A.",
  "Differentiating twice gives ~-25A\\sin 5x~.",
  "The left side is identically zero for all A. This trial is already a homogeneous solution.",["The frequency should be 25","Only negative A can work","Every such trial belongs to the CF"]);
ask("Recover the stiffness","A PI of ~y''+qy=12\\sin 3x~ is ~-3\\sin 3x~. Find q.",
  c,start(2,1),5,"The second derivative has a positive sine coefficient.",
  "The equation requires ~27-3q=12~.",
  "We obtain ~3q=15~, giving ~q=5~.");
ask("Retain the leading coefficient","Find ~A,B~ for a PI ~A\\cos 2x+B\\sin 2x~ of ~2y''+5y=9\\cos 2x-6\\sin 2x~.",
  c,start(6,0),[-3,2],"Calculate the multiplier for the entire operator.",
  "Each wave is multiplied by ~2(-4)+5=-3~.",
  "From ~-3A=9~ and ~-3B=-6~ we get ~A=-3,B=2~.","ordered");

section("Superpose independent inputs",undefined,10,[16,17,19],
  "If one particular integral produces one term and another produces the rest, add the two integrals. A linear differential expression acts separately on each summand. Include the complete CF once, even when the input has several parts.",
  ["Follow a decreasing gap","Solve ~y''+y=2-3\\cos 2x+6e^{-x}~. A constant 2 supplies 2. The multiplier for ~\\cos 2x~ is ~1-4=-3~, so its coefficient is 1. For ~e^{-x}~ the multiplier is ~1+1=2~, so its coefficient is 3. The roots ~\\pm i~ give ~y=C\\cos x+D\\sin x+2+\\cos 2x+3e^{-x}~. Removing the last input changes the PI by a term tending to zero."]);
ask("Split a constant and a wave","For ~y''+4y=8+9\\sin x~, find ~a,b~ if ~y_p=a+b\\sin x~.",
  d,start(0,0),[2,3],"Each term has its own multiplier.",
  "We need ~4a=8~ and ~(4-1)b=9~.",
  "Hence ~a=2,b=3~.","ordered");
ask("A line and a cosine","Find ~a,b~ in a PI ~ax+b\\cos 2x~ for ~y''+y=5x+6\\cos 2x~.",
  d,start(2,1),[5,-2],"Differentiate the line twice.",
  "The linear term supplies ~ax~ and the wave supplies ~-3b\\cos 2x~.",
  "Thus ~a=5~ and ~-3b=6~, giving ~b=-2~.","ordered");
ask("Two frequencies","For ~y''+9y=8\\cos x+10\\sin 2x~, find ~a,b~ in ~a\\cos x+b\\sin 2x~.",
  d,start(4,0),[1,2],"Treat frequencies 1 and 2 separately.",
  "The wave multipliers are ~9-1=8~ and ~9-4=5~.",
  "The equations ~8a=8~ and ~5b=10~ give ~a=1,b=2~.","ordered");
ask("Adjust the initial height","A general solution is ~y=C\\cos x+D\\sin x+2+\\cos 2x+3e^{-x}~. Find ~C,D~ for ~y(0)=1,y'(0)=2~.",
  d,start(1,1),[-5,5],"Include the decaying term in both conditions.",
  "The height gives ~C+2+1+3=1~, so ~C=-5~.",
  "Differentiating gives ~y'(0)=D-3=2~, so ~D=5~.","ordered");
ask("Check a mixed solution","Which is the general solution of ~y''+4y=5e^x+3\\sin x~?",
  d,start(8,1),"~C\\cos 2x+D\\sin 2x+e^x+\\sin x~","Identify the two arbitrary coefficients first.",
  "The CF has frequency 2. The exponential gives ~5e^x~ and the sine at frequency 1 gives ~3\\sin x~.",
  "The first expression includes both the full CF and the correct PI.",["~C\\cos 2x+D\\sin 2x+e^x+\\sin x~","~C\\cos x+D\\sin x+e^x+\\sin 2x~","~e^x+\\sin x~"]);

section("Use a supplied product trial",undefined,12,[21,22,24,26],
  "When the right side contains a product, adding two separate responses need not work. For a supplied form ~y_p=e^xu~, use ~y_p'=e^x(u+u')~ and ~y_p''=e^x(u+2u'+u'')~. Cancel the nonzero exponential only after differentiating.",
  ["A growing wave with an initial value","Solve ~y'+y=e^x(4\\cos x-2\\sin x)~, ~y(0)=0~. Use ~y_p=e^x(A\\cos x+B\\sin x)~. After division by ~e^x~ the left side is ~2u+u'~. Thus ~2A+B=4,2B-A=-2~, giving ~A=2,B=0~. The CF is ~Ce^{-x}~ and ~C+2=0~. Hence ~y=2e^x\\cos x-2e^{-x}~."]);
ask("Apply the product rule","If ~y_p=e^xu(x)~, which expression equals ~e^{-x}(y_p'+2y_p)~?",
  e,start(4,0),"~u'+3u~","Both factors contribute to the derivative.",
  "Differentiate to obtain ~e^x(u+u')~.",
  "Adding ~2e^xu~ and dividing by ~e^x~ leaves ~u'+3u~.",["~u'+2u~","~u'+3u~","~u''+3u~"]);
ask("Compare after cancellation","Use ~y_p=e^x(A\\cos x+B\\sin x)~ for ~y'+y=5e^x\\sin x~. Find ~A,B~.",
  e,start(5,1),[-1,2],"Cancel the exponential to obtain ~u'+2u~.",
  "The cosine gives ~2A+B=0~ and the sine gives ~2B-A=5~.",
  "With ~B=-2A~ we obtain ~-5A=5~, so ~A=-1,B=2~.","ordered");
ask("Recover a product input","Given ~y=e^x\\sin 2x~, write ~y'+y=e^x(P\\cos 2x+Q\\sin 2x)~. Give ~P,Q~.",
  e,start(3,0),[2,2],"Differentiate the exponential as well as the sine.",
  "The derivative is ~e^x(\\sin 2x+2\\cos 2x)~.",
  "Adding y gives ~e^x(2\\cos 2x+2\\sin 2x)~, so ~P=2,Q=2~.","ordered");
ask("Differentiate a second time","For ~y=e^x\\cos x~, find ~P,Q~ such that ~y''=e^x(P\\cos x+Q\\sin x)~.",
  e,start(4,1),[0,-2],"Start with ~y'=e^x(\\cos x-\\sin x)~.",
  "Another derivative gives ~e^x(\\cos x-\\sin x-\\sin x-\\cos x)~.",
  "The cosines cancel and ~-2e^x\\sin x~ remains, giving ~0,-2~.","ordered");
ask("Reverse the exponential sign","For ~y=e^{-x}(A\\cos x+B\\sin x)~, what is ~e^xy'~ at zero in terms of ~A,B~?",
  e,start(2,0),"~B-A~","Evaluate the product rule at zero.",
  "The derivative of the exponential contributes ~-A~ at zero.",
  "The derivative of the bracket contributes B there. Their sum is ~B-A~.",["~A+B~","~A-B~","~B-A~"]);
ask("Use the complete solution","If ~y=Ce^{-x}+2e^x\\cos x~ and ~y'(0)=7~, determine C.",
  e,start(6,1),-5,"Find the slope of the entire product at zero.",
  "The derivative at zero is ~-C+2~.",
  "Hence ~-C+2=7~, giving ~C=-5~.");
ask("A supplied second-order trial","Try ~y_p=e^x(A\\cos x+B\\sin x)~ in ~y''+y=e^x(5\\cos x-5\\sin x)~. Find ~A,B~.",
  e,start(7,0),[3,1],"After division use ~u''=-u~.",
  "The left side becomes ~u+2u'~. Thus ~A+2B=5~ and ~B-2A=-5~.",
  "Put ~A=5-2B~. Then ~5B=5~, giving ~A=3,B=1~.","ordered");

section("Check the complete response",undefined,7,[28,29,30],
  "Check each independent term by substitution. Evaluate the solution and its derivative at the stated point. Use both conditions on the whole solution. Initial data can change the complementary coefficients without altering the forcing.",
  ["Fit two conditions","Solve ~y''+4y=6\\cos x+8~, with ~y(0)=1,y'(0)=6~. The PI is ~2\\cos x+2~ since the multipliers are 3 and 4. The CF is ~C\\cos 2x+D\\sin 2x~. At zero ~C+4=1~ and ~2D=6~, giving ~C=-3,D=3~. Thus ~y=-3\\cos 2x+3\\sin 2x+2\\cos x+2~. Differentiating twice and adding four times y removes both frequency-2 terms."]);
ask("Exit · Match the missing component","Find ~A,B~ for ~y_p=A\\cos x+B\\sin x~ in ~y'+2y=5\\cos x-5\\sin x~.",
  a,start(1,0),[3,-1],"Match both coefficients.",
  "The equations are ~2A+B=5~ and ~2B-A=-5~.",
  "With ~B=5-2A~, we get ~10-5A=-5~, so ~A=3,B=-1~.","ordered");
ask("Exit · Restore the sign","Find A for a PI ~A\\sin 4x~ of ~y''+10y=15\\sin 4x~.",
  c,start(3,1),"-5/2","Include the squared frequency.",
  "The coefficient must satisfy ~(10-16)A=15~.",
  "Hence ~A=15/(-6)=-5/2~.");
ask("Exit · Three inputs","For ~y''+4y=12+10e^x-15\\cos 3x~, find ~a,b,c~ in ~y_p=a+be^x+c\\cos 3x~.",
  d,start(4,1),[3,2,3],"Compute three separate multipliers.",
  "They give ~4a=12~, ~5b=10~ and ~-5c=-15~.",
  "Therefore ~a=3,b=2,c=3~.","ordered");

export const fp2TrigonometricPIDeck=assemble(advancedLessons.find(l=>l.id==="fp2TrigonometricPI")!,groups,cards,{model:a,seed:start(0,0)},{
  hook:"How can a sine term in the response make the input a pure cosine?",
  objective:"Select a sine and cosine pair, match coefficients and combine responses to independent terms or use a supplied product trial.",
  success:"I can justify a missing component, verify a mixed PI and fit data to a full solution.",
  codes:"9231 Further Pure Mathematics 2 · Differential equations · 2.6",
  homework:"Solve ~y''+2y'+5y=10\\cos x+10~. Find the member with ~y(0)=3,y'(0)=2~. Verify the solution and describe the motion left as the exponential term decays.",
  examples,notes:[
    ["Trial","Use the frequency of the input and allow both sine and cosine."],
    ["Derivatives","Differentiating twice multiplies each component by the negative square of the frequency."],
    ["Coefficients","Write zero for any absent component on the right."],
    ["Linearity","Add the particular integrals for separate terms. Use one CF."],
    ["Products","Differentiate every factor before cancelling the exponential."]
  ]
});
