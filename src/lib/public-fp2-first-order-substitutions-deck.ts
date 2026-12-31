import {advancedLessons} from "./public-advanced-lessons";
import type {FP2FirstSubstitutionModel} from "./public-fp2-first-order-substitutions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2FirstSubstitutionModel>();
const a="fp2FirstSubstitutionRatio",b="fp2FirstSubstitutionLost",c="fp2FirstSubstitutionSum",d="fp2FirstSubstitutionReciprocal",e="fp2FirstSubstitutionExponential";
const start=(...v:number[])=>[...v,0];

section("Differentiate the supplied relation",undefined,10,[1,2,4],
  "A substitution changes the unknown function. Differentiate the relation before simplifying. When a rate depends on ~y/x~, set ~u=y/x~, or ~y=xu~, on an interval where ~x\\ne0~. The product rule gives ~y'=u+xu'~. Replace both y and its derivative, then solve for u and change back.",
  ["A ratio that increases logarithmically","Solve ~y'=1+y/x~ for ~x>0~, given ~y(1)=1~. With ~y=xu~, ~u+xu'=1+u~, hence ~u'=1/x~. Integration gives ~u=\\ln x+C~. Now ~u(1)=1~, so ~C=1~ and ~y=x(1+\\ln x)~. Its derivative ~2+\\ln x~ equals ~1+y/x~."]);
ask("Keep the product term","For ~y=xu(x)~, which expression equals ~dy/dx~?",
  a,start(2,0),"~u+xu'~","Differentiate both factors.",
  "Differentiating x gives the term u. Differentiating u gives ~xu'~.",
  "Adding the contributions gives ~y'=u+xu'~.",["~xu'~","~u+xu'~","~u+u'~"]);
ask("Translate the point","With ~y=xu~ and ~y(4)=10~, find ~u(4)~.",
  a,start(4,1),"5/2","Evaluate the ratio at the stated x.",
  "We have ~10=4u(4)~.",
  "Division by 4 gives ~u(4)=5/2~.");
ask("Find the transformed rate","For ~y'=3+y/x~ with ~x>0~, set ~y=xu~. Find the constant value of ~xu'~.",
  a,start(3,0),3,"The ratio on the right equals u.",
  "Substitution gives ~u+xu'=3+u~.",
  "Subtracting u leaves ~xu'=3~.");
ask("Use a condition at one","For ~y'=2+y/x~ on ~x>0~, the solution is ~y=x(2\\ln x+C)~. Find C if ~y(1)=-3~.",
  a,start(2,1),-3,"At 1 the logarithm is zero.",
  "Evaluating gives ~y(1)=1(0+C)~.",
  "Hence ~C=-3~ and ~y=x(2\\ln x-3)~.");
ask("Predict a later ratio","For ~y'=1+y/x~ on ~x>0~ and ~y(1)=4~, find ~y(e^2)/e^2~.",
  a,start(6,0),6,"Work with the ratio directly.",
  "With ~u=y/x~, ~u'=1/x~. Hence ~u=\\ln x+C~ and ~C=u(1)=4~.",
  "The requested ratio is ~u(e^2)=2+4=6~.");

section("Save solutions before dividing",undefined,10,[6,7,9,10],
  "A separable equation ~xu'=g(u)~ may allow constant values of u. Test the roots of ~g(u)=0~ before dividing. Each admissible root gives a line ~y=ux~. When integrating reciprocals, keep absolute values or work on a stated sign interval.",
  ["Recover the straight lines","Solve ~y'=2y/x-(y/x)^2~ for ~x>0~. Putting ~y=xu~ gives ~xu'=u(1-u)~. First record ~u=0,1~, giving ~y=0,x~. Otherwise ~\\int(1/u+1/(1-u))\\,du=\\int dx/x~, so ~\\ln\\lvert u/(1-u)\\rvert=\\ln x+C~. Thus ~u/(1-u)=Kx~ with nonzero real K. Back-substitution gives ~y=Kx^2/(1+Kx)~ on intervals where ~1+Kx\\ne0~. For ~K=1~, ~y'=1-1/(1+x)^2~, as required."]);
ask("Find the line slopes","For ~xu'=u(3-u)~ and ~y=xu~, give the two constant ratios in increasing order.",
  b,start(1,0),[0,3],"For a constant u the derivative vanishes.",
  "The equation becomes ~u(3-u)=0~.",
  "Hence ~u=0,3~, corresponding to the lines ~y=0~ and ~y=3x~.","ordered");
