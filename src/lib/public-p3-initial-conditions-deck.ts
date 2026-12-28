import {advancedLessons} from "./public-advanced-lessons";
import type {P3InitialConditionsModel} from "./public-p3-initial-conditions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3InitialConditionsModel>();
const anchor="p3ICAnchor",mult="p3ICMultiplier",branch="p3ICBranch",interval="p3ICInterval",test="p3ICVerify";
const start=(...v:number[])=>[...v,0];

const options=["A","B","C"];

section("Put the given point into the family",undefined,10,[1,3,5],
  "An initial condition ~y(x_0)=y_0~ means that the curve passes through ~(x_0,y_0)~. The given x value may be different from zero. Find the general solution first, substitute both coordinates and solve for the constant. Give the particular solution with that constant replaced.",
  ["Fit a point away from zero","For ~y'=3x^2-2~ and ~y(2)=7~, integration gives ~y=x^3-2x+C~. At 2 the equation is ~7=8-4+C~, so ~C=3~. The particular solution is ~y=x^3-2x+3~. Its derivative is the original rate."]);
ask("Fit the marked point","Given ~y'=2x+1~ and ~y(1)=3~, find C in ~y=x^2+x+C~.",
  anchor,start(4,0,0),1,"The height at x equal to one must be 3.",
  "Substitution gives ~3=1^2+1+C~.",
  "Thus ~C=1~ and the particular curve is ~y=x^2+x+1~.");
ask("A negative starting coordinate","The family is ~y=x^2+x+C~. Which value of C gives ~y(-1)=3~?",
  anchor,start(5,0,1),3,"Square the negative input before adding it.",
  "At ~x=-1~ the first two terms total ~1-1=0~.",
  "Hence ~3=C~ and the solution is ~y=x^2+x+3~.");
ask("Use a zero height","Given ~y'=2x+1~ and ~y(1)=0~, find ~y(3)~.",
  anchor,start(2,1,0),10,"A zero height does not force the integration constant to be zero.",
  "Integrate to obtain ~y=x^2+x+C~. At 1 we have ~0=2+C~, so ~C=-2~.",
  "At 3 the solution gives ~9+3-2=10~.");
ask("Choose the right cubic","Which solution satisfies ~y'=6x^2-1~ and ~y(-1)=4~? (A) ~y=2x^3-x+5~. (B) ~y=2x^3-x+3~. (C) ~y=6x^3-x+9~.",
  anchor,start(7,0,1),"A","Check the derivative, then the point.",
  "The general solution is ~y=2x^3-x+C~. The coefficient of the cubic term must be 2.",
  "Now ~4=-2+1+C~, so the required constant is 5. This gives option A.",options);
ask("A logarithmic constant","For ~x>0~, ~y'=\\frac3x~ and ~y(2)=1~. Write the particular solution as ~y=1+3\\ln\\left(\\frac{x}{a}\\right)~. Find the positive value of a.",
  anchor,start(3,0,0),2,"At the specified point the logarithm must vanish.",
  "The integral is ~3\\ln x+C~ and ~1=3\\ln2+C~.",
  "Hence ~y=1+3(\\ln x-\\ln2)=1+3\\ln\\left(\\frac x2\\right)~. Thus ~a=2~.");

section("Fix a signed multiplier",undefined,10,[6,7,9,10],
  "When integration gives ~\\ln|y|=F(x)+C~, a non-zero solution has the form ~y=A\\mathrm e^{F(x)}~ with A of either sign. For ~y(x_0)=y_0~ divide by the positive factor ~\\mathrm e^{F(x_0)}~. If the equation involves a shift, use the sign of the shifted quantity. Test a zero multiplier separately.",
  ["The displacement can be negative","If ~y'=2(y-6)~ and ~y(0)=4~, then ~y=6+A\\mathrm e^{2x}~. Substitution gives ~4=6+A~, so ~A=-2~. Hence ~y=6-2\\mathrm e^{2x}~. The curve starts above zero but below the equilibrium 6."]);
ask("Evaluate the factor first","For ~y'=\\frac12y~, the family is ~y=A\\mathrm e^{x/2}~. Find A if ~y(2\\ln2)=4~.",
  mult,start(4,0,0),2,"Simplify the exponent at the specified x.",
  "At ~x=2\\ln2~ we have ~\\mathrm e^{x/2}=\\mathrm e^{\\ln2}=2~.",
  "The equation ~4=2A~ gives ~A=2~. Thus ~y=2\\mathrm e^{x/2}~.");
ask("A negative target","For ~y=A\\mathrm e^{x/2}~ and ~y(2\\ln2)=-4~, find ~y(0)~.",
  mult,start(6,1,0),-2,"The exponential is positive for every real x.",
  "We have ~-4=2A~, so ~A=-2~.",
  "The solution is ~y=-2\\mathrm e^{x/2}~. It gives ~y(0)=-2~.");
