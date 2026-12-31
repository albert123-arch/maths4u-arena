import {advancedLessons} from "./public-advanced-lessons";
import type {FP2ComplementaryFunctionsModel} from "./public-fp2-complementary-functions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2ComplementaryFunctionsModel>();
const a="fp2ComplementaryFunctionsFirst",b="fp2ComplementaryFunctionsDistinct",c="fp2ComplementaryFunctionsRepeated",d="fp2ComplementaryFunctionsConjugate",e="fp2ComplementaryFunctionsConstruct";
const start=(...v:number[])=>[...v,0];

section("Find the homogeneous equation",undefined,10,[1,2,4],
  "For a linear differential equation, replace the forcing term on the right by zero. The general solution of this homogeneous equation is the complementary function, written ~y_c~. With constant coefficients, try ~y=e^{mx}~ since differentiation preserves the exponential factor. Each independent solution contributes one arbitrary constant.",
  ["Start with one derivative","In ~2y'+y=7x~ the homogeneous equation is ~2y'+y=0~. Substituting ~y=e^{mx}~ gives ~(2m+1)e^{mx}=0~. The exponential never vanishes, so ~m=-1/2~ and ~y_c=Ae^{-x/2}~. It satisfies the equation with zero right side. A separate particular integral must account for ~7x~."]);
ask("Remove the forcing","Which homogeneous equation is associated with ~3y'-5y=2e^x~?",
  a,start(2,0),"~3y'-5y=0~","Keep the terms involving y and its derivative.",
  "Only the external term ~2e^x~ is replaced by zero.",
  "The remaining equation is ~3y'-5y=0~.",["~3y'=2e^x~","~3y'-5y=0~","~3y'+5y=0~"]);
ask("Derive a first-order rate","For ~4y'+3y=0~, find m in a non-zero solution ~y=Ae^{mx}~.",
  a,start(4,0),"-3/4","Substitute and divide by the common exponential factor.",
  "The remaining equation is ~4m+3=0~.",
  "Solving gives ~m=-3/4~.");
ask("Read the initial gradient","A curve satisfies ~2y'+y=0~ and ~y(0)=-2~. Find ~y'(0)~.",
  a,start(0,1),1,"Use the equation at zero.",
  "At zero ~2y'-2=0~.",
  "Thus the initial gradient is 1, even though the height is negative.");
ask("Build the auxiliary equation","After substituting ~e^{mx}~ in ~3y''-4y'+2y=0~, give the coefficients of ~m^2,m,1~ in the polynomial left after dividing by ~e^{mx}~.",
  a,start(5,0),[3,-4,2],"One derivative introduces one factor of m.",
  "The substituted expression is ~(3m^2-4m+2)e^{mx}~.",
  "Division leaves coefficients ~3,-4,2~ in descending order.","ordered");
ask("Count the parameters","How many independent arbitrary constants belong in the complementary function of ~y''+6y'+8y=5~?",
  a,start(7,1),2,"The order of the homogeneous equation controls the count.",
  "The auxiliary polynomial is ~(m+2)(m+4)~.",
  "Two independent exponentials occur, one for each root. There are two constants.");

section("Use distinct real roots",undefined,10,[6,7,9,10],
  "For ~ay''+by'+cy=0~, the trial ~e^{mx}~ gives ~am^2+bm+c=0~. Distinct real roots r and s give ~y_c=Ae^{rx}+Be^{sx}~. Linearity lets us add solutions. Their ratio ~e^{(r-s)x}~ varies with x, so one cannot be a constant multiple of the other.",
  ["A growing and a decaying term","The equation ~y''+y'-2y=0~ gives ~(m-1)(m+2)=0~, so ~y=Ae^x+Be^{-2x}~. For ~A=B=1~ the derivative is ~e^x-2e^{-2x}~, which vanishes at ~x=(\\ln2)/3~. With ~A=0~ and ~B=1~ the curve always decreases. The same equation allows both behaviours."]);
ask("Factor a quadratic","Find the auxiliary roots of ~y''+2y'-15y=0~ in increasing order.",
  b,start(3,0),[-5,3],"Seek two numbers with product ~-15~ and sum 2.",
  "The polynomial is ~m^2+2m-15=(m+5)(m-3)~.",
  "The roots are ~-5~ and 3 in that order.","ordered");
