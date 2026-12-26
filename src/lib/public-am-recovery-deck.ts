import {additionalLessons} from "./public-additional-lessons";
import type {AmRecoveryModel} from "./public-am-recovery-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmRecoveryModel>();
const power="amPowerRecovery",growth="amGrowthRecovery",square="amSquareRecovery",exp="amExpRecovery",cube="amCubeRecovery";
const line=(a:number,b:number,h:number,k:number,t:number)=>[a,b,h,k,t,0];
const plot=(a:number,b:number,h:number,k:number,t:number,option=0)=>[a,b,h,k,t,option,0];

section("Read the transformed line first",undefined,9,[1,2,4,5],
  "Read the horizontal expression as X and the vertical one as Y. Use the plotted coordinates to calculate ~m=(Y_2-Y_1)/(X_2-X_1)~ and ~c=Y_1-mX_1~. Write ~Y=mX+c~ before replacing either axis variable. The last step is to recover the original relation.",
  ["What do the numbers on the axes mean?","On axes ~X=x^3~ and ~Y=y^2~, the line passes through ~(-1,8)~ and ~(2,2)~. The gradient is ~-6/3=-2~ and ~8=-2(-1)+c~ gives ~c=6~. Hence ~Y=-2X+6~ and ~y^2=6-2x^3~. At the second point ~x^3=2~ and ~y^2=2~. Neither original coordinate is 2."]);
ask("Rise, run and intercept","A graph of ~Y=y^3~ against ~X=\\ln x~ passes through ~(-2,1)~ and ~(4,10)~. Find m, then c, in ~Y=mX+c~.",cube,line(-2,1,4,10,0),["3/2",4],
  "Work in the plotted coordinates. Do not take a further logarithm of the horizontal readings.","The rise is ~10-1=9~ and the run is ~4-(-2)=6~, so ~m=9/6=3/2~.",
  "Substitute the first point to obtain ~1=\\frac32(-2)+c~, giving ~c=4~. The original equation is ~y^3=\\frac32\\ln x+4~.","ordered");
ask("Substitute both labels","The plot of ~Y=y^2~ against ~X=x^3~ passes through ~(-2,9)~ and ~(2,1)~. Which original equation follows?",square,plot(-2,9,2,1,0),"~y^2=5-2x^3~",
  "Use the horizontal changes for the denominator of the gradient. Then put the powers back in their correct places.","The gradient is ~(1-9)/(2+2)=-2~. From ~1=-2(2)+c~ we get ~c=5~.",
  "The line ~Y=5-2X~ gives ~y^2=5-2x^3~. At ~X=-2~ it yields ~Y=9~.",
  ["~y=5-2x~","~y^3=5-2x^2~","~y^2=5-2x^3~","~y^2=2x^3-5~"]);
ask("Read the coefficient of a square","A line through ~(1,5)~ and ~(4,11)~ uses ~X=x^2~ and ~Y=e^{2y}~. Give A then B in ~e^{2y}=Ax^2+B~.",exp,line(1,5,4,11,0),[2,3],
  "Identify which constant multiplies X. The other constant is the line intercept.","The slope is ~(11-5)/(4-1)=2~. Substitution gives ~5=2(1)+B~, so ~B=3~.",
  "This gives ~Y=2X+3~ and hence ~e^{2y}=2x^2+3~. The coefficients are 2 and 3.","ordered");
ask("Where is the original input one?","The line through ~(-3,-4)~ and ~(3,8)~ uses ~X=\\ln x~ and ~Y=y^3~. Find the value of ~y^3~ when ~x=1~.",cube,line(-3,-4,3,8,0),2,
  "Convert x to X first. The question asks for a cube, so keep the vertical reading.","The slope is ~12/6=2~. Using the second point gives ~8=6+c~, so ~Y=2X+2~.",
  "Since ~\\ln1=0~, the point is at the line intercept. Thus ~y^3=2~.");
ask("Check whether a model is possible","On axes ~X=\\ln x~ and ~Y=y^3~, two reported points are ~(2,3)~ and ~(2,6)~. Can they both lie on ~Y=mX+c~ for finite m?",cube,line(2,3,2,6,2),"No. The same X would have two different Y values.",
  "Compare the horizontal coordinates before dividing.","The rise is 3 and the run is zero. A vertical line passes through both points, but its gradient is undefined.",
  "Substitution would require ~2m+c=3~ and ~2m+c=6~ simultaneously. No finite m and c can satisfy both.",
  ["Yes. Take m = 0.","Yes. Take m = 3.","No. The same X would have two different Y values.","No. A logarithm cannot equal 2."]);