ask("A decreasing exponential","Solve ~y'=-3y~ with ~y(0)=16~. Find ~y(\\ln2)~.",
  mult,start(6,0,1),2,"Use the fact that the exponential of a logarithm recovers its argument.",
  "The condition selects ~y=16\\mathrm e^{-3x}~.",
  "At ~x=\\ln2~, ~y=16(2^{-3})=2~.");
ask("Apply the condition after shifting","The equation is ~y'=y-4~ and ~y(\\ln3)=1~. Determine ~y(0)~.",
  mult,start(3,1,1),3,"Fit the displacement from 4.",
  "Write ~y=4+A\\mathrm e^x~. The condition gives ~1=4+3A~, so ~A=-1~.",
  "The solution is ~4-\\mathrm e^x~ and its value at zero is 3.");
ask("When division would fail","The equation ~y'=5(y+2)~ has initial value ~y(3)=-2~. Find ~y(10)~.",
  mult,start(4,1,0),-2,"Check whether the initial value is an equilibrium.",
  "The family ~y=-2+A\\mathrm e^{5x}~ includes the constant solution, which can be checked directly.",
  "Substitution gives ~A\\mathrm e^{15}=0~, so ~A=0~. The solution is always −2.");

section("Choose the square-root branch",undefined,11,[11,12,14,15],
  "A squared relation gives two possible signs. Test the sign of the whole quantity being squared at the given point. On a branch where the original derivative has a denominator, exclude every point where that denominator vanishes. A particular solution must pass through the point and satisfy the differential equation there.",
  ["Two positive heights","Take ~y'=\\frac{x}{y-5}~ and ~y(0)=3~. Integrating gives ~(y-5)^2=x^2+C~ and the point gives ~C=4~. At zero the displacement from 5 is −2, so ~y=5-\\sqrt{x^2+4}~. The two candidates at zero were 3 and 7."]);
ask("Choose a sign from a displacement","If ~(y-3)^2=x^2+4~ and ~y(0)=1~, write ~y=3+s\\sqrt{x^2+4}~. Find s.",
  branch,start(4,1,0),-1,"Compare 1 with the centre level 3.",
  "At zero the relation is ~1=3+2s~.",
  "Thus ~s=-1~. Although the starting height is positive, the displacement from 3 is negative.");
ask("Predict on the chosen branch","For ~y'=\\frac{x}{y-3}~ with ~y(0)=5~, find ~y(\\sqrt5)~.",
  branch,start(4,0,0),6,"First find the relation in the square of the displacement.",
  "Integrating gives ~(y-3)^2=x^2+C~. At zero, ~C=4~, and ~5-3>0~ selects the plus sign.",
  "Thus ~y=3+\\sqrt{x^2+4}~. At ~x=\\sqrt5~ this is ~3+3=6~.");
ask("A negative starting value","Given ~y'=\\frac{4x}{y}~ and ~y(1)=-3~, write ~y=s\\sqrt{4x^2+C}~. Find ~s,C~ in order.",
  branch,start(6,1,1),[-1,5],"The sign comes from y at the starting point.",
  "The square relation is ~y^2=4x^2+C~. Substitution gives ~9=4+C~, so ~C=5~.",
  "Since y is initially negative, the particular curve is ~-\\sqrt{4x^2+5}~. Hence ~s=-1~.","ordered");
ask("An implicit condition away from zero","Suppose ~y'=\\frac{3x^2}{2y}~ and ~y(2)=4~. Find ~y(1)~.",
  branch,start(6,0,0),3,"Use the condition in the integrated relation before taking a root.",
  "Separation gives ~y^2=x^3+C~. Then ~16=8+C~, hence ~C=8~.",
  "The positive branch gives ~y(1)=\\sqrt{1+8}=3~ and is valid between 1 and 2.");
ask("Reject impossible starting data","A student tries to solve ~y'=\\frac{x}{y-3}~ with ~y(1)=3~. Which conclusion is valid?",
  branch,start(5,1,1),"No solution through this point","Check the original right-hand side at the proposed point.",
  "With ~x=1~ and ~y=3~, the right-hand side would be ~\\frac1{3-3}~, which is undefined.",
  "Neither sign of a square root gives a differentiable solution satisfying that equation at the specified point.",["Choose the plus sign","Choose the minus sign","No solution through this point"]);

section("Select an interval containing the point",undefined,10,[16,18,20],
  "Find every excluded value of x using both the solution and the original equation. Choose the connected interval containing the given point. A formula can also give values on the far side of a vertical asymptote, but the solution through the point cannot continue across the gap.",
  ["Which side of the pole?","For ~y'=y^2~ and ~y(0)=\\frac13~, the family ~y=\\frac1{C-x}~ gives ~C=3~. The pole is ~x=3~. The interval through zero is ~x<3~, even though the same expression gives finite values at some larger inputs."]);