ask("Keep the leading coefficient","For ~2y''-5y'+2y=0~, give the two exponential rates in increasing order.",
  b,start(4,0),["1/2",2],"Factor the quadratic without dropping the 2.",
  "The auxiliary polynomial is ~(2m-1)(m-2)~.",
  "Solving each factor gives ~1/2~ and 2.","ordered");
ask("Choose the complete family","Which is the full complementary function for ~y''-3y'-4y=x~?",
  b,start(5,1),"~Ae^{-x}+Be^{4x}~","Set the right side to zero, then factor.",
  "The auxiliary equation is ~(m+1)(m-4)=0~.",
  "The complete family includes both independent terms ~Ae^{-x}+Be^{4x}~.",["~Ae^{4x}~","~Ae^{-4x}+Be^x~","~Ae^{-x}+Be^{4x}~"]);
ask("Recover the equation","The complementary function is ~Ae^{-3x}+Be^{2x}~. Find p and q in ~y''+py'+qy=0~.",
  b,start(6,0),[1,-6],"Rebuild a monic polynomial with the given roots.",
  "Use ~(m+3)(m-2)=m^2+m-6~.",
  "Reading the coefficients gives ~p=1,q=-6~.","ordered");
ask("Keep the solution bounded","For ~y=Ae^x+5e^{-2x}~, which A gives a bounded solution as ~x\\to\\infty~?",
  b,start(8,1),0,"Compare the two terms for large positive x.",
  "The second tends to zero. A non-zero multiple of ~e^x~ is unbounded in magnitude.",
  "Hence ~A=0~ is the only possible choice.");

section("Handle a repeated real root",undefined,11,[11,12,14,15],
  "If the auxiliary polynomial is a multiple of ~(m-r)^2~, one exponential gives only one direction. Substitute ~y=u(x)e^{rx}~ in ~y''-2ry'+r^2y=0~. Product differentiation cancels the terms in u and ~u'~, leaving ~u''e^{rx}=0~. Thus ~u=A+Bx~ and ~y_c=(A+Bx)e^{rx}~.",
  ["Recover a second independent term","For ~y''+2y'+y=0~, the root is ~-1~ twice. Thus ~y=(A+Bx)e^{-x}~ and ~y'=(B-A-Bx)e^{-x}~. The curves with ~A=1~ and ~B=0,2~ start at the same height but with slopes ~-1~ and 1. With ~B=2~, the derivative vanishes at ~x=1/2~."]);
ask("Identify the repeated value","For ~y''-8y'+16y=0~, find the repeated auxiliary root.",
  c,start(1,0),4,"Write the polynomial as a square.",
  "We have ~m^2-8m+16=(m-4)^2~.",
  "It vanishes twice at ~m=4~.");
ask("Supply an independent term","For ~y''+6y'+9y=0~, one solution is ~e^{-3x}~. Which choice gives a second independent solution?",
  c,start(2,0),"~xe^{-3x}~","Decide whether the ratio to the known solution is constant.",
  "The repeated root is ~-3~. Multiplication by x gives another solution, as substitution confirms.",
  "Its ratio to ~e^{-3x}~ is x, which varies. Doubling gives a dependent solution and 3 is not a root.",["~xe^{-3x}~","~2e^{-3x}~","~e^{3x}~"]);
ask("Differentiate the second term","For ~y=xe^{-2x}~, write ~y'=(a+bx)e^{-2x}~. Give a and b.",
  c,start(3,1),[1,-2],"Differentiate both factors.",
  "The derivative is ~e^{-2x}-2xe^{-2x}~.",
  "Collecting the coefficients gives ~1,-2~.","ordered");
ask("Fit the second constant","A solution is ~y=(3+Bx)e^{-x}~ and ~y'(0)=4~. Find B.",
  c,start(4,0),7,"A derivative of the exponential contributes at zero too.",
  "The derivative at zero is ~B-3~.",
  "Hence ~B-3=4~ and ~B=7~.");
ask("Locate the peak","For ~y=(1+2x)e^{-x}~ on ~x\\ge0~, find the x-coordinate of the maximum.",
  c,start(1,1),"1/2","Determine the sign of the derivative.",
  "The derivative is ~(1-2x)e^{-x}~.",
  "The exponential is positive, so the sign changes from positive to negative at ~x=1/2~.");

