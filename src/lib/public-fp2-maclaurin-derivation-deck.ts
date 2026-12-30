import {advancedLessons} from "./public-advanced-lessons";
import type {FP2MaclaurinDerivationModel} from "./public-fp2-maclaurin-derivation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2MaclaurinDerivationModel>();
const a="fp2MacScale",b="fp2MacEven",c="fp2MacOdd",d="fp2MacProduct",e="fp2MacError";
const start=(...v:number[])=>[...v,0];

section("Recover coefficients at zero",undefined,10,[1,2,4],
  "A Maclaurin polynomial matches the value and successive derivatives at zero. For ~P_3=a+bx+cx^2+dx^3~, substitution after differentiation gives ~a=f(0),\\ b=f'(0),\\ 2c=f''(0),\\ 6d=f'''(0)~. Divide by the factorial of each power. Here ~0!=1~ and ~3!=3\\cdot2\\cdot1=6~.",
  ["A changing inner rate","For ~f(x)=e^{2x}~ the first four entries starting with the value at zero are ~1,2,4,8~. Thus ~P_3=1+2x+2x^2+\\frac43x^3~. At ~x=1/4~ this estimates ~e^{1/2}~ by ~79/48~."]);
ask("Read the constant term","A function satisfies ~f(0)=7,\\ f'(0)=-2,\\ f''(0)=8~. Give the constant and linear coefficients in order.",
  a,start(0,0),[7,-2],"Evaluate a polynomial and its first derivative at zero.",
  "All positive powers vanish at zero, leaving the constant 7.",
  "After one differentiation only the linear coefficient survives at zero. It is ~-2~.","ordered");
ask("Undo a second derivative","If ~f''(0)=14~, what is the coefficient of ~x^2~ in its Maclaurin expansion?",
  a,start(1,0),7,"Differentiate a quadratic term twice.",
  "A term ~cx^2~ contributes ~2c~ at zero after two differentiations.",
  "Thus ~2c=14~ and ~c=7~.");
ask("Recover a derivative","The cubic term of a Maclaurin expansion is ~-5x^3/4~. Find ~f'''(0)~.",
  a,start(-1,1),"-15/2","Reverse the factorial division.",
  "The coefficient equals ~f'''(0)/6~.",
  "Multiply by 6 to obtain ~-30/4=-15/2~.");
ask("Scale an exponential","Find the coefficient of ~x^3~ for ~e^{-2x}~ by successive differentiation.",
  a,start(1,1),"-4/3","Keep the sign of every inner rate.",
  "The derivatives at zero of orders one to three are ~-2,4,-8~.",
  "The cubic coefficient is ~-8/6=-4/3~.");
ask("Match a proposed polynomial","For ~f(x)=e^{2x}~ a student writes ~1+2x+4x^2+8x^3~. Which is the first incorrect power?",
  a,start(3,1),"2","Test the first few derivative values of the proposal.",
  "The value 1 and first derivative 2 match at zero.",
  "The proposed second derivative is 8 instead of 4. The coefficient of power 2 must be ~4/2=2~.",["1","2","3","None"]);

section("Count terms separately from powers",undefined,10,[6,7,9,10],
  "For an even function with a Maclaurin expansion, odd derivatives vanish at zero. Through power three means keep every power up to three, including any zeros. Three nonzero terms can require a higher power.",
  ["A hyperbolic example","For ~f(x)=\\cosh x~, the derivatives alternate between ~\\sinh x~ and ~\\cosh x~. The values from order zero to four are ~1,0,1,0,1~. Thus ~P_3=1+x^2/2~, while three nonzero terms give ~P_4=1+x^2/2+x^4/24~."]);
ask("Count through a cubic","How many nonzero terms occur through power three for ~\\cosh x~?",
  b,start(2,0),2,"Start with the constant term.",
  "The value at zero and second derivative at zero are both 1.",
  "The other two entries vanish, leaving the two terms ~1,x^2/2~.");
ask("Find the next coefficient","Give the coefficient of ~x^4~ in the expansion of ~\\cosh x~.",
  b,start(4,1),"1/24","Follow the alternating derivatives through order four.",
  "The fourth derivative is ~\\cosh x~, giving 1 at zero.",
  "The coefficient is ~1/4!=1/24~.");