section("Recover a power law",undefined,11,[6,7,8,10],
  "On axes ~X=\\log_b x~ and ~Y=\\log_b y~, the equation ~Y=mX+c~ gives ~\\log_b y=\\log_b(x^m)+c~. Therefore ~y=b^c x^m~ for ~x>0~. The multiplier is found by raising the log base to the intercept. We use ~\\lg~ for base 10 and ~\\ln~ for base e.",
  ["Recover a multiplier without a calculator","Let ~X=\\log_2 x~ and ~Y=\\log_2 y~. Points ~(-1,1)~ and ~(1,7)~ give ~m=6/2=3~ and ~c=4~. Hence ~\\log_2 y=3\\log_2 x+4~ and ~y=16x^3~. At ~X=1~, the input is 2 and the output is 128, giving ~Y=7~."]);
ask("Decode the base-10 intercept","A plot of ~\\lg y~ against ~\\lg x~ passes through ~(-1,-1)~ and ~(1,3)~. The model is ~y=Ax^n~. Find A, then n.",power,plot(-1,-1,1,3,0),[10,2],
  "The intercept measures the logarithm of A. The slope is the exponent itself.","The gradient is ~4/2=2~. From ~3=2(1)+c~ we get ~c=1~.",
  "Thus ~\\lg y=2\\lg x+1~. Raising 10 to both sides gives ~y=10x^2~, so ~A=10~ and ~n=2~.","ordered");
ask("Recover an inverse power","The line on axes ~X=\\log_2 x~ and ~Y=\\log_2 y~ contains ~(-1,5)~ and ~(2,-1)~. Choose the original rule for ~x>0~.",power,plot(-1,5,2,-1,0,2),"~y=8/x^2~",
  "A negative gradient means a negative power. Restore the intercept using base 2.","The gradient is ~(-1-5)/(2+1)=-2~. Since ~5=-2(-1)+c~, the intercept is 3.",
  "We obtain ~\\log_2 y=-2\\log_2 x+3~, giving ~y=2^3x^{-2}=8/x^2~.",
  ["~y=3/x^2~","~y=8/x^2~","~y=8x^2~","~y=8(1/4)^x~"]);
ask("A negative log intercept","A graph of ~\\ln y~ against ~\\ln x~ contains ~(0,-1)~ and ~(4,1)~. Which expression gives y in terms of x?",power,plot(0,-1,4,1,2,1),"~y=\\sqrt{x}/e~",
  "A negative intercept gives a positive multiplier less than one.","The slope is ~(1+1)/4=1/2~. The vertical intercept is −1. Thus ~\\ln y=\\frac12\\ln x-1~.",
  "Exponentiating yields ~y=e^{-1}x^{1/2}=\\sqrt{x}/e~. In particular y is positive.",
  ["~y=-\\sqrt{x}~","~y=e\\sqrt{x}~","~y=\\sqrt{x}/e~","~y=e^{x/2-1}~"]);
ask("Find where the output is one","The line through ~(1,1)~ and ~(3,-1)~ is drawn using ~X=\\lg x~ and ~Y=\\lg y~. Find the original x when ~y=1~.",power,plot(1,1,3,-1,2),100,
  "The required original output corresponds to a transformed height of zero.","The gradient is −1 and the intercept is 2. Thus ~\\lg y=2-\\lg x~.",
  "Set ~\\lg y=0~ to obtain ~\\lg x=2~. Hence ~x=10^2=100~, which agrees with ~y=100/x~.");
ask("A fractional exponent","A plot of ~\\log_2 y~ against ~\\log_2 x~ passes through ~(0,-2)~ and ~(2,1)~. Use its equation to calculate y when ~x=16~.",power,plot(0,-2,2,1,4,2),16,
  "Find the gradient and use the actual horizontal coordinate for an input of 16.","The line is ~Y=\\frac32X-2~. At ~x=16~, we have ~X=4~, so ~Y=6-2=4~.",
  "The original output is ~y=2^4=16~. The recovered model ~y=x^{3/2}/4~ gives the same value.");
