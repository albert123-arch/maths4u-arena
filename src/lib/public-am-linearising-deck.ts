import {additionalLessons} from "./public-additional-lessons";
import type {AmLinearisingModel} from "./public-am-linearising-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmLinearisingModel>();
const power="amPowerAxes",growth="amExponentialAxes",inverse="amReciprocalAxes",square="amSquareAxes";
const law=(a:number,n:number,mode=0,row=2,flip=0)=>[a,n,mode,row,flip];
const exp=(a:number,b:number,mode=0,row=2,decay=0,flip=0)=>[a,b,mode,row,decay,flip];

section("Track one point as the axes change",undefined,9,[1,3,5],
  "In a plot of Y against X, X is horizontal. Start with the original pair ~(x,y)~, apply each axis rule and plot ~(X,Y)~. A logarithm needs a positive input. Here ~\\lg~ means base 10 and ~\\ln~ means base e. Recall that a product becomes a sum and a power becomes a multiplier.",
  ["Label the columns first","Let ~y=2x^2~ for ~x>0~. A reading at ~x=4~ gives ~y=32~. With ~X=\\log_2 x~ and ~Y=\\log_2 y~, the point moves from ~(4,32)~ to ~(2,5)~. Taking logs gives ~Y=1+2X~, and ~1+2(2)=5~ checks the point."]);
ask("Bring down the exponent","For ~y=4x^3~ and ~x>0~, write ~\\lg y=\\lg 4+k\\lg x~. Find k.",power,law(4,3,0,3),3,
  "Split the product before applying the power law.","Taking logs gives ~\\lg y=\\lg4+\\lg(x^3)~.",
  "Since ~\\lg(x^3)=3\\lg x~, the required multiplier is ~k=3~.");
ask("Division changes a sign","For ~y=5/x^2~ with ~x>0~, which expression equals ~\\ln y~?",power,law(5,-2,2),"~\\ln5-2\\ln x~",
  "Use the quotient law and keep the denominator term together.","We have ~\\ln y=\\ln5-\\ln(x^2)~.",
  "Apply the power law to the second term. This gives ~\\ln5-2\\ln x~.",
  ["~\\ln5+2\\ln x~","~\\ln5-2\\ln x~","~2\\ln5-\\ln x~","~\\ln5-(\\ln x)^2~"]);
ask("A small positive input","A reading is ~(x,y)=(1/2,16)~. For ~X=\\log_2 x~ and ~Y=\\log_2 y~, give X then Y.",power,law(4,-2,0,1),[-1,4],
  "Write each coordinate as a power of 2. An input between zero and one has a negative base-2 logarithm.","Since ~2^{-1}=1/2~, the horizontal coordinate becomes ~X=-1~.",
  "Since ~2^4=16~, the vertical coordinate becomes ~Y=4~. Plot ~(-1,4)~.","ordered");
ask("Only the height changes","A graph uses ~X=x~ and ~Y=\\lg y~. Where does the point ~(-1,5)~ move?",growth,exp(10,2,0,1),"~(-1,\\lg5)~",
  "Check which variable is inside a logarithm.","The horizontal coordinate remains ~X=-1~. It is allowed because no logarithm is taken of x.",
  "The ordinate is ~Y=\\lg5~, so the point is ~(-1,\\lg5)~.",
  ["No real point","~(1,\\lg5)~","~(-1,\\lg5)~","~(\\lg5,-1)~"]);
ask("Which readings survive?","Select every original reading that can be plotted on axes ~X=\\ln x~ and ~Y=\\ln y~.",power,law(8,1,2,1),"~(1/2,4)~|~(2,16)~",
  "Test both inputs for positivity. The logarithms themselves may be negative or zero.","Both entries of ~(1/2,4)~ and ~(2,16)~ are positive, so both readings are allowed.",
  "For ~(0,3)~ the horizontal log is undefined. For ~(2,-1)~ the vertical log is undefined.",
  ["~(1/2,4)~","~(0,3)~","~(2,-1)~","~(2,16)~"]);