ask("A circular sign change","Give the coefficients of ~x^2,x^4~ for ~\\cos x~ in radians, in order.",
  b,start(-4,1),["-1/2","1/24"],"Write down derivatives two and four.",
  "The derivatives are ~-\\cos x~ and ~\\cos x~, taking values ~-1~ and 1 at zero.",
  "Divide by ~2!~ and ~4!~ to obtain ~-1/2,1/24~.","ordered");
ask("Scale the angle","Find the coefficient of ~x^4~ in ~\\cos(3x)~.",
  b,start(1,1),"27/8","Each differentiation introduces a factor of 3.",
  "The fourth derivative is ~81\\cos(3x)~, so its value at zero is 81.",
  "Dividing by ~24~ gives ~81/24=27/8~.");
ask("The constant disappears","What is the highest power needed for three nonzero terms of ~\\cosh x-1~?",
  b,start(-2,1),6,"The original constant term cancels.",
  "The constant and every odd coefficient vanish. The second, fourth and sixth derivatives at zero are 1.",
  "The surviving powers begin ~2,4,6~, so the highest needed is 6.");

section("Track an odd derivative cycle",undefined,11,[11,12,14,15],
  "An odd function with a Maclaurin expansion has zero constant term and zero coefficients for every even power. Check the signs of the odd derivatives. Use radians when developing trigonometric functions.",
  ["An estimate from two terms","For ~f(x)=\\sin x~, ~f'(0)=1,\\ f'''(0)=-1,\\ f^{(5)}(0)=1~. Thus ~P_5=x-x^3/6+x^5/120~. Keeping just the first two nonzero terms at ~x=1/2~ gives ~1/2-1/48=23/48~."]);
ask("Which derivative comes next?","For ~\\sin x~, which derivative at zero supplies the third nonzero term?",
  c,start(1,0),"Fifth","List the powers with nonzero coefficients.",
  "The first derivative is 1 at zero, the third is ~-1~ and the fifth is 1.",
  "The constant and even powers vanish. The fifth derivative gives the third term.",["Third","Fourth","Fifth","Sixth"]);
ask("A missing factorial","Find the coefficient of ~x^5~ in ~\\sin(2x)~.",
  c,start(3,1),"4/15","Write the fifth derivative before substituting zero.",
  "The fifth derivative is ~32\\cos(2x)~, with value 32 at zero.",
  "Divide by ~120~ to get ~4/15~.");
ask("Hyperbolic comparison","Give the coefficient of ~x^3~ in ~\\sinh x~.",
  c,start(-2,1),"1/6","Which derivative of hyperbolic sine first repeats the first derivative?",
  "The third derivative is ~\\cosh x~, so it equals 1 at zero.",
  "The coefficient is ~1/6~. It has the opposite sign from the circular sine coefficient.");
ask("Cancel the linear term","Find the first nonzero coefficient of ~\\sinh x-\\sin x~.",
  c,start(2,1),"1/3","Compare the two derivative cycles through order three.",
  "The constant and both lower derivatives of the difference vanish at zero.",
  "The third derivative there is ~1-(-1)=2~, so the coefficient is ~2/6=1/3~.");
ask("Identify a truncation","What degree is the Maclaurin polynomial for ~\\sin x~ when terms through ~x^4~ are retained?",
  c,start(2,0),3,"Distinguish the permitted powers from nonzero ones.",
  "Through power four the polynomial is ~x-x^3/6~.",
  "The fourth coefficient vanishes, so the actual degree is 3.");

section("Differentiate the whole product",undefined,10,[16,17,19],
  "Differentiate before setting x to zero. Terms containing x may contribute constants at the next step. Record successive derivatives in a column, then divide their values at zero by the corresponding factorials.",
  ["A linear factor","With ~f=(1+x)e^x~, successive derivatives are ~(2+x)e^x,(3+x)e^x,(4+x)e^x~. The first four coefficients are ~1,2,3/2,2/3~. A further differentiation gives the fourth-power coefficient ~5/24~."]);