ask("Restore a point on the vertical axis","The axes are ~X=\\ln x~ and ~Y=\\ln y~. Which original pair gives the line intercept ~(0,2)~?",power,plot(0,2,3,-1,0,1),"~(1,e^2)~",
  "Use the inverse of the natural logarithm on each coordinate.","We have ~\\ln x=0~ and ~\\ln y=2~.",
  "Thus ~x=e^0=1~ and ~y=e^2~. The point is ~(1,e^2)~.",
  ["~(0,2)~","~(0,e^2)~","~(1,2)~","~(1,e^2)~"]);

section("Recover an exponential model",undefined,11,[12,13,15],
  "When ~X=x~ and ~Y=\\log_b y~, the horizontal reading stays unchanged. From ~\\log_b y=mx+c~ we get ~y=b^c(b^m)^x~. In a model ~y=Ar^x~, the starting value is ~A=b^c~ and the factor for each unit step is ~r=b^m~.",
  ["Check the factor using two outputs","A graph of ~\\log_2 y~ against x passes through ~(0,5)~ and ~(2,3)~. Its equation is ~Y=-X+5~. Hence ~y=32(1/2)^x~. The readings at successive inputs 0, 1 and 2 are 32, 16 and 8. Each is half the previous one."]);
ask("Find the initial amount and growth factor","On axes ~X=x~ and ~Y=\\log_2 y~, the points ~(-1,1)~ and ~(2,7)~ lie on a line. Find A, then r, in ~y=Ar^x~.",growth,plot(-1,1,2,7,0,2),[8,4],
  "Raise 2 to the intercept to get A and to the gradient to get r.","The gradient is ~6/3=2~. Using ~1=2(-1)+c~ gives ~c=3~.",
  "Therefore ~y=2^{2x+3}=8\\times4^x~. The initial amount is 8 and the factor is 4.","ordered");
ask("A decaying reading","A plot of ~\\lg y~ against x passes through ~(0,2)~ and ~(3,-1)~. Find the starting value and the multiplier per unit step, in that order.",growth,plot(0,2,3,-1,1),[100,"1/10"],
  "The gradient is the logarithm of the multiplier. The multiplier must still be positive.","The slope is ~(-1-2)/3=-1~ and the intercept is 2. The equation is ~\\lg y=2-x~.",
  "So ~y=10^2(10^{-1})^x=100(1/10)^x~. The reading starts at 100 and is divided by 10 at each step.","ordered");
ask("Keep the exponent together","A graph of ~\\ln y~ against x goes through ~(-1,2)~ and ~(3,0)~. Choose its original equation.",growth,plot(-1,2,3,0,0,1),"~y=e^{(3-x)/2}~",
  "Find the natural logarithm of y as one linear expression.","The gradient is ~-2/4=-1/2~. Substitution of ~(3,0)~ gives ~0=-3/2+c~ and ~c=3/2~.",
  "Hence ~\\ln y=(3-x)/2~, so ~y=e^{(3-x)/2}~. At ~x=3~ this predicts 1, whose log is zero.",
  ["~y=(3-x)/2~","~y=e^{(3-x)/2}~","~y=e^{3/2}x^{-1/2}~","~y=e^{3-x/2}~"]);
ask("A half-unit rise","The points ~(-1,2)~ and ~(3,4)~ lie on the graph of ~\\log_2 y~ against x. Calculate y at ~x=5~.",growth,plot(-1,2,3,4,5,2),32,
  "Use the line to find the new logged output. Undo the logarithm once at the end.","The gradient is ~2/4=1/2~. Moving from ~x=3~ to ~x=5~ raises the plotted height from 4 to 5.",
  "Thus ~\\log_2 y=5~ and ~y=2^5=32~. The equation ~\\log_2 y=x/2+5/2~ confirms the result.");
ask("The same line with different labels","Two plots have ~Y=2X+1~ and ~Y=\\lg y~. The first uses ~X=\\lg x~ and the second uses ~X=x~. Find their original y values at ~x=2~, first plot then second.",growth,plot(0,1,2,5,2),[40,100000],
  "In the first plot substitute the logarithm of 2. In the second substitute 2 itself.","For the first plot ~\\lg y=2\\lg x+1~, giving ~y=10x^2~ and ~y=40~ at ~x=2~.",
  "For the second plot ~\\lg y=2x+1~, giving ~y=10^{2x+1}~ and hence ~y=10^5=100000~ at ~x=2~.","ordered");

