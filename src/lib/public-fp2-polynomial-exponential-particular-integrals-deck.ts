import {advancedLessons} from "./public-advanced-lessons";
import type {FP2PolynomialExponentialPIModel} from "./public-fp2-polynomial-exponential-particular-integrals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2PolynomialExponentialPIModel>();
const a="fp2PolynomialExponentialPIConstant",b="fp2PolynomialExponentialPILinear",c="fp2PolynomialExponentialPIQuadratic",d="fp2PolynomialExponentialPIExponential",e="fp2PolynomialExponentialPICombined";
const start=(...v:number[])=>[...v,0];

section("Separate the forcing from the freedom",undefined,10,[1,2,4],
  "Write ~L[y]~ for the linear expression on the left of a differential equation. The complementary function (CF) is the general solution of ~L[y]=0~. A particular integral (PI) is one fixed solution of ~L[y]=f(x)~. Linearity gives ~L[y_c+y_p]=0+f(x)~. Conversely, if y is any solution, ~L[y-y_p]=0~. Thus the general solution is exactly ~y_c+y_p~.",
  ["Keep the same right side","Solve ~y'+2y=6~. The homogeneous solution is ~Ce^{-2x}~. For a constant trial ~y_p=k~, the equation reduces to ~2k=6~, giving ~y_p=3~. Thus ~y=3+Ce^{-2x}~. All curves satisfy the same equation because the derivative of the exponential term cancels twice that term."]);
ask("Supply a constant response","Find a constant particular integral for ~y'+5y=12~.",
  a,start(0,0),"12/5","A constant has zero derivative.",
  "Substitution of ~y=k~ gives ~0+5k=12~.",
  "Division by 5 gives ~k=12/5~.");
ask("Subtract two solutions","Suppose ~u'+4u=x^2~ and ~v'+4v=x^2~. Which equation holds for ~w=u-v~?",
  a,start(2,0),"~w'+4w=0~","Subtract the entire second equation from the first.",
  "The left side becomes ~(u'-v')+4(u-v)=w'+4w~.",
  "The two right sides cancel, giving ~w'+4w=0~.",["~w'+4w=2x^2~","~w'+4w=0~","~w'-4w=0~"]);
ask("Reverse a sign","Find the constant PI for ~y''+2y'-3y=15~.",
  a,start(5,1),-5,"Remove the derivatives only after setting the trial to a constant.",
  "Both derivatives vanish, leaving ~-3k=15~.",
  "Hence ~k=-5~. Substituting gives ~-3(-5)=15~.");
ask("Choose the general solution","Which expression is the general solution of ~y'-3y=9~?",
  a,start(4,1),"~-3+Ce^{3x}~","Check the exponential rate and the constant separately.",
  "The homogeneous equation gives ~m=3~. A constant PI satisfies ~-3k=9~.",
  "Hence ~k=-3~ and ~y=-3+Ce^{3x}~.",["~3+Ce^{3x}~","~-3+Ce^{-3x}~","~-3+Ce^{3x}~"]);
ask("Count the free constants","A second-order linear equation has CF ~Ae^x+Be^{-4x}~. A fixed PI is added to this expression. How many independent arbitrary constants remain in the general solution?",
  a,start(8,0),2,"Identify which terms describe the freedom in the solutions.",
  "A and B already account for the two independent homogeneous solutions.",
  "Adding one fixed function adds no free constant. The count stays at 2.");

section("Match every coefficient in a line",undefined,10,[6,7,9,10],
  "For linear forcing with no overlap with the CF, try ~y_p=ax+b~. Differentiation introduces a constant even if the right side contains only x. Write out the complete left side. Match the coefficient of x first, then use it in the constant equation.",
  ["A sloping particular integral","Solve ~y''+3y'+2y=4x+1~. The auxiliary roots are ~-1,-2~. A trial ~ax+b~ gives ~2ax+3a+2b=4x+1~. Thus ~a=2~ and ~b=-5/2~. The full solution is ~Ae^{-x}+Be^{-2x}+2x-5/2~. The linear term contributes 4x, and the constant contribution is ~6-5=1~."]);
ask("Identify a complete trial","For ~y''+2y'+5y=7x~, which is the simplest complete polynomial trial for a PI?",
  b,start(2,0),"~ax+b~","Consider what the first derivative contributes.",
  "The trial ~ax~ gives ~2a+5ax~, where the unwanted constant cannot vanish if ~5a=7~.",
  "The extra constant b in ~ax+b~ allows ~2a+5b=0~ as well.",["~ax+b~","~ax~","~a~"]);