section("Make a power law linear",undefined,11,[6,7,8,10],
  "Suppose ~y=Ax^n~ with ~A>0~ and ~x>0~. Take logarithms in the same base on both axes. Then ~\\log y=n\\log x+\\log A~. With ~X=\\log x~ and ~Y=\\log y~, the form ~Y=mX+c~ reveals ~m=n~ and ~c=\\log A~. At ~X=0~, the original input is ~x=1~.",
  ["Check the intercept on the original curve","Let ~y=9x^{1/2}~. Plot ~Y=\\ln y~ against ~X=\\ln x~. Since ~\\ln y=\\ln9+\\frac12\\ln x~, the line has gradient ~1/2~ and intercept ~\\ln9~. At ~x=1~, the original reading is 9, which gives exactly ~(0,\\ln9)~ on the new axes."]);
ask("Read the two constants","For ~y=10x^3~ with ~x>0~, plot ~Y=\\lg y~ against ~X=\\lg x~. Give the gradient, then the vertical intercept.",power,law(10,3,1),[3,1],
  "Match the coefficient of X and the constant term with the line equation.","Taking logs gives ~\\lg y=3\\lg x+\\lg10~.",
  "Since ~\\lg10=1~, the line is ~Y=3X+1~. Its gradient is 3 and intercept is 1.","ordered");
ask("The line slopes down","A sensor follows ~y=8/x^2~ for positive x. On base-2 logarithmic axes for both variables, find the gradient and vertical intercept in that order.",power,law(8,-2,3,3),[-2,3],
  "Rewrite the reciprocal as a negative power of x.","Use ~y=8x^{-2}~ to obtain ~\\log_2 y=\\log_2 8-2\\log_2 x~.",
  "Thus ~Y=-2X+3~. Doubling x divides the reading by four, so Y drops by two for a unit increase in X.","ordered");
ask("A root and a scale factor","For ~x>0~, a model is ~y=\\sqrt{x^3}/10~. Use ~X=\\lg x~ and ~Y=\\lg y~. Find m and c, in that order, in ~Y=mX+c~.",power,law(10,1.5,1,4,1),["3/2",-1],
  "Write the square root using a fractional power. Dividing by 10 subtracts one from a base-10 logarithm.","The model is ~y=x^{3/2}/10~, so ~\\lg y=\\frac32\\lg x-\\lg10~.",
  "This gives ~Y=\\frac32X-1~. The gradient is ~3/2~ and the intercept is −1.","ordered");
ask("Choose a line equation","For ~y=7/\\sqrt{x}~ with ~x>0~, choose the equation of the plot of ~Y=\\ln y~ against ~X=\\ln x~.",power,law(7,-0.5,2),"~Y=-\\frac12X+\\ln7~",
  "Express the denominator using a power and move it into the numerator.","The model becomes ~y=7x^{-1/2}~. Hence ~\\ln y=\\ln7-\\frac12\\ln x~.",
  "Substitution of the axis variables gives ~Y=-\\frac12X+\\ln7~.",
  ["~Y=-2X+\\ln7~","~Y=\\frac12X+\\ln7~","~Y=-\\frac12X+7~","~Y=-\\frac12X+\\ln7~"]);
ask("Switch both log bases","A pupil plots ~y=4x^2~ for ~x>0~ using natural logs on both axes, then base-2 logs on both. Select every quantity that stays the same.",power,law(4,2,2),"The gradient|The original x at the line intercept",
  "Write down both equations. Think about the original value whose logarithm is zero.","The two equations are ~Y=2X+\\ln4~ and ~Y=2X+2~. The gradient is 2 in both, and the intercept values differ.",
  "In each system ~X=0~ means ~x=1~. The transformed horizontal coordinate at ~x=2~ changes from ~\\ln2~ to 1.",
  ["The gradient","The vertical intercept value","The original x at the line intercept","The value of X when x is 2"]);