ask("Locate the first obstruction","For ~y'=y^2~ with ~y(0)=1~, give the x coordinate where the particular solution has a vertical asymptote.",
  interval,start(4,0,0),1,"Use the family with denominator C minus x.",
  "Separation gives ~\\frac1y=C-x~. The point gives ~1=C~.",
  "The denominator ~1-x~ vanishes at ~x=1~. The interval through zero is ~x<1~.");
ask("Start on the other side","The solution ~y=\\frac1{1-x}~ is given with condition ~y(2)=-1~. Which is its largest interval through this point?",
  interval,start(8,0,1),"x greater than 1","Use the given x coordinate to select a side.",
  "The denominator vanishes at ~x=1~.",
  "The point with ~x=2~ lies to its right. Thus the interval is ~x>1~.",["x less than 1","x greater than 1","All real x"]);
ask("Two excluded endpoints","For ~y'=2xy^2~ and ~y(0)=\\frac14~, find the lower and upper endpoints of the largest open interval through zero.",
  interval,start(3,1,0),[-2,2],"After separation the reciprocal of y is a quadratic.",
  "Integration gives ~\\frac1y=C-x^2~. The point fixes ~C=4~.",
  "Now ~4-x^2=0~ at ~x=\\pm2~. The interval through zero is ~-2<x<2~.","ordered");
ask("A logarithm fixes the side","For ~y'=\\frac1{x-2}~ and ~y(1)=3~, choose the particular solution on the largest interval containing the initial point. (A) ~3+\\ln(x-2)~ on ~x>2~. (B) ~3+\\ln(2-x)~ on ~x<2~. (C) ~3-\\ln(2-x)~ on ~x<2~.",
  interval,start(1,0,0),"B","Determine the sign of x minus two where the curve starts.",
  "Integration gives ~\\ln|x-2|+C~. Since ~1<2~, use ~\\ln(2-x)~ and ~C=3~.",
  "Differentiating gives ~-\\frac1{2-x}=\\frac1{x-2}~. This verifies B.",options);
ask("Stop before the zero denominator","Given ~y'=-\\frac{x}{y}~ and ~y(0)=5~, find the largest open interval containing zero. Give its two endpoints in increasing order.",
  interval,start(6,0,0),[-5,5],"The root may be real at a point where the differential equation is undefined.",
  "Multiplying by y and integrating gives ~y^2=25-x^2~. Use the positive branch.",
  "At either endpoint ~y=0~ makes the derivative formula undefined. Thus ~-5<x<5~.","ordered");

section("Test the value and the rate",undefined,12,[21,23,25,27],
  "A proposed curve must satisfy both the initial condition and the differential equation throughout its stated interval. Check the value by substitution and the equation by differentiating. Agreement of two gradients at a single point does not establish a solution. Use exact values until both checks are complete.",
  ["The right point with a wrong slope","For ~y'=4x~ and ~y(0)=3~, both ~y=2x^2+3~ and ~y=x^2+3~ give the initial value and zero slope at ~x=0~. Only the first has derivative ~4x~ throughout. At ~x=1~ the second has slope 2 instead of 4."]);
ask("Test the incorrect candidate","For ~y'=2x~ and ~y(0)=1~, a student proposes ~y=2x^2+1~. At ~x=1~, give the required gradient and the candidate gradient, in order.",
  test,start(6,1,0),[2,4],"Compute the two derivatives independently.",
  "The equation requires ~2(1)=2~.",
  "The proposed curve differentiates to ~4x~, which gives 4 at 1. It matches the initial point but fails the rate test.","ordered");
ask("The right gradient, wrong constant","Which curve satisfies ~y'=2x~ and ~y(0)=-1~? (A) ~y=x^2+1~. (B) ~y=2x^2-1~. (C) ~y=x^2-1~.",
  test,start(4,0,1),"C","Check the value at zero separately from the gradient.",
  "A has the right derivative but gives 1 at zero. B has the required starting value but differentiates to ~4x~.",
  "C gives both ~y(0)=-1~ and ~y'=2x~.",options);
ask("Reconstruct a shifted decay","A curve satisfies ~y'=-2(y-7)~ and ~y(0)=10~. With ~y=7+A\\mathrm e^{kx}~, find ~A,k~.",
  mult,start(7,0,1),[3,-2],"Use the point to find the coefficient. Compare the derivative with the right side to find the exponent.",
  "At zero, ~10=7+A~, so ~A=3~.",
  "The proposed derivative is ~3k\\mathrm e^{kx}~ and the required rate is ~-6\\mathrm e^{kx}~. Hence ~k=-2~.","ordered");