ask("Compare linear terms","Find a and b if ~y_p=ax+b~ solves ~y''+2y'+5y=10x+9~.",
  b,start(4,0),[2,1],"The first derivative is a and the second is zero.",
  "Match ~5ax+2a+5b=10x+9~. The x terms give ~a=2~.",
  "Then ~4+5b=9~, so ~b=1~.","ordered");
ask("Restore a missing constant","In ~y'+3y=9x~, use ~y_p=3x+b~. Find b.",
  b,start(5,1),-1,"The derivative of ~3x~ is 3.",
  "Substitution gives ~3+9x+3b=9x~.",
  "The constant term must vanish, so ~b=-1~.");
ask("Work with a negative coefficient","For ~2y''-y'-2y=6x-1~, determine the coefficients of ~y_p=ax+b~ in order.",
  b,start(6,0),[-3,2],"Match the linear term using ~-2y_p~.",
  "The trial gives ~-2ax-a-2b~. Hence ~-2a=6~ and ~a=-3~.",
  "The constant equation is ~3-2b=-1~, giving ~b=2~.","ordered");
ask("Recover the forcing","If ~y_p=4x-3~ solves ~y''+5y'+2y=px+q~, find p and q.",
  b,start(1,1),[8,14],"Substitute the supplied function directly.",
  "Its derivative is 4 and its second derivative is zero.",
  "The left side is ~20+8x-6=8x+14~, giving ~8,14~.","ordered");

section("Keep all powers in a quadratic",undefined,11,[11,12,14,15],
  "A quadratic right side normally needs ~y_p=ax^2+bx+c~ if no trial term belongs to the CF. Its derivatives are ~2ax+b~ and ~2a~. Compare descending powers, using zero for every absent coefficient. A quick substitution can check all three equations at once.",
  ["A pure square on the right","For ~y''+2y'+y=x^2~, the trial gives ~ax^2+(4a+b)x+2a+2b+c~. Matching gives ~a=1~, ~b=-4~ and ~c=6~. The repeated root ~-1~ gives the full solution ~y=(A+Bx)e^{-x}+x^2-4x+6~. Differentiating the polynomial twice gives 2, so the constant terms sum to ~2-8+6=0~."]);
ask("Start at the highest degree","For ~y''-y'+4y=6x^2+x~, write ~y_p=ax^2+bx+c~. Find a.",
  c,start(2,0),"3/2","Only the term ~4y~ contributes a square.",
  "Matching the quadratic coefficients gives ~4a=6~.",
  "Therefore ~a=3/2~. The lower terms are determined separately.");
ask("Match a zero linear term","A PI for ~y''+3y'+2y=4x^2~ is ~2x^2+bx+c~. Find b.",
  c,start(4,0),-6,"Include the x term from the derivative.",
  "The derivative contributes ~3(4x+b)~, while twice the trial contributes ~2bx~ to the linear term.",
  "Thus ~12+2b=0~, giving ~b=-6~.");
ask("Finish a comparison","For ~y''+3y'+2y=4x^2~, a PI is ~2x^2-6x+c~. Find c.",
  c,start(0,1),7,"Use the second derivative in the constant comparison.",
  "The constant contribution is ~4+3(-6)+2c~.",
  "This must equal zero, so ~2c=14~ and ~c=7~.");
ask("Include the linear forcing","Find a, b and c in a PI ~ax^2+bx+c~ of ~y''+y=3x^2-2x+1~.",
  c,start(3,0),[3,-2,-5],"The only derivative term is ~2a~.",
  "Matching gives ~a=3~ and ~b=-2~.",
  "The constant equation ~2a+c=1~ gives ~c=1-6=-5~.","ordered");
ask("A first-order quadratic trial","Find a, b and c in ~y_p=ax^2+bx+c~ for ~y'+2y=2x^2+6x~.",
  c,start(7,1),[1,2,-1],"Group ~2ax+b+2(ax^2+bx+c)~ by powers of x.",
  "We have ~2a=2~ and ~2a+2b=6~, giving ~a=1,b=2~.",
  "The constant equation ~b+2c=0~ gives ~c=-1~.","ordered");

section("Factor out the exponential",undefined,10,[16,17,19],
  "In ~ay''+by'+cy=Ke^{rx}~, substitute ~y_p=pe^{rx}~. Every term contains ~e^{rx}~, giving ~p(ar^2+br+c)=K~. Evaluate the auxiliary polynomial at the forcing rate r before dividing. If it vanishes, this trial already lies in the CF and must be changed.",
  ["Compare two rates","For ~y''+3y'+2y=12e^x~, take ~y_p=pe^x~. The coefficient equation is ~(1+3+2)p=12~, giving ~p=2~. The complementary roots are ~-1,-2~. Therefore ~y=Ae^{-x}+Be^{-2x}+2e^x~. The growing term has a prescribed coefficient even though both decaying terms are adjustable."]);
