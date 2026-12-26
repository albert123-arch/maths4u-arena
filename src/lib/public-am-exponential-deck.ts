import {additionalLessons} from "./public-additional-lessons";
import type {AmExponentialModel} from "./public-am-exponential-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmExponentialModel>();
const base="amBaseCurves",slope="amSecant",shift="amExpShift",order="ordered";
const curve=(k:number,n:number,a:number,c=0)=>[Math.abs(k),Number(k<0),Math.abs(n),Number(n<0),a,c];

section("Powers as heights",undefined,8,[1,2,4],
  "An exponential has the variable in the exponent. Use the same input on several graphs. Watch what happens to their order as you move through zero.",
  ["Work backwards from a power","For ~y=2^x~, the heights at 2, 1 and 0 are 4, 2 and 1. A step to the left divides the height by 2, so ~2^{-1}=1/2~ and ~2^{-2}=1/4~. Fractional inputs give heights too, for example ~2^{1/2}=\\sqrt2~."]);
ask("A shared point","The curves ~y=2^x~, ~y=3^x~ and ~y=(1/2)^x~ meet at one point. Enter its x-coordinate followed by its y-coordinate.",base,[0,0,1],[0,1],
  "Check the height at zero. A zero exponent is different from a zero base.","Each positive base raised to the power zero gives 1. At positive inputs the first two curves have different heights, and at negative inputs their reciprocals differ too.",
  "The only common point is ~(0,1)~.",order);
ask("Two steps each way","Enter the heights of ~y=3^x~ at ~x=-2~, ~0~ and ~2~ in that order. Give exact answers.",base,[2,-2,0],["1/9",1,9],
  "The negative exponent takes a reciprocal. Use a fraction for the first height.","We have ~3^2=9~, ~3^0=1~ and ~3^{-2}=1/3^2=1/9~.",
  "In the requested order the heights are ~1/9~, 1 and 9. All are positive.",order);
ask("A half step","At ~x=1/2~, which height belongs to ~y=3^x~?",base,[2,0.5,1],"~\\sqrt3~",
  "Two half steps multiply a height by 3. Which positive factor does that in two equal steps?","The law of powers gives ~(3^{1/2})^2=3~. The height is positive.",
  "The height must be ~\\sqrt3~, about 1.73.",
  ["~3/2~","~1/\\sqrt3~","~\\sqrt3~","~9~"]);
ask("An order reversal","Compare ~2^x~, ~e^x~ and ~3^x~, where ~e\\approx2.71828~. Which list gives their heights in increasing order at ~x=-1~?",base,[1,-1,1],"~1/3,\\ 1/e,\\ 1/2~",
  "Compare the bases first, then take reciprocals.","At 1 the heights satisfy ~2<e<3~. Moving to −1 takes the reciprocal of each height.",
  "Taking reciprocals reverses the order for positive numbers, so ~1/3<1/e<1/2~.",
  ["~1/2,\\ 1/e,\\ 1/3~","~1/3,\\ 1/e,\\ 1/2~","~-3,\\ -e,\\ -2~","~1/e,\\ 1/3,\\ 1/2~"]);
ask("A calculator check","Use the exponential key to evaluate ~e^{-1/2}~ to three decimal places.",base,[1,-0.5,0],"0.607",
  "Enter the entire negative exponent. The result is between 0 and 1.","We have ~e^{-1/2}=1/\\sqrt e\\approx0.60653066~.",
  "The fourth decimal digit is 5, so the result rounds to 0.607.","precision");

section("Why the base e?",undefined,12,[6,7,9,11],
  "A chord joins two points on a curve. To estimate the tangent gradient at the common point (0, 1), use inputs at equal distances on either side. Decrease that distance and compare the gradients.",
  ["An estimate from two heights","On ~y=3^x~, choose ~x=-0.5~ and ~x=0.5~. The chord gradient is the change in height divided by the change in input, so ~m=(\\sqrt3-1/\\sqrt3)/1\\approx1.155~. The points are a full unit apart. A much shorter chord gives a better local estimate."]);