ask("Check a rescued solution","At a point on ~y=x~ with ~x>0~, evaluate ~2y/x-(y/x)^2~.",
  b,start(3,1),1,"Along this line the ratio is fixed.",
  "Substitute ~y/x=1~ to get ~2(1)-1^2~.",
  "The result is 1, the derivative of the line. This verifies it in the original equation.");
ask("Separate the variables","For ~xu'=u(1-u)~, which expression equals ~1/[u(1-u)]~ when ~u\\ne0,1~?",
  b,start(2,0),"~1/u+1/(1-u)~","Put the proposed fractions over one denominator.",
  "The first sum has numerator ~(1-u)+u=1~.",
  "Its denominator is ~u(1-u)~, giving exactly the required factor.",["~1/u+1/(1-u)~","~1/u-1/(1-u)~","~1/u+1/(1+u)~"]);
ask("Determine the signed constant","In ~y=Kx^2/(1+Kx)~, determine K if ~y(1)=2~.",
  b,start(5,1),-2,"Do not assume that K is positive.",
  "The condition gives ~2=K/(1+K)~, so ~2+2K=K~.",
  "Thus ~K=-2~. At 1 the denominator is ~-1~, so the point is allowed.");
ask("Keep the branch containing the data","The solution is ~y=-2x^2/(1-2x)~ with ~y(1)=2~ and ~x>0~. Which is its largest interval containing 1?",
  b,start(6,0),"~x>1/2~","Locate the zero of the denominator.",
  "The formula is undefined when ~1-2x=0~, that is at ~x=1/2~.",
  "The initial point is to the right, so the connected interval containing it is ~x>1/2~.",["~0<x<1/2~","~x>0~","~x>1/2~"]);

section("A sum can simplify the rate",undefined,11,[11,12,14,15],
  "If ~u=ax+by~ then ~u'=a+by'~. Replace the entire combination by u. After solving the new equation, recover ~y=(u-ax)/b~ for nonzero b. A constant u can correspond to a moving y.",
  ["A sum with a finite endpoint","Solve ~y'=(x+y)^2-1~ with ~y(0)=1/2~. Let ~u=x+y~. Then ~u'=1+y'=u^2~. The branch ~u=0~ gives ~y=-x~ and fails the given initial value. Otherwise ~-1/u=x+C~. Since ~u(0)=1/2~, ~C=-2~, so ~y=1/(2-x)-x~ for ~x<2~. The derivative ~1/(2-x)^2-1~ equals the stated rate."]);
ask("Differentiate a linear combination","If ~u=2x-3y~ and ~y'=4~ at a point, find ~u'~ there.",
  c,start(0,0),-10,"Apply the coefficients to the derivatives.",
  "We have ~u'=2-3y'~.",
  "At the specified point this is ~2-12=-10~.");
ask("Identify the reduced equation","Given ~y'=2x+y-2~ and ~u=2x+y~, which equation does u satisfy?",
  c,start(4,1),"~u'=u~","Include the derivative of ~2x~.",
  "Differentiating gives ~u'=2+y'~.",
  "Substitute ~y'=u-2~ to obtain ~u'=u~.",["~u'=u-2~","~u'=u~","~u'=2u~"]);
ask("Find the missing slope","A solution of ~y'=(x+y)^2-1~ has ~x+y=0~ everywhere. Find its slope.",
  c,start(2,0),-1,"Write y explicitly first.",
  "The condition gives ~y=-x~, whose derivative is ~-1~.",
  "The right side is ~0^2-1=-1~, verifying the solution.");
ask("Fit the pole location","Let ~y'=(x+y)^2-1~ and ~y(0)=1/3~. The nonzero-sum solution has ~x+y=1/(a-x)~. Find a.",
  c,start(6,1),3,"Use the original point in the substitution.",
  "At zero ~1/3=1/a~.",
  "Thus ~a=3~. The solution through the point is defined for ~x<3~.");
ask("Change back after solving","A substitution ~u=3x+2y~ gives ~u'=2u~ and ~y(0)=3~. Find ~y(\\ln 2)+\\frac32\\ln 2~.",
  c,start(7,0),12,"Express the requested sum as half of u.",
  "The initial value is ~u(0)=6~, so ~u=6e^{2x}~.",
  "We have ~y+3x/2=u/2=3e^{2x}~. At ~\\ln 2~ this equals 12.");