ask("Predict a vertical step","For ~y=3x^2~, let ~X=\\log_2 x~ and ~Y=\\log_2 y~. By how much does Y increase when x goes from 2 to 4?",power,law(3,2,3,3),2,
  "Use the change in X, then multiply by the gradient.","The horizontal change is ~\\log_2 4-\\log_2 2=2-1=1~. The gradient on these axes is 2.",
  "The increase in Y is ~2\\times1=2~. Equivalently the reading goes from 12 to 48, giving ~\\log_2(48/12)=2~.");

section("Keep x for exponential models",undefined,11,[12,13,14,16],
  "In ~y=Ab^x~ the variable x is the exponent. For positive A and b, taking a logarithm gives ~\\log y=(\\log b)x+\\log A~. Choose ~X=x~ and ~Y=\\log y~. Each unit step in x adds ~\\log b~ to Y. Values of x may be zero or negative.",
  ["A decaying signal","The signal ~y=16(1/2)^x~ gives ~\\log_2 y=4-x~. Hence ~Y=-X+4~ on axes ~X=x~, ~Y=\\log_2 y~. Each additional second halves the signal and moves the plotted point down one unit. At ~x=0~ the signal is 16 and its plotted height is 4."]);
ask("Growth per step","For ~y=4\\times8^x~, plot ~Y=\\log_2 y~ against ~X=x~. Give the gradient, then the vertical intercept.",growth,exp(4,8,3,3),[3,2],
  "Calculate the logarithm of the growth base and of the initial factor separately.","We get ~\\log_2 y=\\log_2 4+x\\log_2 8=2+3x~.",
  "The line is ~Y=3X+2~. The gradient is 3 and the vertical intercept is 2.","ordered");
ask("A quarter remains","The intensity after x steps is ~y=2(1/4)^x~. Use ~X=x~, ~Y=\\log_2 y~. Find the gradient and intercept, in that order.",growth,exp(2,4,3,3,1),[-2,1],
  "Write the decay base as a power of 2.","Since ~1/4=2^{-2}~, the model is ~y=2^{1-2x}~.",
  "Taking base-2 logs gives ~Y=-2X+1~. The negative gradient records the decay.","ordered");
ask("Label the correct axis","A culture follows ~y=5\\times3^x~. Which straight-line equation represents ~Y=\\ln y~ plotted against ~X=x~?",growth,exp(5,3,2,1),"~Y=(\\ln3)X+\\ln5~",
  "Use the product law. Only the base 3 is raised to the power x.","Taking logs yields ~\\ln y=\\ln5+x\\ln3~.",
  "With ~X=x~, the gradient is ~\\ln3~ and the constant term is ~\\ln5~.",
  ["~Y=3X+\\ln5~","~Y=(\\ln3)X+\\ln5~","~Y=(\\ln5)X+\\ln3~","~Y=(\\ln3)X+5~"]);
ask("Start below one","For ~y=10^x/10~, use ~X=x~ and ~Y=\\lg y~. Give m then c in ~Y=mX+c~.",growth,exp(10,10,1,2,0,1),[1,-1],
  "Combine the powers of 10 into a single power.","Dividing by 10 gives ~y=10^{x-1}~. Taking base-10 logs gives ~Y=x-1~.",
  "Substituting X for x gives ~Y=X-1~. The intercept is negative even though every original reading is positive.","ordered");
ask("Keep the trailing zero","A filter gives ~y=12(1/5)^x~. Find the gradient of the plot of ~\\lg y~ against x to two decimal places.",growth,exp(12,5,1,3,1),"-0.70",
  "The multiplier of x is the logarithm of the decay base. Round once at the end.","The equation is ~\\lg y=\\lg12+x\\lg(1/5)~. Hence ~m=-\\lg5=-0.69897\\ldots~.",
  "To two decimal places the gradient is ~-0.70~. The final zero records the required accuracy.","precision");