ask("Width of the chord","The inputs are ~-h~ and ~h~ with ~h=0.25~. What horizontal distance must divide the change in height?",slope,[0,1],"1/2",
  "Subtract the left input, including its sign.","The width is ~h-(-h)=2h~.","Here the width is ~0.25-(-0.25)=0.5~.");
ask("The chord for base 2","Find the gradient of the chord of ~y=2^x~ joining the points with inputs ~-0.5~ and ~0.5~. Give three decimal places.",slope,[0,0],"0.707",
  "Use the height on the right minus the height on the left.","The two heights are ~1/\\sqrt2~ and ~\\sqrt2~. Divide their difference by the width 1.",
  "The gradient is ~\\sqrt2-1/\\sqrt2=1/\\sqrt2\\approx0.707~.","precision");
ask("Shrink the interval","For ~y=3^x~, estimate the tangent gradient at ~x=0~ from the chord with ~h=0.1~. Give three decimal places.",slope,[2,2],"1.101",
  "Use a width of 0.2. Keep full calculator precision until the end.","The chord gradient is ~(3^{0.1}-3^{-0.1})/0.2\\approx1.100824~.",
  "The estimate rounds to 1.101. A smaller step can change the estimate slightly.","precision");
ask("Look for a unit gradient","At ~h=0.01~ the chord gradients for bases 2, ~e~ and 3 are about 0.693153, 1.000017 and 1.098634 respectively. Which base gives a tangent gradient of exactly 1 at ~(0,1)~?",slope,[1,4],"~e~",
  "Use the zoom controls. The target concerns the tangent, so a chord need only be close.","The middle estimate is nearest to 1. As the points approach each other, the chord gradient approaches the tangent gradient.",
  "The special base with this unit gradient is called ~e~. A finite chord gives numerical evidence for this property.",
  ["~2~","~e~","~3~","None of these"]);
ask("Read the special base","The curve with unit gradient at ~(0,1)~ is ~y=e^x~. Give its height at ~x=1~ to four decimal places.",base,[1,1,1],"2.7183",
  "The point with input 1 tells you the base.","We have ~e^1=e\\approx2.718281828~.",
  "The fifth decimal digit is 8. The height to four decimal places is 2.7183.","precision");
ask("Write the tangent","Which equation represents the tangent to ~y=e^x~ at ~(0,1)~?",slope,[1,0],"~y=x+1~",
  "A gradient of 1 determines the slope. Use the point to find the intercept.","A line with unit gradient has equation ~y=x+c~. At ~x=0~, the point requires ~1=c~.",
  "The tangent is ~y=x+1~. The dashed line in the experiment stays fixed as the chord approaches it.",
  ["~y=x~","~y=x+1~","~y=1-x~","~y=ex+1~"]);

section("Locate a transformed curve",undefined,11,[12,13,14,16],
  "A horizontal asymptote is a line the curve approaches as the input moves far enough in one direction. The positive factor e raised to any real power never becomes zero.",
  ["Shift, stretch and sketch","For ~y=2e^x-3~, move the curve ~y=2e^x~ down by 3. The horizontal asymptote is ~y=-3~ and the range is ~y>-3~. At ~x=0~ the height is ~2-3=-1~. Draw a rising curve through ~(0,-1)~ approaching the dashed line on the left."]);
ask("Asymptote then intercept","For ~y=e^x-4~, enter the height of the asymptote followed by the y-intercept value.",shift,curve(1,1,-4),[-4,-3],
  "At the vertical axis the exponential part is 1. Near the horizontal asymptote it is close to 0.","The translation down by 4 gives the horizontal asymptote ~y=-4~.",
  "Put ~x=0~ to obtain ~e^0-4=1-4=-3~. The curve crosses the vertical axis at ~(0,-3)~.",order);
ask("Reverse the input","Select both true statements about ~y=e^{-2x}+3~.",shift,curve(1,-2,3,3),"It decreases.|Its range is ~y>3~.",
  "As x increases, what happens to the exponent? Can an exponential output be negative?","The exponent decreases as x increases, so the curve falls. The exponential part stays strictly positive.",
  "The graph approaches ~y=3~ from above as x increases. Its range is ~y>3~.",
  ["It increases.","It decreases.","Its range is ~y>3~.","Its range is ~y\\geq3~."]);