ask("Find the first two rates","For ~f(x)=(2+x)e^x~, give ~f'(0),f''(0)~ in order.",
  d,start(0,0),[3,4],"Retain the product through both steps.",
  "The first derivative is ~(3+x)e^x~, followed by ~(4+x)e^x~.",
  "At zero these become ~3,4~.","ordered");
ask("A product with cancellation","Find the coefficient of ~x^3~ in ~(1-x)e^x~.",
  d,start(2,0),"-1/3","Keep the zero first derivative in the table.",
  "The first three derivatives are ~-xe^x,-(1+x)e^x,-(2+x)e^x~.",
  "The third value is ~-2~, giving ~-2/6=-1/3~.");
ask("Read a fourth derivative","Find ~f^{(4)}(0)~ if ~f(x)=(1+x)e^x~.",
  d,start(-3,1),5,"This question asks for a derivative, so check what to do with the factorial.",
  "Successive differentiation gives factors ~2+x,3+x,4+x,5+x~ multiplying ~e^x~.",
  "The last value at zero is 5. Division by 24 would give a coefficient.");
ask("Multiply by a vanishing factor","Find the cubic coefficient of ~x\\cos x~.",
  d,start(1,1),"-1/2","Apply the product rule until the third derivative.",
  "The first derivative is ~\\cos x-x\\sin x~. The second is ~-2\\sin x-x\\cos x~.",
  "The third is ~-3\\cos x+x\\sin x~, giving ~-3/6=-1/2~ for the coefficient.");
ask("Determine a parameter","Choose a so the coefficient of ~x^2~ in ~(1+ax)e^x~ is zero.",
  d,start(4,0),"-1/2","Set the second derivative at zero to zero.",
  "The derivatives have factors ~1+a+ax~ and ~1+2a+ax~ multiplying ~e^x~.",
  "Thus ~1+2a=0~, giving ~a=-1/2~.");

section("Test a local estimate",undefined,12,[21,22,24,26],
  "Write equality for the finite polynomial and an approximation sign when replacing the function by it. Compare absolute errors using unrounded values. Matching more derivatives at zero does not promise equal accuracy on opposite sides.",
  ["A logarithm near zero","For ~f(x)=\\ln(1+x)~, successive derivatives are ~(1+x)^{-1},-(1+x)^{-2},2(1+x)^{-3}~. Thus ~P_3=x-x^2/2+x^3/3~. At ~x=1/5~ this gives ~137/750~ as an estimate for ~\\ln(6/5)~."]);
ask("Start the logarithmic table","For ~f(x)=\\ln(1+x)~, give ~f(0),f'(0),f''(0)~ in order.",
  e,start(0,0),[0,1,-1],"Differentiate the logarithm twice.",
  "The value is ~\\ln1=0~. The derivatives are ~1/(1+x)~ and ~-1/(1+x)^2~.",
  "The entries are ~0,1,-1~.","ordered");
ask("Build a cubic estimate","Use ~P_3=x-x^2/2+x^3/3~ for ~\\ln(1+x)~ to estimate ~\\ln(11/10)~. Give the exact polynomial value.",
  e,start(1,1),"143/1500","Set the inside of the logarithm equal to ~11/10~.",
  "Then ~x=1/10~ and ~P_3=1/10-1/200+1/3000~.",
  "Combining gives ~286/3000=143/1500~.");
ask("Work on the other side","Use ~P_3=x-x^2/2+x^3/3~ to estimate ~\\ln(4/5)~. Give the exact polynomial value.",
  e,start(-1,1),"-167/750","Use a negative input.",
  "Take ~x=-1/5~. All three contributions are negative.",
  "Their sum is ~-1/5-1/50-1/375=-167/750~.");
ask("Compare two errors","For ~\\ln(1+x)~ at ~x=0.4~, which estimate has smaller absolute error?",
  e,start(2,1),"~x-x^2/2+x^3/3~","Compare each value with ~\\ln1.4\\approx0.336472~.",
  "The estimates are ~0.32~ and approximately ~0.341333~.",
  "The errors are about ~0.016472~ and ~0.004861~, so the cubic is closer.",["~x-x^2/2~","~x-x^2/2+x^3/3~","The errors are equal","Both are exact"]);