section("Recover a squared output",undefined,11,[17,19,20,21],
  "If ~X=x^3~ and ~Y=y^2~, the line gives ~y^2=mx^3+c~. A positive right-hand side allows two real signs unless the context selects one. Zero gives only ~y=0~. A negative value gives no real y. On the transformed graph only points with ~Y\\ge0~ can represent readings.",
  ["Check the sign condition","The line is ~Y=4X+5~ and the original quantity satisfies ~y\\le0~. Substituting gives ~y^2=4x^3+5~. Use ~y=-\\sqrt{4x^3+5}~ wherever ~4x^3+5\\ge0~. At ~x=1~, the value is −3. Its square is 9 and it satisfies the sign condition."]);
ask("A position below a reference level","The signed position y is non-positive. A plot of ~y^2~ against ~x^3~ goes through ~(-1,1)~ and ~(3,9)~. Choose the original rule wherever it is real.",square,plot(-1,1,3,9,3,2),"~y=-\\sqrt{2x^3+3}~",
  "Recover the line first. The radical must cover the whole expression for the squared output.","The rise is 8 and run is 4, giving ~m=2~. Substituting the first point gives ~1=-2+c~, so ~c=3~.",
  "Thus ~y^2=2x^3+3~. The condition ~y\\le0~ selects ~y=-\\sqrt{2x^3+3}~.",
  ["~y=\\sqrt{2x^3+3}~","~y=-\\sqrt{2x^3}+3~","~y=-\\sqrt{2x^3+3}~","~y=-(2x^3+3)~"]);
ask("Restore a positive length","A length y is positive. Its squared value is plotted against ~x^3~ and the line contains ~(0,1)~ and ~(4,5)~. Find y at ~x=2~.",square,plot(0,1,4,5,8,1),3,
  "An original input of 2 corresponds to a horizontal graph coordinate of 8.","The line has gradient 1 and intercept 1, so ~y^2=x^3+1~.",
  "At ~x=2~ this gives ~y^2=8+1=9~. The positive length is ~y=3~.");
ask("Both outputs matter","With ~X=x^3~ and ~Y=y^2~, a line passes through ~(0,8)~ and ~(4,4)~. Find all real y when ~x=-1~. There is no sign restriction.",square,plot(0,8,4,4,-1),[-3,3],
  "Cube the negative input with its sign. Then consider both real square roots.","The line is ~Y=8-X~, so ~y^2=8-x^3~. At ~x=-1~, this becomes ~y^2=8-(-1)=9~.",
  "Each of ~y=-3~ and ~y=3~ gives the required square. Both values are allowed.");
ask("First allowed input","The plot of ~y^2~ against ~x^3~ passes through ~(0,2)~ and ~(3,8)~. Find the least real input x for which y exists.",square,plot(0,2,3,8,-1),-1,
  "Find the point where the line meets ~Y=0~. Convert its horizontal coordinate back to x.","The slope is ~6/3=2~ and the intercept is 2. We need ~y^2=2x^3+2\\ge0~, so ~x^3\\ge-1~.",
  "Cubing preserves order. Thus ~x\\ge-1~, and ~x=-1~ is possible because it gives ~y=0~.");
ask("The last point on the curve","The line through ~(2,12)~ and ~(6,4)~ uses ~X=x^3~ and ~Y=y^2~. Find the greatest possible x for a real output.",square,plot(2,12,6,4,8),2,
  "The line slopes down, so a non-negative height puts an upper bound on X.","The gradient is ~-8/4=-2~ and ~12=-2(2)+c~ gives ~c=16~. Thus ~y^2=16-2x^3~.",
  "Require ~16-2x^3\\ge0~. This gives ~x^3\\le8~, so the maximum is ~x=2~. At this input both sign branches meet.");