section("Convert conjugate roots into real functions",undefined,10,[16,17,19],
  "For real coefficients, non-real roots come in a pair ~\\alpha\\pm i\\beta~ with ~\\beta>0~. Euler's formula gives ~e^{(\\alpha+i\\beta)x}=e^{\\alpha x}(\\cos\\beta x+i\\sin\\beta x)~. The two real components give ~y_c=e^{\\alpha x}(A\\cos\\beta x+B\\sin\\beta x)~. Use radians.",
  ["A decaying oscillation","For ~y''+y'+17y/4=0~, the auxiliary equation is ~(m+1/2)^2+4=0~. Its roots are ~-1/2\\pm2i~. Thus ~y=e^{-x/2}(A\\cos2x+B\\sin2x)~. The oscillatory factor repeats every ~\\pi~, but the full non-zero solution has a decreasing amplitude and is not periodic."]);
ask("Complete the square","Write the roots of ~m^2+6m+25=0~ as ~\\alpha\\pm i\\beta~ with ~\\beta>0~. Give ~\\alpha,\\beta~.",
  d,start(2,0),[-3,4],"Complete the square in m.",
  "The polynomial becomes ~(m+3)^2+16~.",
  "Hence ~m=-3\\pm4i~, giving ~-3,4~.","ordered");
ask("Translate roots into a family","Select the real complementary function for the auxiliary roots ~2\\pm3i~.",
  d,start(3,0),"~e^{2x}(A\\cos3x+B\\sin3x)~","Separate the real part from the magnitude of the imaginary part.",
  "The real part 2 controls the common exponential.",
  "The imaginary part supplies frequency 3 for both circular functions, giving the second expression.",["~e^{3x}(A\\cos2x+B\\sin2x)~","~e^{2x}(A\\cos3x+B\\sin3x)~","~Ae^{2x}+Be^{3x}~"]);
ask("Measure a zero spacing","For ~y=e^{-x/2}\\sin(2x)~, successive zeros are ~k\\pi~ apart. Find k.",
  d,start(4,1),"1/2","An exponential never supplies a zero here.",
  "The sine term vanishes at ~2x=n\\pi~ for integer n.",
  "Increasing n by one changes x by ~\\pi/2~, so ~k=1/2~.");
ask("Recover the initial gradient","For ~y=e^{-x}(3\\cos2x+4\\sin2x)~, find ~y'(0)~.",
  d,start(0,0),5,"Differentiate the common exponential and the bracket.",
  "The derivative of the exponential contributes ~-3~ at zero.",
  "The derivative of the bracket contributes 8, so ~y'(0)=-3+8=5~.");
ask("Rebuild a quadratic","A homogeneous equation ~y''+py'+qy=0~ has roots ~-2\\pm5i~. Give p and q.",
  d,start(5,1),[4,29],"Multiply the conjugate factors.",
  "The monic quadratic is ~(m+2)^2+25~.",
  "Expanding gives ~m^2+4m+29~, so ~p=4,q=29~.","ordered");

section("Distinguish special cases",undefined,12,[21,22,24,26],
  "A root of zero contributes ~e^{0x}=1~, so keep a constant term. A double zero contributes both 1 and x. A pure imaginary pair gives sine and cosine with no exponential growth or decay. Check the number of independent terms against the order.",
  ["Recover a constant of integration","For ~y''+2y'=0~, the roots of ~m(m+2)=0~ are 0 and ~-2~. Thus ~y=A+Be^{-2x}~. Alternatively, set ~v=y'~. Then ~v'+2v=0~ gives ~v=Ke^{-2x}~. Integrating gives ~y=A-(K/2)e^{-2x}~, the same family after renaming the coefficient."]);
ask("Keep both roots","Find the roots of the auxiliary equation for ~3y''-2y'=0~ in increasing order.",
  e,start(3,0),[0,"2/3"],"Do not divide the polynomial by m.",
  "Factor it as ~m(3m-2)=0~.",
  "The two roots are 0 and ~2/3~.","ordered");
ask("Treat a double zero","What is the general solution of ~y''=0~?",
  e,start(2,0),"~A+Bx~","Integrate the zero second derivative twice.",
  "The first derivative is an arbitrary constant B.",
  "Another integration gives ~A+Bx~, the double-root formula with root zero.",["~A~","~Ae^x+B~","~A+Bx~"]);
ask("A pure imaginary pair","For ~4y''+9y=0~, find the positive angular frequency in the complementary function.",
  e,start(1,1),"3/2","Divide by the leading coefficient.",
  "The equation gives ~m^2=-9/4~.",
  "The pair ~\\pm3i/2~ gives frequency ~3/2~.");