section("Linearise with a reciprocal",undefined,10,[16,17,19],
  "For ~u=1/y~ we need ~y\\ne0~ and ~u'=-y'/y^2~. Test ~y=0~ in the original equation before taking the reciprocal. When changing back, the expression found for u must also be nonzero.",
  ["Trace a rising solution","Solve ~y'=2y-y^2~. The zero solution works directly. Otherwise ~u'=-2u+1~, so ~u=1/2+Ce^{-2x}~ and ~y=1/(1/2+Ce^{-2x})~ wherever the denominator is nonzero. For ~y(0)=1~, ~C=1/2~ and ~y=2/(1+e^{-2x})~. This increases towards 2. The other constant solution ~y=2~ is included at ~C=0~."]);
ask("Preserve the negative sign","At a point with ~y=2~ and ~y'=6~, find ~u'~ for ~u=1/y~.",
  d,start(0,0),"-3/2","Differentiate ~y^{-1}~.",
  "The chain rule gives ~u'=-y^{-2}y'~.",
  "Thus ~u'=-6/4=-3/2~.");
ask("Read the linear coefficients","For ~y'=3y-4y^2~ and ~u=1/y~, write ~u'+au=b~. Give ~a,b~ in order.",
  d,start(1,1),[3,4],"Divide the negative of the equation by ~y^2~.",
  "We get ~u'=-3/y+4=-3u+4~.",
  "Rearranging gives ~u'+3u=4~, so ~a=3,b=4~.","ordered");
ask("Which branch disappears?","For ~y'=5y-y^2~, which constant solution cannot be represented by a finite ~u=1/y~?",
  d,start(3,0),0,"Set the original rate to zero.",
  "The equilibrium equation ~y(5-y)=0~ gives ~y=0,5~.",
  "The value 5 has reciprocal ~1/5~. The missing value is 0.");
ask("Fit the reciprocal data","Suppose ~1/y=1/2+Ce^{-2x}~ and ~y(0)=4~. Find C.",
  d,start(4,1),"-1/4","The transformed initial value is the reciprocal of 4.",
  "Substituting gives ~1/4=1/2+C~.",
  "Thus ~C=1/4-1/2=-1/4~.");
ask("Find the second equilibrium","In ~y'=6y-2y^2~, the zero solution has been recorded. Find the nonzero constant solution.",
  d,start(6,0),3,"Factor the rate.",
  "A constant must satisfy ~2y(3-y)=0~.",
  "For nonzero y we require ~3-y=0~, hence ~y=3~.");

section("Check the inverse substitution",undefined,12,[21,22,24,26],
  "For ~u=e^y~, ~u'=e^yy'~. The inverse ~y=\\ln u~ is real only for ~u>0~. Use the initial condition to choose the correct interval. A zero or negative value of u cannot be repaired by placing absolute value signs around it.",
  ["Keep a real logarithm","Solve ~y'=(x+1)e^{-y}~ with ~y(0)=-\\ln 2~. Let ~u=e^y~. Then ~u'=x+1~, so ~u=x^2/2+x+C~. At zero ~u=1/2~, hence ~u=(x+1)^2/2~. Therefore ~y=\\ln((x+1)^2/2)~ for ~x>-1~ on the branch through zero. Differentiation gives ~2/(x+1)~, equal to the original right side."]);
ask("Transform an exponential rate","If ~y'=7xe^{-y}~ and ~u=e^y~, find ~u'~ at ~x=2~.",
  e,start(0,0),14,"Multiply the rate by ~e^y~.",
  "We get ~u'=e^yy'=7x~.",
  "At 2 this is 14.");
ask("Convert logarithmic data","For ~u=e^y~ with ~y(0)=\\ln 5~, find ~u(0)~.",
  e,start(2,1),5,"Use the inverse relationship.",
  "Substitution gives ~u(0)=e^{\\ln 5}~.",
  "Since 5 is positive this equals 5.");
ask("Determine the integration constant","Suppose ~e^y=x^2+3x+C~ and ~y(1)=\\ln 9~. Find C.",
  e,start(1,0),5,"Exponentiate the initial height.",
  "At ~x=1~ the relation gives ~9=1+3+C~.",
  "Hence ~C=5~.");
ask("Identify the admissible interval","For ~e^y=4-x^2~ with ~y(0)=\\ln 4~, which interval gives the complete real solution containing zero?",
  e,start(4,1),"~-2<x<2~","The exponential must be strictly positive.",
  "We require ~4-x^2>0~, or ~x^2<4~.",
  "This gives ~-2<x<2~. At either endpoint the logarithm would be undefined.",["~-2\\le x\\le 2~","~-2<x<2~","~x>2~"]);