ask("A negative multiplier","For ~y=-3e^x+2~, give the y-intercept value, then the greatest integer in the range.",shift,curve(-3,1,2,1),[-1,1],
  "The curve stays below its horizontal asymptote. The asymptote itself is excluded.","At zero the height is ~-3+2=-1~. Since ~e^x>0~, the range is ~y<2~.",
  "The greatest integer below 2 is 1. The curve reaches it when ~e^x=1/3~.",order);
ask("Can it cross zero?","How many real roots does ~-2e^{3x}-1=0~ have?",shift,curve(-2,3,-1),0,
  "Test the horizontal axis against the range.","Since ~e^{3x}>0~, multiplying by −2 gives a negative number. Subtracting 1 makes the result less than −1.",
  "The whole curve is below the axis. There are 0 real roots.");
ask("Two reversals","Which description fits ~y=4-e^{-x}~?",shift,curve(-1,-1,4,4),"Increasing below ~y=4~",
  "First follow the exponential term as x grows. Then account for the minus sign in front.","As x increases, ~e^{-x}~ decreases towards 0. Subtracting this shrinking positive amount from 4 raises the output.",
  "The curve is increasing but always below ~y=4~. At ~x=0~ the height is 3.",
  ["Increasing above ~y=4~","Decreasing above ~y=4~","Increasing below ~y=4~","Decreasing below ~y=4~"]);
section("Recover a rule from its graph",undefined,11,[17,18,20,22],
  "For a curve of the form y = k times an exponential plus a, first identify the asymptote. Subtract its height from the y-intercept to find the signed multiplier k.",
  ["Recover the signed distance","A curve ~y=ke^{2x}+a~ approaches ~y=5~ and passes through ~(0,2)~. So ~a=5~ and ~k+5=2~, giving ~k=-3~. Check that ~y=5-3e^{2x}~ stays below 5 and falls as x increases."]);
ask("From two readings","A graph of ~y=ke^x+a~ has horizontal asymptote ~y=-5~ and passes through ~(0,-2)~. Enter ~k~ followed by ~a~.",shift,curve(3,1,-5,-2),[3,-5],
  "Measure the signed height of the point above the asymptote.","The asymptote gives ~a=-5~. The intercept gives ~k-5=-2~.",
  "Hence ~k=3~ and ~a=-5~. The curve lies above its asymptote despite the negative intercept.",order);
ask("Read the rate","A curve ~y=2e^{nx}+1~ passes through the point ~(1,1+2/e^2)~. Find ~n~.",shift,curve(2,-2,1,3),-2,
  "Remove the translation and the multiplier before comparing powers of e.","At ~x=1~, ~2e^n+1=1+2/e^2~. Subtract 1 and divide by 2 to obtain ~e^n=e^{-2}~.",
  "The same base gives each output at only one input. Thus ~n=-2~.");
ask("Same intercept, different rate","Which curve has the larger height at ~x=-1~, ~y=e^{2x}+2~ or ~y=e^x+2~?",shift,curve(1,2,2,3),"~y=e^x+2~",
  "Use the sign of x when comparing 2x with x. Switch the size of n between 2 and 1.","At −1 the heights are ~e^{-2}+2~ and ~e^{-1}+2~. Both exceed 2.",
  "Since ~-1>-2~, we have ~e^{-1}>e^{-2}~. The second curve is higher.",
  ["~y=e^{2x}+2~","~y=e^x+2~","They are equal."]);
ask("Which lines meet the curve?","Select every height ~c~ for which ~y=c~ meets ~y=3-2e^{2x}~.",shift,curve(-2,2,3,3),"~c=-2~|~c=1~|~c=2~",
  "Try each height. A horizontal asymptote can look like a crossing when the graph is drawn at a small scale.","The exponential is positive, so ~3-2e^{2x}<3~. The curve takes every value below 3 exactly once.",
  "Heights −2, 1 and 2 work. The line at 3 is the asymptote, and 4 is above the entire curve.",
  ["~c=-2~","~c=1~","~c=2~","~c=3~","~c=4~"]);