ask("Compare two initial values","Two models are ~y=3\\times2^x~ and ~y=9\\times2^x~. On a plot of ~\\ln y~ against x, how far vertically is the second line above the first?",growth,exp(3,2,2,2),"~\\ln3~",
  "The growth base is unchanged. Subtract the two intercepts.","Both gradients are ~\\ln2~. The intercepts are ~\\ln3~ and ~\\ln9~.",
  "Their difference is ~\\ln9-\\ln3=\\ln(9/3)=\\ln3~. The gap is constant for every x.",
  ["~6~","~\\ln6~","~\\ln3~","~\\ln2~"]);

section("Use the reciprocal of x",undefined,10,[18,20,21,22],
  "When x appears only as a reciprocal, set ~X=1/x~. Watch for an outer operation on y as well. For example, a cube can be undone by taking the real cube root. Check the allowed values of X before treating a point on the extended line as a possible reading.",
  ["The intercept is a limit","For ~y=2+5/x~ with ~x>0~, plot ~Y=y~ against ~X=1/x~. The line is ~Y=5X+2~. The point ~(2,4.5)~ becomes ~(1/2,4.5)~. As x grows, X approaches zero. The extended line has intercept 2, although no finite x gives ~X=0~."]);
ask("A decreasing transformed line","For ~y=4-6/x~ with ~x>0~, use ~X=1/x~ and ~Y=y~. Find the gradient, then the intercept of the extended line.",inverse,[-6,4,0,1,3],[-6,4],
  "Replace the entire reciprocal by X. Keep the sign of its coefficient.","Write ~y=4-6(1/x)~. Substituting the new axes gives ~Y=4-6X~.",
  "Reordering gives ~Y=-6X+4~, so the gradient is −6 and the intercept is 4.","ordered");
ask("Divide first","The variables satisfy ~xy=5x+8~ with ~x>0~. A plot of y against ~1/x~ is a straight line. Find m, then c.",inverse,[8,5,0,0,2],[8,5],
  "Divide every term by x before choosing the axis variables.","We have ~y=5+8/x~. The condition ~x>0~ ensures the division is allowed.",
  "For ~Y=y~ and ~X=1/x~ this gives ~Y=8X+5~. The reciprocal coefficient is the gradient.","ordered");
ask("Follow a negative reading","A model is ~y=(2-5/x)^3~ for ~x>0~. The new coordinates are ~X=1/x~ and ~Y=\\sqrt[3]{y}~. At ~x=2~, find X then Y.",inverse,[-5,2,1,1,3],["1/2","-1/2"],
  "The real cube root keeps the sign. You can undo the cube before calculating the reading.","The new horizontal coordinate is ~X=1/2~. Taking the cube root gives ~Y=2-5X~.",
  "Substitution gives ~Y=2-5/2=-1/2~. The original y was ~(-1/2)^3=-1/8~.","ordered");
ask("Undo a square root","For ~y=\\sqrt{7-2/x}~, set ~X=1/x~ and ~Y=y^2~. What are X and Y, in that order, at ~x=2~?",inverse,[-2,7,2,1,3],["1/2",6],
  "Square the original relation. Check that its radicand is non-negative at the chosen input.","At ~x=2~ the reciprocal is ~X=1/2~ and the radicand is ~7-2(1/2)=6~.",
  "The original reading is ~\\sqrt6~, so its transformed value is ~Y=6~. The point lies on ~Y=7-2X~.","ordered");
ask("Can the intercept be observed?","A trial uses ~y=(1-3/x)^3~ for ~x>0~. The plot has ~X=1/x~ and ~Y=\\sqrt[3]{y}~. Which statement about the intercept is valid?",inverse,[-3,1,1,2,4],"The line extends to (0, 1), but no finite x gives that point.",
  "Distinguish an intercept of the extended line from a point recorded in the trial.","The cube root gives ~Y=1-3X~. Setting ~X=0~ on the line gives ~Y=1~.",
  "The experiment requires ~X=1/x>0~. The point ~(0,1)~ is approached as x increases and is never reached at a finite input.",
  ["It occurs at x = 0.","It occurs at x = 1.","The line extends to (0, 1), but no finite x gives that point.","The intercept is −3."]);