ask("Check the original domain","May a polynomial value at ~x=-1~ estimate a real value of ~\\ln(1+x)~ there?",
  e,start(-4,1),"No because the logarithm has no real value there","Check the argument before approximating.",
  "At this input the argument is zero.",
  "The real logarithm requires a positive argument. There is no real target value to estimate.",["Yes for sufficiently high degree","No because the logarithm has no real value there","Yes because the polynomial is finite","Yes because the input is negative"]);
ask("Distinguish a polynomial from a function","For ~\\ln(1+x)~ near zero, which statement is exact?",
  e,start(3,0),"~P_2(x)=x-x^2/2~","Use the definition of a Maclaurin polynomial.",
  "The first two derivatives at zero are 1 and ~-1~ and the value is zero.",
  "Hence ~P_2=x-x^2/2~ exactly. The logarithm has a further nonzero cubic coefficient ~1/3~.",["~P_2(x)=x-x^2/2~","~\\ln(1+x)=x-x^2/2~ throughout a neighbourhood","~\\ln(1+x)=x~ for every positive x","The cubic coefficient is zero"]);
ask("Extend by one derivative","Calculate the coefficient of ~x^4~ in ~\\ln(1+x)~.",
  e,start(-3,1),"-1/4","Differentiate the third derivative once more.",
  "The derivative of ~2(1+x)^{-3}~ is ~-6(1+x)^{-4}~.",
  "At zero this gives ~-6~, hence the coefficient is ~-6/24=-1/4~.");

section("Exit check",undefined,7,[28,29,30],
  "Separate derivative values from coefficients, count nonzero powers and substitute the intended small input only after deriving the polynomial.",
  ["A square root","For ~f(x)=\\sqrt{1+x}~, ~f(0)=1,\\ f'(0)=1/2,\\ f''(0)=-1/4~. Thus ~P_2=1+x/2-x^2/8~ and ~\\sqrt{1.04}\\approx1.0198~."]);
ask("Exit · a derivative from a coefficient","A Maclaurin expansion begins ~2-x+3x^2-4x^3~. Find ~f'''(0)~.",
  a,start(-1,1),-24,"Undo the third factorial.",
  "The cubic coefficient equals ~f'''(0)/6~.",
  "The derivative is ~-4\\cdot6=-24~.");
ask("Exit · an even expansion","Find the fourth-power coefficient in ~\\cosh(2x)-1~.",
  b,start(4,1),"2/3","The subtracted constant affects only the first entry.",
  "The fourth derivative is ~16\\cosh(2x)~.",
  "Its value at zero divided by ~24~ is ~16/24=2/3~.");
ask("Exit · estimate a product","Use the quadratic Maclaurin polynomial of ~(1+x)e^x~ at ~x=1/5~. Give the exact polynomial value.",
  d,start(1,0),"73/50","Construct the polynomial from three entries.",
  "The entries ~1,2,3~ give ~P_2=1+2x+3x^2/2~.",
  "At ~1/5~ this is ~1+2/5+3/50=73/50~.");

export const fp2MaclaurinDerivationDeck=assemble(advancedLessons.find(l=>l.id==="fp2MaclaurinDerivation")!,groups,cards,{model:a,seed:start(0,0)},{
  hook:"Why can a polynomial through the cubic power contain just two nonzero terms?",
  objective:"Construct Maclaurin polynomials from derivatives at zero, count the requested terms and use them for local estimates.",
  success:"I can explain each factorial, justify omitted powers and compare an estimate with the function.",
  codes:"9231 Further Pure Mathematics 2 · 2.3 Differentiation · Maclaurin polynomials",
  homework:"Find the first three nonzero terms of ~\\cos(2x)-1~. Derive the cubic polynomial for ~(2-x)e^x~. Use the quadratic polynomial for ~\\sqrt{1+x}~ to estimate ~\\sqrt{0.96}~.",
  examples,notes:[
    ["Value","~0!=1~. Start with ~f(0)~."],
    ["Coefficient","Divide the derivative of order n at zero by ~n!~."],
    ["Zeros","A zero coefficient keeps its place in the derivative table."],
    ["Terms","Count only nonzero powers when asked for a number of nonzero terms, including the constant if present."],
    ["Estimate","State the input and order, then distinguish the polynomial value from the estimated function value."]
  ]
});