ask("Pick the sketch rule","A decreasing exponential curve passes through the origin and approaches ~y=-2~ as x increases. Choose its equation.",shift,curve(2,-2,-2),"~y=2e^{-2x}-2~",
  "Check the asymptote first, then the value at zero and finally the direction.","The constant term must be −2. At zero the exponential is 1, so its multiplier must be 2.",
  "The positive term must shrink with increasing x. The rule ~y=2e^{-2x}-2~ has all three features.",
  ["~y=2e^{2x}-2~","~y=2e^{-2x}-2~","~y=-2e^{-2x}+2~","~y=e^{-2x}-2~"]);
ask("Bracket the crossing","Where does ~y=4e^{-2x}-1~ cross the x-axis? Use ~e\\approx2.718~ if needed.",shift,curve(4,-2,-1),"~0<x<1~",
  "Check the signs of the heights at 0 and 1. No logarithm is needed.","At 0 the height is 3. At 1 the height is ~4/e^2-1<0~ because ~e^2>4~.",
  "The continuous curve decreases strictly, so it crosses once in ~0<x<1~.",
  ["~x<0~","~x=0~","~0<x<1~","~x>1~"]);

section("Apply a domain",undefined,10,[23,25,27],
  "A model may start at time zero or stop after a fixed interval. Check the endpoints of the allowed domain and decide whether a limiting value can actually occur.",
  ["An upper bound that is reached","A probe records ~R=2+3e^{-t}~ for ~t\\geq0~. Initially ~R=5~. The reading falls towards 2 without reaching it. The range is ~2<R\\leq5~. The top endpoint belongs because the start time is included."]);
ask("A cooling experiment","For ~t\\geq0~, a sensor reads ~T=4+3e^{-t}~ degrees Celsius, where ~t~ is in minutes. Find the temperature at one minute to three decimal places.",shift,curve(3,-1,4,5),"5.104",
  "The reading must lie between 4 and the starting temperature of 7.","Set ~t=1~ to give ~T=4+3/e\\approx5.103638~.",
  "At one minute the reading is 5.104 degrees Celsius to three decimal places.","precision");
ask("Competing cooling rates","Two samples have readings ~A=4+3e^{-t}~ and ~B=4+3e^{-3t}~. For every ~t>0~, which reading is closer to 4?",shift,curve(3,-3,4,4),"~B~",
  "Compare each reading after subtracting 4.","Since ~-3t<-t~ when ~t>0~, we have ~0<3e^{-3t}<3e^{-t}~.",
  "Both readings exceed 4, but the excess for B is smaller. They agree only at the start.",
  ["~A~","~B~","They are equally close.","It depends on t."]);
ask("A charging signal","A signal follows ~P=5-2e^{-t}~ for ~t\\geq0~. Which range is correct?",shift,curve(-2,-1,5,5),"~3\\leq P<5~",
  "Keep the starting value. Decide separately whether the limiting value is ever reached.","At ~t=0~, ~P=5-2=3~. As t increases the positive quantity ~2e^{-t}~ shrinks towards zero.",
  "The signal increases from 3 towards 5 without reaching 5. Thus ~3\\leq P<5~.",
  ["~3<P<5~","~3\\leq P\\leq5~","~P<5~","~3\\leq P<5~"]);
ask("A closed observation window","What is the exact range of ~y=2e^x-3~ on ~-1\\leq x\\leq1~?",shift,curve(2,1,-3,-1),"~2/e-3\\leq y\\leq2e-3~",
  "Both endpoint inputs belong to the domain. Use each one.","The function increases throughout the interval. Its minimum is ~2e^{-1}-3=2/e-3~ and its maximum is ~2e-3~.",
  "Both limits are attained, so ~2/e-3\\leq y\\leq2e-3~.",
  ["~-3<y\\leq2e-3~","~2/e-3\\leq y\\leq2e-3~","~2/e-3<y<2e-3~","~-2e-3\\leq y\\leq2e-3~"]);