section("Check what a change of variable loses",undefined,12,[23,24,26],
  "Squaring x brings the two inputs x and ~-x~ to the same horizontal coordinate. Squaring y can also hide its sign. Keep any original restriction, such as ~y\\ge0~ for a square root, and use it when returning to the original variables.",
  ["Two readings, one plotted point","Suppose ~y=1+2x^2~. The readings at ~x=-3~ and ~x=3~ both give ~y=19~. On axes ~X=x^2~ and ~Y=y~ they both become ~(9,19)~. Only ~X\\ge0~ belongs to the model, even though the line ~Y=2X+1~ can be drawn to the left of zero."]);
ask("Opposite inputs","For ~y=3x^2-5~, plot ~Y=y~ against ~X=x^2~. Which single point represents both ~x=-2~ and ~x=2~? Enter X then Y.",square,[3,-5,0,0,2],[4,7],
  "Square each original input, including its sign.","Both squares equal 4. Therefore the transformed horizontal coordinate is ~X=4~.",
  "Substitute in ~Y=3X-5~ to get ~Y=12-5=7~. Both readings give ~(4,7)~.","ordered");
ask("Keep the allowed segment","The model ~y=\\sqrt{8-2x^2}~ is plotted using ~X=x^2~ and ~Y=y^2~. Find the smallest and largest possible values of X, in that order.",square,[-2,8,2,2,6],[0,4],
  "Use both conditions. A real square is non-negative and the square root requires a non-negative radicand.","Since ~X=x^2~, we need ~X\\ge0~. The equation becomes ~Y=8-2X~ and ~8-2X\\ge0~ requires ~X\\le4~.",
  "Both ends occur. At ~x=0~ we have ~X=0~. At ~x=\\pm2~ we have ~X=4~ and ~y=0~.","ordered");
ask("A cubic output","For ~y=(2x^2-3)^3~, the axes are ~X=x^2~ and ~Y=\\sqrt[3]{y}~. Find the gradient, then the intercept.",square,[2,-3,1,1,4],[2,-3],
  "A cube root reverses the outer cube even when its argument is negative.","Take the real cube root to obtain ~\\sqrt[3]{y}=2x^2-3~.",
  "Thus ~Y=2X-3~. At ~x=0~ the original output is −27 and the transformed height is −3.","ordered");
ask("Recover the correct sign","The model is ~y=\\sqrt{x^2+5}~. The transformed line ~Y=X+5~ uses ~X=x^2~ and ~Y=y^2~. Which original y is allowed at ~x=-2~?",square,[1,5,2,2,2],3,
  "The line gives the square of the output. Return to the square root in the original model.","At ~x=-2~, the new coordinates are ~X=4~ and ~Y=9~. The equation ~y^2=9~ alone has two roots.",
  "The original formula specifies the non-negative root. Hence ~y=3~ and the value −3 is excluded.");
ask("Spot a hidden reciprocal","Suppose ~x^3y=(4x-7)^3~ for ~x>0~. Which choice produces a straight line?",inverse,[-7,4,1,0,4],"~X=1/x,\\quad Y=\\sqrt[3]{y}~",
  "Take the real cube root of each side and divide by x.","The cube root gives ~x\\sqrt[3]{y}=4x-7~. Thus ~\\sqrt[3]{y}=4-7/x~.",
  "Use ~X=1/x~ and ~Y=\\sqrt[3]{y}~ to obtain ~Y=-7X+4~. Only changing x would leave a cube in the relation.",
  ["~X=x,\\quad Y=\\sqrt[3]{y}~","~X=1/x,\\quad Y=y~","~X=1/x,\\quad Y=\\sqrt[3]{y}~","~X=x^3,\\quad Y=y~"]);