ask("An impossible reading","A plot with ~X=x^3~ and ~Y=y^2~ gives ~Y=X+4~. Which proposed x has no real output?",square,plot(0,4,4,8,-8),"~-2~",
  "Substitute each cube in the expression for the square.","For ~x=-2~ the plotted height would be ~(-2)^3+4=-4~. This cannot be the square of a real number.",
  "For ~x=-1,0,1~ the respective heights are 3, 4 and 5. Each has real square roots.",
  ["~-2~","~-1~","~0~","~1~"]);

section("Reverse two different operations",undefined,11,[23,25,26],
  "For ~X=x^2~, ~Y=e^{2y}~, require ~X\\ge0~ and ~Y>0~. Take the natural log of the whole right-hand side and halve it. For ~X=\\ln x~, ~Y=y^3~, the input must be positive and the output is the unique real cube root of the line reading.",
  ["Why an endpoint can disappear","The line ~Y=4-X~ on axes ~X=x^2~ and ~Y=e^{2y}~ gives ~y=\\frac12\\ln(4-x^2)~. The argument must be strictly positive, so ~-2<x<2~. At either endpoint the line has height zero. No finite y can give ~e^{2y}=0~."]);
ask("Undo the exponential","On axes ~X=x^2~ and ~Y=e^{2y}~, the line goes through ~(1,3)~ and ~(4,9)~. Choose the exact y at ~x=-2~.",exp,line(1,3,4,9,4),"~\\ln3~",
  "Square the input, then take the natural logarithm of the plotted height. Remember the factor of 2.","The slope is ~6/3=2~ and the intercept is 1. At ~x=-2~, the height is ~e^{2y}=2(4)+1=9~.",
  "Hence ~2y=\\ln9=2\\ln3~ and ~y=\\ln3~. Both inputs −2 and 2 give this height.",
  ["~\\ln9~","~\\ln3~","~\\frac12\\ln3~","~3~"]);
ask("Open or closed?","A graph of ~e^{2y}~ against ~x^2~ contains ~(1,8)~ and ~(4,5)~. Choose the complete domain of the recovered real function.",exp,line(1,8,4,5,9),"~-3<x<3~",
  "An exponential never takes the value zero. Determine where the line height is positive.","The line has slope −1 and intercept 9. Thus ~e^{2y}=9-x^2~ and ~y=\\frac12\\ln(9-x^2)~.",
  "The condition ~9-x^2>0~ requires ~-3<x<3~. Both endpoints are excluded.",
  ["~-3\\le x\\le3~","~0\\le x<3~","~-3<x<3~","~x<3~"]);
ask("Two inputs for a zero output","A graph of ~Y=e^{2y}~ against ~X=x^2~ passes through ~(1,7)~ and ~(4,1)~. Find all original x when ~y=0~.",exp,line(1,7,4,1,4),[-2,2],
  "An original output of zero means a transformed height of one.","The slope is ~-6/3=-2~. Hence ~e^{2y}=9-2x^2~. At ~y=0~, the left side is ~e^0=1~.",
  "Solving ~9-2x^2=1~ gives ~x^2=4~. The two inputs are −2 and 2.");
ask("A cube against a logarithm","The plot of ~y^3~ against ~\\ln x~ contains ~(-1,-4)~ and ~(2,5)~. Find y when ~x=e^3~.",cube,line(-1,-4,2,5,3),2,
  "A negative plotted height is allowed for a cube. The input gives a horizontal coordinate of 3.","The gradient is ~9/3=3~ and ~-4=3(-1)+c~ gives ~c=-1~. Hence ~y^3=3\\ln x-1~.",
  "At ~x=e^3~, we have ~y^3=3(3)-1=8~, so the unique real output is 2.");
ask("Work back to an original input","The line through ~(-1,4)~ and ~(3,-4)~ uses ~X=\\ln x~ and ~Y=y^3~. Which original x gives ~y=-2~?",cube,line(-1,4,3,-4,5),"~e^5~",
  "Convert the requested output into a cube. Solve for the logarithm of x before recovering x.","The line is ~Y=-2X+2~. Substitution gives ~-8=-2\\ln x+2~, so ~\\ln x=5~.",
  "Taking the exponential gives ~x=e^5~. This input is positive, as the logarithm requires.",
  ["~5~","~e^{-5}~","~e^5~","~e^2~"]);