ask("Calibrate a detector","A detector follows ~R=2+ke^{nt}~. It reads 5 at ~t=0~ and ~2+3/e~ at ~t=1~. Find ~k~ then ~n~.",shift,curve(3,-1,2,5),[3,-1],
  "The starting measurement determines the multiplier. Then compare the excess above 2 at time 1.","At zero, ~2+k=5~, so ~k=3~. At time 1, ~2+3e^n=2+3/e~.",
  "This gives ~e^n=1/e=e^{-1}~, so ~n=-1~. The readings fit ~R=2+3e^{-t}~.",order);

section("Exit check",undefined,8,[28,29,30],
  "Sketch before using a model. Mark the asymptote and intercept, check the direction and then apply any restriction on the inputs.",
  ["A quick independent check","For ~y=-e^{2x}+1~, the y-intercept is 0 and the asymptote is ~y=1~. Since the exponential grows as x increases, the negative sign makes the graph fall. It passes through the origin and always stays below 1."]);
ask("Exit · a gradient estimate","A chord of ~y=b^x~ with endpoints at ~x=-0.01~ and ~x=0.01~ has gradient about 1.099. Which base is consistent with this evidence?",slope,[2,4],"~3~",
  "Compare the gradients for the same small width or use the unit gradient of the special base.","The base ~1/2~ gives a negative gradient. Base 2 gives about 0.693 and base ~e~ gives about 1.",
  "Base 3 gives ~(3^{0.01}-3^{-0.01})/0.02\\approx1.099~.",
  ["~1/2~","~2~","~e~","~3~"]);
ask("Exit · two heights","For ~y=2-4e^{-3x}~, give the y-intercept value followed by the height of the horizontal asymptote.",shift,curve(-4,-3,2),[-2,2],
  "Use the value at zero first. Then let x increase without bound.","When ~x=0~, the height is ~2-4=-2~.",
  "The exponential part tends to zero as x increases, so the curve approaches ~y=2~ from below.",order);
ask("Exit · first negative reading","A signal ~S=4e^{-t}-1~ is sampled at times ~t=0,1,2,\\ldots~ seconds. At which whole second does the first negative reading occur?",shift,curve(4,-1,-1),2,
  "Use ~2<e<3~ to compare 4 with the first few powers of e.","We need ~4/e^t<1~, or ~e^t>4~. At times 0 and 1 the powers are 1 and ~e~, both below 4.",
  "At time 2 we have ~e^2>4~. The first negative reading is taken at 2 seconds.");

export const amExponentialDeck=assemble(additionalLessons[6],groups,cards,{model:base,seed:[1,1,1]},{
  hook:"Several curves pass through (0, 1). Can you find the one whose tangent there rises one unit for every unit across?",
  objective:"Use powers to compare exponential graphs, investigate the special base e and sketch a transformed curve from its intercept, direction and horizontal asymptote.",
  success:"I can justify the shape and range of an exponential graph and distinguish a value that is reached from one that is only approached.",
  codes:"0606 · 6.1 · Exponential functions",
  homework:"Design two exponential models with the same starting height and limiting height but different rates. Sketch both for non-negative inputs. Use a table of three readings to explain which approaches the limit faster.",
  examples,notes:[
    ["Compare powers","For ~b>0~, ~b^0=1~ and ~b^{-x}=1/b^x~. For ~b>1~ the graph of ~b^x~ increases. For ~0<b<1~ it decreases."],
    ["The natural base","The curve ~y=e^x~ has tangent gradient 1 at ~(0,1)~, with ~e\\approx2.71828~. The chord gradient ~(e^h-e^{-h})/(2h)~ approaches 1 as positive ~h~ shrinks."],
    ["Locate the graph","For ~y=ke^{nx}+a~ with non-zero k and n, the intercept is ~(0,k+a)~ and the horizontal asymptote is ~y=a~."],
    ["Direction and range","The graph increases when ~kn>0~ and decreases when ~kn<0~. Over all real inputs the range is ~y>a~ if ~k>0~ or ~y<a~ if ~k<0~."],
    ["End behaviour","When ~n<0~, the curve approaches the asymptote as x increases without bound. When ~n>0~, it approaches it as x decreases without bound. Check any domain restrictions separately."]
  ]
});