section("Exit check",undefined,7,[28,29,30],
  "Name both axes, derive the equation and read off the constants. Check what the line intercept represents and whether every point on the line is possible in the original model.",
  ["Distinguish a power from an exponential","For ~y=6x^2~, taking logs gives ~\\ln y=2\\ln x+\\ln6~. For ~y=6\\times2^x~, it gives ~\\ln y=x\\ln2+\\ln6~. The vertical coordinate is the same expression in y. The first plot needs ~X=\\ln x~ and the second needs ~X=x~."]);
ask("Exit · a fractional power","For ~y=\\sqrt{x}/4~ with ~x>0~, plot ~\\log_2 y~ against ~\\log_2 x~. Enter the gradient, then the vertical intercept.",power,law(4,0.5,0,4,1),["1/2",-2],
  "The square root contributes a multiplier. The denominator contributes a constant.","We obtain ~\\log_2 y=\\frac12\\log_2 x-\\log_2 4~.",
  "Thus ~Y=\\frac12X-2~. The gradient is ~1/2~ and the intercept is −2.","ordered");
ask("Exit · an exponential rate","For ~y=7\\times5^{-x}~, choose the exact gradient of the graph of ~\\lg y~ against x.",growth,exp(7,5,0,3,1),"~-\\lg5~",
  "Keep the sign of the exponent as you bring it in front of the logarithm.","Taking logs gives ~\\lg y=\\lg7-x\\lg5~.",
  "The coefficient of x is ~-\\lg5~. The factor 7 affects the intercept only.",
  ["~-5~","~\\lg7~","~\\lg5~","~-\\lg5~"]);
ask("Exit · the last possible point","For ~y=\\sqrt{8-5/x}~ with ~x>0~, use ~X=1/x~ and ~Y=y^2~. Enter the gradient, the extended line's vertical intercept and the largest allowed X, in that order.",inverse,[-5,8,2,0,3],[-5,8,"8/5"],
  "Undo the square root and substitute X. Impose the restriction that Y is a square.","Squaring gives ~Y=8-5X~, so the gradient is −5 and the extended line has intercept 8.",
  "We require ~X>0~ and ~8-5X\\ge0~, giving ~0<X\\le8/5~. The largest value ~8/5~ occurs at ~x=5/8~ with ~y=0~.","ordered");

export const amLinearisingDeck=assemble(additionalLessons[16],groups,cards,{model:power,seed:law(2,2,0,4)},{
  hook:"A set of readings makes a curve. Can you make the same readings line up by changing what each axis measures?",
  objective:"Transform power, exponential and algebraic relationships to straight-line form and identify the gradient, intercept and allowed part of the line.",
  success:"I can choose X and Y, derive the line from the original equation and explain which plotted points represent real inputs.",
  codes:"0606 · 7.4 · Transforming to straight-line form",
  homework:"Use ~x=1,2,3,4~ to make two tables for ~y=4x^2~ and ~y=4\\times2^x~. Choose axes that give a straight line for each table. Derive both equations using base-2 logarithms, then use each line to predict the original y when ~x=8~.",
  examples,notes:[
    ["Axes","Plot Y vertically against X horizontally. Transform each reading using precisely the expressions on those axes."],
    ["Power law","For ~y=Ax^n~, use ~X=\\ln x~ and ~Y=\\ln y~ with positive x and A. Then ~Y=nX+\\ln A~."],
    ["Exponential law","For ~y=Ab^x~ with positive A and b, use ~X=x~ and ~Y=\\ln y~. Then ~Y=(\\ln b)X+\\ln A~."],
    ["Other substitutions","Look for a repeated expression such as ~1/x~ or ~x^2~. Undo an outer operation on y when needed."],
    ["Restrictions","Track excluded inputs, non-negative squares and the sign of an original root. An intercept on the extended line may have no original reading."]
  ]
});