ask("A trigonometric condition","For ~y'=2\\cos(2x)~ and ~y\\left(\\frac\\pi4\\right)=5~, find ~y\\left(\\frac{3\\pi}4\\right)~.",
  anchor,start(5,0,0),3,"Integrate with respect to x in radians.",
  "We have ~y=\\sin(2x)+C~. At ~\\frac\\pi4~, ~5=1+C~, giving ~C=4~.",
  "At ~\\frac{3\\pi}4~ we obtain ~\\sin\\left(\\frac{3\\pi}2\\right)+4=-1+4=3~.");
ask("Calibrate a logistic curve","The solution of ~y'=y(4-y)~ through ~(0,1)~ is written ~y=\\frac4{1+A\\mathrm e^{-4x}}~. Find A.",
  mult,start(6,0,1),3,"Evaluate the denominator at zero before rearranging.",
  "The initial value gives ~1=\\frac4{1+A}~, so ~1+A=4~ and ~A=3~.",
  "As a check, ~y'=\\frac{48\\mathrm e^{-4x}}{(1+3\\mathrm e^{-4x})^2}~ equals ~y(4-y)~.");
ask("An implicit verification","A curve through ~(2,3)~ satisfies ~y'=\\frac{x+1}{y}~. If ~y^2=x^2+2x+C~, find C.",
  branch,start(7,0,0),1,"Use the coordinates in the squared relation.",
  "The point requires ~9=4+4+C~, giving ~C=1~.",
  "Differentiating gives ~2yy'=2x+2~. The branch containing the given point has ~y=x+1~ for ~x>-1~.");
ask("A second observation","A model has ~y'=ky~, ~y(0)=3~ and ~y(2)=12~. If ~k=b\\ln2~, find b.",
  mult,start(5,0,0),1,"Use the first value to remove the multiplier and the second to find the rate constant.",
  "The solution is ~3\\mathrm e^{kx}~. The second observation gives ~\\mathrm e^{2k}=4~.",
  "Thus ~2k=\\ln4=2\\ln2~, so ~k=\\ln2~ and ~b=1~.");

section("Exit check",undefined,7,[28,29,30],
  "Write down the selected curve. Check the given point, choose any necessary sign and state the interval on which the curve satisfies the original differential equation.",
  ["Check the branch as well as the sign","Take ~y'=\\frac{x}{y}~ and ~y(0)=-4~. The solution is ~y=-\\sqrt{x^2+16}~. The root never vanishes, so the curve is valid on the whole real line. It has the required initial value."]);
ask("Exit · a point away from zero","For ~y'=4x-3~ and ~y(2)=7~, determine ~y(0)~.",
  anchor,start(4,0,1),5,"The value at zero equals the additive constant for this antiderivative.",
  "Write ~y=2x^2-3x+C~. Then ~7=8-6+C~.",
  "Thus ~C=5~ and ~y(0)=5~.");
ask("Exit · a shifted root","If ~y'=\\frac{x}{y+2}~ and ~y(0)=-5~, find ~y(4)~.",
  branch,start(4,1,1),-7,"Use the sign of y plus two at the starting point.",
  "Integration gives ~(y+2)^2=x^2+9~ after substitution. Since ~y(0)+2=-3~, take the negative square root.",
  "Hence ~y(4)=-2-\\sqrt{16+9}=-7~.");
ask("Exit · find a pole","For ~y'=y^2~ and ~y(0)=-\\frac12~, find the finite endpoint of the largest interval containing zero.",
  interval,start(2,1,0),-2,"Write the reciprocal of y as a linear function of x.",
  "Separation gives ~\\frac1y=C-x~ with ~C=-2~.",
  "The denominator ~-2-x~ vanishes at −2. The largest interval containing zero is ~x>-2~.");

export const p3InitialConditionsDeck=assemble(advancedLessons.find(l=>l.id==="p3InitialConditions")!,groups,cards,{model:test,seed:start(4,1,0)},{
  hook:"Two curves have the right height and gradient at the initial point. Move away from zero. Which candidate still satisfies the equation?",
  objective:"Find a particular solution from an initial condition, determine a valid interval and verify the curve.",
  success:"I can use a point away from zero, choose the sign of a shifted quantity and test the original rate throughout the interval.",
  codes:"9709 P3 · 3.8 Differential equations · Initial conditions",
  homework:"Solve ~y'=6x+2~ through ~(2,5)~. Find the signed branch for ~y'=\\frac{x}{y-1}~ with ~y(0)=-1~. Solve ~y'=y^2~ with ~y(0)=\\frac14~ and state the largest interval through zero.",
  examples,notes:[
    ["Initial data","Use both coordinates, including a non-zero input."],
    ["Exponential","The multiplier carries the sign of the displacement."],
    ["Square root","Check the sign of the expression being squared."],
    ["Interval","Stay on the same side of an excluded point."],
    ["Verification","Check the derivative everywhere on the interval and the given point."]
  ]
});