ask("Check a completed square","For ~u=x^2/2+x+2~, find the minimum value of u over all real x.",
  e,start(3,0),"3/2","Complete the square.",
  "Write ~u=(x+1)^2/2+3/2~.",
  "The square vanishes at ~x=-1~, so the minimum is ~3/2~. A logarithm of this u exists for all real x.");
ask("Recover the original slope","A curve is ~y=\\ln(x^2+4)~. Find ~y'(2)~.",
  e,start(5,1),"1/2","Divide the inner derivative by the argument.",
  "We obtain ~y'=2x/(x^2+4)~.",
  "Evaluating at 2 gives ~4/8=1/2~.");
ask("Solve for a transformed value","Solve ~y'=2e^{-y}~ with ~y(0)=0~ to determine ~e^{y(3)}~.",
  e,start(6,0),7,"Find the transformed initial value.",
  "Taking ~u=e^y~ gives ~u'=2~ and ~u(0)=1~, so ~u=2x+1~ for ~x>-1/2~.",
  "Hence ~y=\\ln(2x+1)~ and ~e^{y(3)}=7~.");

section("Check for omitted cases",undefined,7,[28,29,30],
  "State the substitution and its derivative, solve the reduced equation, reverse the substitution and test the result in the original equation. List any values excluded by division and check them separately. Give the connected interval containing the data.",
  ["A shifted ratio","Solve ~y'=y/x+(y/x-2)^2~ for ~x>0~ given ~y(1)=1~. Set ~u=y/x-2~, so ~y'=2+u+xu'~ and ~xu'=u^2~. The branch ~u=0~ gives ~y=2x~ and fails the data. Otherwise ~-1/u=\\ln x+C~. From ~u(1)=-1~ we get ~C=1~, hence ~y=x(2-1/(1+\\ln x))~ for ~x>e^{-1}~. Its slope is ~y/x+1/(1+\\ln x)^2~, as required."]);
ask("Exit · Ratio at a later point","Solve ~y'=4+y/x~ with ~y(1)=-2~ for ~x>0~. Find ~y(e)/e~.",
  a,start(4,0),2,"Put ~y=xu~.",
  "We have ~xu'=4~, giving ~u=4\\ln x-2~ from the initial condition.",
  "Thus ~y=x(4\\ln x-2)~ and the required ratio is ~4-2=2~.");
ask("Exit · Recover a reciprocal","For ~y'=y-y^2~ with ~y(0)=2~, ~u=1/y~ satisfies ~u'+u=1~. Find ~y(\\ln 2)~.",
  d,start(2,1),"4/3","Use ~u(0)=1/2~.",
  "The solution is ~u=1-\\frac12e^{-x}~. At ~\\ln 2~ this gives ~u=3/4~.",
  "Taking the reciprocal gives ~y=4/3~. The zero solution does not fit the data.");
ask("Exit · Locate the boundary","For ~y'=-3e^{-y}~ with ~y(0)=\\ln 6~, determine the finite right endpoint of the interval of solution.",
  e,start(1,0),2,"Find where the transformed variable reaches zero.",
  "The equation gives ~(e^y)'=-3~, hence ~e^y=6-3x~.",
  "We require ~6-3x>0~, so the solution ~y=\\ln(6-3x)~ is valid for ~x<2~. The endpoint is 2.");

export const fp2FirstSubstitutionDeck=assemble(advancedLessons.find(l=>l.id==="fp2FirstSubstitution")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Which perfectly good solution can disappear when we divide during separation?",
  objective:"Use supplied substitutions to obtain separable or linear equations and recover every admissible branch.",
  success:"I can transform the derivative and data, verify any excluded solution and state the interval containing the initial point.",
  codes:"9231 Further Pure Mathematics 2 · Differential equations · 2.6",
  homework:"Solve ~y'=3y-y^2~ by setting ~u=1/y~. Check all constant solutions in the original equation. For ~y(0)=6~, give the solution and its largest interval containing zero.",
  examples,notes:[
    ["Ratio","Differentiate the product when writing y as x times u."],
    ["Separation","Check each zero of a factor before dividing."],
    ["Reciprocal","Test the zero solution directly."],
    ["Exponential","The argument of a real logarithm must be positive."],
    ["Return","Check the original equation and the point on one connected interval."]
  ]
});