ask("Use the correct rate","For ~y''+4y'+3y=15e^{2x}~, find p in ~y_p=pe^{2x}~.",
  d,start(2,0),1,"Evaluate the auxiliary polynomial at 2.",
  "The coefficient multiplying p is ~2^2+4(2)+3=15~.",
  "Thus ~15p=15~ and ~p=1~.");
ask("Keep a negative exponent","For ~y''-3y'+2y=18e^{-x}~, find p if ~y_p=pe^{-x}~.",
  d,start(1,1),3,"The first derivative changes sign and the second restores it.",
  "The coefficient is ~(-1)^2-3(-1)+2=6~.",
  "Solving ~6p=18~ gives ~p=3~.");
ask("A first-order exponential","For ~3y'+2y=5e^{-2x}~, find p in ~y_p=pe^{-2x}~.",
  d,start(3,0),"-5/4","A first-order trial has a linear multiplier.",
  "Substitution gives ~[3(-2)+2]p=5~.",
  "Thus ~-4p=5~, giving ~p=-5/4~.");
ask("Detect a failed trial","Why can no ~pe^{2x}~ solve ~y''-3y'+2y=e^{2x}~?",
  d,start(5,0),"The trial solves the homogeneous equation","Substitute the proposed trial before dividing.",
  "Its coefficient is ~p(4-6+2)=0~ for every p.",
  "The left side vanishes, so the trial is homogeneous and cannot supply the forcing.",["The exponent is positive","The trial solves the homogeneous equation","The second derivative is zero"]);
ask("Check a scaled leading term","Find p in a PI ~pe^{3x}~ for ~2y''-5y'+y=10e^{3x}~.",
  d,start(4,1),"5/2","Keep the coefficient of the second derivative.",
  "The multiplier is ~2(9)-5(3)+1=4~.",
  "Hence ~p=10/4=5/2~.");

section("Build a sum of particular integrals",undefined,12,[21,22,24,26],
  "A sum on the right can be split into simpler forcings. Find a PI for each and add the results by linearity. Include the CF only once in the general solution. When checking, the homogeneous terms should cancel and each forcing term should reappear with the correct coefficient.",
  ["A polynomial and an exponential","Solve ~y''+4y=8x+5e^x~. The term ~2x~ supplies ~8x~. The trial ~pe^x~ gives ~5pe^x~, so ~p=1~. The auxiliary roots are ~\\pm2i~. Thus ~y=A\\cos2x+B\\sin2x+2x+e^x~. A change to A or B changes the starting data while leaving the right side fixed."]);
ask("Combine two responses","For ~y''+4y=12+10e^x~, find a and b if ~y_p=a+be^x~.",
  e,start(4,0),[3,2],"Compare the constant and the exponential separately.",
  "Substitution gives ~4a+5be^x~.",
  "Equating coefficients gives ~a=12/4=3~ and ~b=10/5=2~.","ordered");
ask("A line and a decaying input","Find a, b and c in ~y_p=ax+b+ce^{-x}~ for ~y'+2y=6x+1+4e^{-x}~.",
  e,start(2,0),[3,-1,4],"The derivative acts on the line and the exponential.",
  "Compare ~2ax+(a+2b)+ce^{-x}~ with the given forcing.",
  "Thus ~a=3~, ~3+2b=1~ gives ~b=-1~, and ~c=4~.","ordered");
ask("A fixed term or a free one?","The general solution is ~y=Ae^{-x}+Be^{-2x}+2e^x~ for ~y''+3y'+2y=12e^x~. What coefficient of ~e^x~ is common to every solution?",
  e,start(5,1),2,"Identify the rate which is absent from the CF.",
  "Rates ~-1~ and ~-2~ give the adjustable terms.",
  "Only the PI contributes to the rate 1, so its coefficient is fixed at 2.");
ask("Check a proposed PI","For ~y_p=x^2+2e^{2x}~, write ~y_p''+y_p=x^2+a+be^{2x}~. Give a and b.",
  e,start(1,1),[2,10],"Differentiate twice, retaining both factors of 2.",
  "The second derivative is ~2+8e^{2x}~.",
  "Adding the original trial gives ~x^2+2+10e^{2x}~, so the pair is ~2,10~.","ordered");