ask("Enforce a repeated root","Find the positive k for which ~y''+ky'+25y=0~ has a repeated root.",
  e,start(4,0),10,"Use the discriminant of the auxiliary polynomial.",
  "We need ~k^2-4(25)=0~.",
  "The two candidates are ~\\pm10~. The positive value is 10.");
ask("Restore the missing constant","Given ~y'=6e^{-2x}~ and ~y(0)=1~, write ~y=A+Be^{-2x}~. Give A and B.",
  e,start(6,1),[4,-3],"Integrate with respect to x.",
  "The exponential coefficient is ~6/(-2)=-3~.",
  "Then ~A-3=1~, so ~A=4~. The pair is ~4,-3~.","ordered");
ask("Select from behaviour","A non-zero solution tends to zero and crosses the horizontal axis infinitely often as x increases. Which auxiliary roots can produce it?",
  e,start(8,0),"~-1\\pm2i~","Decide separately about oscillation and decay.",
  "Infinitely many crossings require an oscillating factor among the three choices.",
  "A negative real part makes its amplitude decay, giving ~-1\\pm2i~.",["~-1\\pm2i~","~1\\pm2i~","~-1,-2~"]);
ask("Diagnose a dependent pair","A proposed two-parameter family is ~Ae^{3x}+B e^{3x}~. How many independent constants does it actually contain?",
  e,start(5,0),1,"Collect like functions.",
  "Both terms share the same exponential, giving ~(A+B)e^{3x}~.",
  "Only the sum can be chosen independently, so the family contains one effective constant.");

section("Test the entire complementary function",undefined,7,[28,29,30],
  "Identify the homogeneous equation, derive the polynomial, classify its roots and write the full real family. Test an unfamiliar term by differentiating twice. In a forced equation, a complementary function alone contributes zero to the left side, so a further term must supply the prescribed right side.",
  ["Verify a repeated-root family","The homogeneous part of ~y''-4y'+4y=x~ has auxiliary polynomial ~(m-2)^2~. For ~y=(A+Bx)e^{2x}~, the derivative is ~[B+2(A+Bx)]e^{2x}~ and the second derivative is ~[4B+4(A+Bx)]e^{2x}~. Substituting gives zero, confirming the complementary function. The term x still requires a particular integral."]);
ask("Exit · Factor the polynomial","For ~y''+5y'+4y=\\sin x~, give the two complementary rates in increasing order.",
  b,start(1,0),[-4,-1],"Discard the forcing only when forming the homogeneous equation.",
  "The polynomial is ~m^2+5m+4=(m+4)(m+1)~.",
  "The rates in increasing order are ~-4,-1~.","ordered");
ask("Exit · Complete the repeated case","For ~y''+10y'+25y=0~, write the full family as ~(A+Bx)e^{kx}~. Find k.",
  c,start(2,1),-5,"The two rates must coincide.",
  "The auxiliary equation is ~(m+5)^2=0~.",
  "The common value is ~-5~, so both terms share that exponential.");
ask("Exit · Read both parts","Write the complementary function for ~y''-2y'+10y=0~ as ~e^{ax}(A\\cos bx+B\\sin bx)~ with ~b>0~. Give a and b.",
  d,start(1,1),[1,3],"Complete the square before identifying the frequency.",
  "The auxiliary equation is ~(m-1)^2+9=0~, giving ~1\\pm3i~.",
  "Therefore the common exponential rate is 1 and the frequency is 3.","ordered");

export const fp2ComplementaryFunctionsDeck=assemble(advancedLessons.find(l=>l.id==="fp2ComplementaryFunctions")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Can two solutions start at the same height, have different slopes and still obey the same equation?",
  objective:"Derive auxiliary equations and construct real complementary functions for distinct, repeated and conjugate roots.",
  success:"I can justify each independent term, including the second term for a repeated root, and test the result by substitution.",
  codes:"9231 Further Pure Mathematics 2 · Differential equations · 2.6",
  homework:"Find the full complementary functions for ~y''-y'-6y=0~, ~y''+4y'+4y=0~ and ~y''+2y'+5y=0~. Verify one independent pair by substitution.",
  examples,notes:[
    ["First order","A single auxiliary root gives one arbitrary constant."],
    ["Distinct","Each distinct real rate contributes its own exponential."],
    ["Repeated","Use both ~e^{rx}~ and ~xe^{rx}~."],
    ["Conjugate","The imaginary part sets the angular frequency."],
    ["Zero","A root of zero gives a constant term."]
  ]
});