section("Exit check",undefined,7,[28,29,30],
  "Read both labels before doing any arithmetic. Verify the recovered relation at one plotted point and check the original domain, the sign of any root and the base of any logarithm.",
  ["Catch a reversed substitution","The point ~(4,1)~ lies on a graph of ~e^{2y}~ against ~x^2~. It gives ~x^2=4~ and ~e^{2y}=1~, so the original pairs are ~(-2,0)~ and ~(2,0)~. Substitution sends each one back to the same plotted point."]);
ask("Exit · recover a negative power","On axes ~X=\\lg x~ and ~Y=\\lg y~, the line goes through ~(-1,1)~ and ~(1,-3)~. Find A then n in ~y=Ax^n~.",power,plot(-1,1,1,-3,0),["1/10",-2],
  "Use the slope as the exponent. Undo the intercept using base 10.","The gradient is ~(-3-1)/(1+1)=-2~. From ~-3=-2(1)+c~ we get ~c=-1~.",
  "Thus ~\\lg y=-2\\lg x-1~ and ~y=10^{-1}x^{-2}~. The constants are ~A=1/10~ and ~n=-2~.","ordered");
ask("Exit · a positive input","The line through ~(1,2)~ and ~(3,8)~ uses ~X=x^2~ and ~Y=e^{2y}~. For ~x>0~, choose the exact x giving ~y=0~.",exp,line(1,2,3,8,1),"~\\sqrt{2/3}~",
  "Find the equation of the line and set the exponential equal to one.","The gradient is ~6/2=3~ and ~2=3(1)+c~ gives ~c=-1~. We have ~e^{2y}=3x^2-1~.",
  "At ~y=0~ this gives ~1=3x^2-1~, so ~x^2=2/3~. Only the positive root ~x=\\sqrt{2/3}~ is allowed.",
  ["~2/3~","~\\sqrt{1/3}~","~-\\sqrt{2/3}~","~\\sqrt{2/3}~"]);
ask("Exit · identify both constants","A model ~y^3=A\\ln x+B~ gives a line through ~(-1,3)~ and ~(2,-3)~ on axes ~X=\\ln x~, ~Y=y^3~. Give A, then B, then the value of ~\\ln x~ when ~y=-2~.",cube,line(-1,3,2,-3,4.5),[-2,1,"9/2"],
  "Calculate the slope and intercept first. For the last value the required answer is the horizontal coordinate on the graph.","The slope is ~(-3-3)/(2+1)=-2~. Substituting ~(-1,3)~ gives ~3=2+B~, hence ~B=1~.",
  "Set ~(-2)^3=-2\\ln x+1~. This gives ~\\ln x=9/2~. The corresponding original input is ~e^{9/2}~.","ordered");

export const amRecoveryDeck=assemble(additionalLessons[17],groups,cards,{model:square,seed:plot(-1,8,2,2,2)},{
  hook:"One dot on a straight line can stand for two different readings. What information could the choice of axes have hidden?",
  objective:"Find the line from transformed points, recover the original equation and its constants and check which inputs and outputs are possible.",
  success:"I can justify the gradient and intercept, substitute both axis labels and use the original domain to select every valid solution.",
  codes:"0606 · 7.4 · From straight-line form to the original relation",
  homework:"Use the line through ~(-1,2)~ and ~(2,5)~. First let ~X=\\log_2 x~ and ~Y=\\log_2 y~. Then let ~X=x~ and ~Y=\\log_2 y~. Recover both equations and find their outputs at ~x=3~. Explain why the same plotted points give different original models.",
  examples,notes:[
    ["Line first","For distinct horizontal coordinates, calculate ~m=\\Delta Y/\\Delta X~ and ~c=Y_1-mX_1~. Check the other point."],
    ["Logarithmic axes","With both logs in base b, ~y=b^c x^m~. With only the vertical log and ~X=x~, use ~y=b^c(b^m)^x~."],
    ["Squared output","For ~y^2=Ax^3+B~, require ~Ax^3+B\\ge0~. Use the given sign condition or keep both real signs."],
    ["Exponential output","For ~e^{2y}=Ax^2+B~, require ~Ax^2+B>0~. Then ~y=\\frac12\\ln(Ax^2+B)~."],
    ["Cubed output","For ~y^3=A\\ln x+B~, require ~x>0~. The real cube root keeps the sign of its argument."]
  ]
});