ask("Choose the complete solution","Which expression is the general solution of ~y'+y=2x+3e^{2x}~?",
  e,start(6,0),"~Ce^{-x}+2x-2+e^{2x}~","Find the rate for zero forcing and check the PI.",
  "The homogeneous rate is ~-1~. The line ~2x-2~ contributes ~2x~, and ~e^{2x}~ contributes ~3e^{2x}~.",
  "Only the first expression has this PI and the complete homogeneous term.",["~Ce^{-x}+2x-2+e^{2x}~","~Ce^x+2x-2+e^{2x}~","~2x-2+e^{2x}~"]);
ask("Compare the starting heights","Two solutions of ~y''+4y=8x+5e^x~ differ by ~3\\cos2x-2\\sin2x~. Give the value and derivative of this difference at zero in that order.",
  e,start(0,1),[3,-4],"Differentiate the difference before evaluating.",
  "The value at zero is ~3(1)-2(0)=3~.",
  "Its derivative is ~-6\\sin2x-4\\cos2x~, which gives ~-4~ at zero.","ordered");
ask("Fit one condition after adding the CF","For ~y'+y=2x+3e^{2x}~, take ~y=Ce^{-x}+2x-2+e^{2x}~. Find C if ~y(0)=4~.",
  e,start(3,0),5,"Evaluate the entire solution at zero.",
  "At zero ~y=C-2+1=C-1~.",
  "Thus ~C-1=4~ and ~C=5~.");

section("Present and check the general solution",undefined,7,[28,29,30],
  "Write the auxiliary equation and CF, justify the form of the trial, substitute to obtain its coefficients, then combine the two parts. A PI is one convenient response. A particular solution selected by initial conditions usually also includes some of the homogeneous terms.",
  ["A complete first-order example","Solve ~y'-2y=4x+3e^x~. The CF is ~Ce^{2x}~. Try ~ax+b+pe^x~. The left side is ~-2ax+(a-2b)-pe^x~, so ~a=-2,b=-1,p=-3~. Hence ~y=Ce^{2x}-2x-1-3e^x~. Differentiation gives ~2Ce^{2x}-2-3e^x~. Subtracting twice y recovers ~4x+3e^x~."]);
ask("Exit · A complete line","Determine a and b if ~y_p=ax+b~ satisfies ~y''+y'+3y=6x-4~.",
  b,start(2,0),[2,-2],"Compare the coefficients of x and 1.",
  "The trial gives ~3ax+a+3b~, so ~3a=6~ and ~a=2~.",
  "Then ~2+3b=-4~, giving ~b=-2~.","ordered");
ask("Exit · Select the exponential coefficient","For ~y''+2y'+5y=20e^{-x}~, find the coefficient of ~e^{-x}~ in a PI of that form.",
  d,start(3,1),5,"Substitute rate ~-1~ into the auxiliary polynomial.",
  "The multiplier is ~1-2+5=4~.",
  "Dividing 20 by 4 gives 5.");
ask("Exit · Restore all lower powers","For ~y''+y'+y=2x^2~, find the coefficients a, b and c of the PI ~ax^2+bx+c~.",
  c,start(1,0),[2,-4,0],"Include the constant in the trial even if its value turns out to be zero.",
  "Matching gives ~a=2~ and ~2a+b=0~, so ~b=-4~.",
  "The constant comparison is ~2a+b+c=0~, giving ~c=0~.","ordered");

export const fp2PolynomialExponentialPIDeck=assemble(advancedLessons.find(l=>l.id==="fp2PolynomialExponentialPI")!,groups,cards,{model:a,seed:start(0,0)},{
  hook:"What can change between two solutions when the right side of their differential equation is fixed?",
  objective:"Select complete polynomial and exponential trials, determine their coefficients and explain why the complementary function gives all remaining freedom.",
  success:"I can match coefficients, detect a homogeneous trial and verify a general solution by substitution.",
  codes:"9231 Further Pure Mathematics 2 · Differential equations · 2.6",
  homework:"Find the complete solution of ~y''+3y'+2y=2x^2+6e^x~. Check the PI by substitution. Find the member with ~y(0)=0~ and ~y'(0)=1~.",
  examples,notes:[
    ["Linearity","The difference of any two solutions to the same forcing is homogeneous."],
    ["Polynomial","Keep every power down to the constant."],
    ["Exponential","Test the forcing rate in the auxiliary polynomial."],
    ["Combination","Add particular integrals and include the CF once."],
    ["Conditions","Apply the data to the complete solution."]
  ]
});
