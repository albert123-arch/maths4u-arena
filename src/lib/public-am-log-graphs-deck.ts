import {additionalLessons} from "./public-additional-lessons";
import type {AmLogGraphModel} from "./public-am-log-graphs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmLogGraphModel>();
const gate="amLogGate",points="amLogPoints",level="amLogLevel",order="ordered";
const curve=(a:number,b:number,k:number,t=0)=>[Math.abs(a),Number(a<0),b,Math.abs(k),Number(k<0),t];
const follow=(a:number,b:number,k:number,t=0)=>[...curve(a,b,k,t),1];

section("Two landmarks",undefined,8,[1,3,5],
  "A vertical asymptote marks an excluded boundary. The x-intercept is a point on the curve. Find them by asking where the argument of the logarithm is zero and where it is one.",
  ["Move the curve left","Start at ~y=\\ln x~. For ~y=\\ln(x+2)~, the argument is zero at ~x=-2~, giving the vertical asymptote ~x=-2~. The argument is 1 at ~x=-1~, giving the crossing ~(-1,0)~. Both landmarks have moved two units left."]);
ask("The original graph","For ~y=\\ln x~, enter the x-coordinate of the vertical asymptote followed by the x-coordinate of the crossing with the horizontal axis.",gate,curve(1,0,1,1),[0,1],
  "Which input is excluded? Which positive input gives a logarithm of zero?","The curve is defined for ~x>0~. As x approaches zero from the right, the logarithm falls without bound.",
  "The vertical asymptote is ~x=0~. Since ~\\ln 1=0~, the crossing is at ~x=1~.",order);
ask("Move a familiar curve","Which translation takes ~y=\\ln x~ to ~y=\\ln(x-3)~?",points,follow(1,-3,1),"3 units right",
  "Track the point where the original input is 1.","For the same height, the new input must satisfy ~x-3=1~ in place of the old input 1. This gives ~x=4~.",
  "In general the input must increase by 3. The curve moves 3 units right and the asymptote becomes ~x=3~.",
  ["3 units up","3 units down","3 units left","3 units right"]);
ask("Shift both landmarks","For ~y=\\ln(x+4)~, enter the asymptote position first and then the x-intercept value.",gate,curve(1,4,1,-3),[-4,-3],
  "Solve two different equations for the argument.","The equation ~x+4=0~ gives the asymptote ~x=-4~.",
  "The equation ~x+4=1~ gives the crossing ~(-3,0)~. Both landmarks move 4 units left.",order);
ask("Compress horizontally","At what value of ~x~ does ~y=\\ln(2x)~ meet the x-axis?",points,follow(2,0,1),"1/2",
  "Double the input inside ln. What input now produces an argument of 1?","At a crossing, ~\\ln(2x)=0~. So ~2x=1~.",
  "The crossing is at ~x=1/2~. Its distance from the asymptote has halved.");
ask("What is missing at the boundary?","Which statement describes ~y=\\ln(x-2)~ at ~x=2~ and ~x=3~?",gate,curve(1,-2,1,2),"Undefined at 2 and zero at 3",
  "Try the two inputs in turn. A zero argument is different from a zero output.","At 2 the argument is zero, so no real logarithm exists. At 3 the argument is 1.",
  "Since ~\\ln 1=0~, the crossing is at 3. The excluded input 2 marks the asymptote.",
  ["Zero at 2 and undefined at 3","Undefined at 2 and zero at 3","Zero at both inputs","Undefined at both inputs"]);

section("Choose the correct side",undefined,11,[6,7,9,11],
  "The argument must be strictly positive. Solve that inequality before drawing a curve. The coefficient outside the logarithm cannot change which inputs are permitted.",
  ["A graph on the left","For ~y=2\\ln(5-2x)~, require ~5-2x>0~. Hence ~-2x>-5~, so ~x<5/2~. Division by −2 reverses the inequality. The entire graph lies to the left of the vertical asymptote ~x=5/2~."]);
ask("A fractional boundary","Find the domain of ~y=\\ln(2x-5)~.",gate,curve(2,-5,1,2.5),"~x>5/2~",
  "The quantity inside ln must be greater than zero.","Solve ~2x-5>0~. Then ~2x>5~, so ~x>5/2~.",
  "At the boundary itself the argument is zero. Exclude ~x=5/2~.",
  ["~x\\geq5/2~","~x>5/2~","~x<5/2~","~x>3~"]);
ask("Reverse the direction","Which inputs give a real value of ~\\ln(4-3x)~?",gate,curve(-3,4,1,1),"~x<4/3~",
  "Check your choice with x equal to zero. The argument would be 4.","Require ~4-3x>0~. Adding ~3x~ to both sides gives ~4>3x~.",
  "Thus ~x<4/3~. Draw the curve on the left of ~x=4/3~.",
  ["~x>4/3~","~x\\leq4/3~","~x<4/3~","~x<3/4~"]);
ask("A minus sign outside","Choose the domain of ~y=-\\ln(-2x-3)~.",gate,curve(-2,-3,-1,-2),"~x<-3/2~",
  "Ignore the outer minus sign until you have decided whether ln can be evaluated.","The condition is ~-2x-3>0~, hence ~-2x>3~.",
  "Dividing by −2 reverses the sign to give ~x<-3/2~. The outer minus sign changes the heights.",
  ["~x>-3/2~","~x<-3/2~","~x<3/2~","~x\\ne-3/2~"]);
ask("Test a set of inputs","Which of these x-values are in the domain of ~y=3\\ln(3x+1)~? Select all that work.",gate,curve(3,1,3,-0.25),"~-1/4~|~0~|~2~",
  "Find the boundary exactly before comparing the fractions.","The condition ~3x+1>0~ reduces to ~x>-1/3~. The value ~-1/3~ is excluded.",
  "Since ~-1/4>-1/3~, the allowed inputs are ~-1/4~, 0 and 2. The argument at ~-1/4~ is ~1/4~.",
  ["~-1/2~","~-1/3~","~-1/4~","~0~","~2~"]);
ask("An integer window","How many integers in ~-3\\leq x\\leq3~ give real heights on ~y=\\ln(3-2x)~?",gate,curve(-2,3,1,1.5),5,
  "Intersect the allowed half-line with the integer window.","The argument must satisfy ~3-2x>0~, so ~x<3/2~.",
  "Within the given window, the allowed integers are −3, −2, −1, 0 and 1. There are five.");
ask("Check the order on a number line","For ~y=\\ln(-4x-1)~, enter the x-coordinate of the crossing first, then the x-coordinate of the asymptote.",gate,curve(-4,-1,1,-0.5),["-1/2","-1/4"],
  "The crossing must be on the permitted side of the asymptote.","The crossing requires ~-4x-1=1~, so ~x=-1/2~.",
  "The boundary requires ~-4x-1=0~, so ~x=-1/4~. The crossing lies to its left, as required.",order);

section("Follow a point",undefined,12,[12,13,15,16],
  "To move a point from the original graph, match its input to the new argument. Then multiply the old height by the factor outside ln. Check separately whether the y-axis is in the domain.",
  ["Match the same argument","The point ~(e,1)~ lies on ~y=\\ln x~. On ~y=-2\\ln(2x+3)~, set ~2x+3=e~ to obtain ~x=(e-3)/2~. The height becomes ~-2\\ln e=-2~. So the new point is ~((e-3)/2,-2)~."]);
ask("An axis the curve never reaches","Which intercepts belong to ~y=2\\ln(3x-2)~?",points,follow(3,-2,2),"Only ~(1,0)~",
  "Test the input zero separately from the condition for a zero height.","The x-intercept satisfies ~3x-2=1~, giving ~x=1~.",
  "At ~x=0~ the argument would be −2, which is invalid. The only intercept is ~(1,0)~.",
  ["Only ~(2/3,0)~","Only ~(1,0)~","~(1,0)~ and ~(0,-2)~","No intercepts"]);
ask("An exact y-intercept","What is the y-intercept value of ~y=-3\\ln(x+2)~?",gate,curve(1,2,-3),"~-3\\ln 2~",
  "The vertical axis has x-coordinate zero.","Substitute ~x=0~. The argument is ~0+2=2~, which is positive.",
  "The height is ~-3\\ln 2~. It is negative because ~\\ln 2>0~.",
  ["~2~","~-3\\ln 2~","~\\ln(-6)~","There is no y-intercept."]);
ask("Use the vertical axis","Find the y-intercept value of ~y=\\ln(5-2x)~ to four decimal places.",gate,curve(-2,5,1),"1.6094",
  "Set x equal to zero before using the calculator.","The argument is 5 when ~x=0~. It is valid, so the height is ~\\ln 5\\approx1.60943791~.",
  "The fifth decimal digit is 3. The y-intercept value rounds to 1.6094.","precision");
ask("Map a positive height","A point ~(e,1)~ on ~y=\\ln x~ is transformed to the graph of ~y=2\\ln(3x-2)~ by keeping the argument equal to ~e~. Which point results?",points,follow(3,-2,2,1),"~((e+2)/3,2)~",
  "Keep the inside equal to e and double the original height.","Solve ~3x-2=e~ to get ~x=(e+2)/3~.",
  "The output is ~2\\ln e=2~. The new point is ~((e+2)/3,2)~.",
  ["~((e-2)/3,2)~","~(3e-2,2)~","~((e+2)/3,1)~","~((e+2)/3,2)~"]);
ask("Map a negative height","The original point is ~(1/e,-1)~. On ~y=-3\\ln(4-2x)~, find the point with argument ~1/e~.",points,follow(-2,4,-3,-1),"~((4-1/e)/2,3)~",
  "The negative coefficient of x changes how you find the new input. The outside minus sign changes the height.","Set ~4-2x=1/e~. Hence ~2x=4-1/e~ and ~x=(4-1/e)/2~.",
  "The height is ~-3\\ln(1/e)=-3(-1)=3~.",
  ["~((4-1/e)/2,3)~","~((4-1/e)/2,-3)~","~((4+1/e)/2,3)~","~(1/e,3)~"]);
section("Direction and range",undefined,11,[17,18,20,22],
  "As the input to ln increases, its output increases. Reversing the inner direction or the outer sign reverses the direction of the curve. To test the range, move a horizontal line up and down.",
  ["Two reversals","For ~y=-2\\ln(3-x)~, the argument decreases as x increases. Its logarithm also decreases, but multiplying by −2 makes the final result increase. The graph rises on ~x<3~ and approaches the vertical asymptote from the left."]);
ask("Choose the direction","Select both true statements about ~y=-2\\ln(3x-1)~.",level,curve(3,-1,-2,1),"It decreases.|Its range is all real numbers.",
  "The argument increases with x. Consider the effect of the factor −2 on the heights.","The domain is ~x>1/3~. The increasing logarithm is multiplied by −2, so the graph decreases.",
  "As the argument runs over all positive numbers, ln takes every real value. Multiplying by −2 still gives all real heights.",
  ["It increases.","It decreases.","Its range is all real numbers.","Its range is ~y<0~."]);
ask("Approach the vertical line","What happens to ~y=-\\ln(2-x)~ as ~x~ approaches 2 from the left?",gate,curve(-1,2,-1,1.75),"It increases without bound.",
  "The positive argument shrinks towards zero. What happens after taking the negative of its logarithm?","As x approaches 2 from below, ~2-x~ approaches zero from above. Its logarithm becomes arbitrarily negative.",
  "The minus sign reverses those heights. The curve rises without bound near ~x=2~.",
  ["It approaches zero.","It decreases without bound.","It increases without bound.","It approaches 2."]);
ask("Where is the height negative?","Find the complete interval on which ~y=\\ln(4-2x)~ is negative.",gate,curve(-2,4,1,1.75),"~3/2<x<2~",
  "Start at the crossing, then stop at the boundary. A negative logarithm requires a positive argument less than 1.","We need ~0<4-2x<1~. The first inequality gives ~x<2~ and the second gives ~x>3/2~.",
  "Combine them to get ~3/2<x<2~. One endpoint gives zero height and the other has no real height.",
  ["~x>3/2~","~x<3/2~","~3/2<x<2~","~3/2\\leq x<2~"]);
ask("A horizontal line at height one","Find the exact x-coordinate where ~y=\\ln(2x+1)~ meets ~y=1~.",level,curve(2,1,1,1),"~(e-1)/2~",
  "Which positive argument has natural logarithm 1?","Since ~\\ln e=1~, require ~2x+1=e~.",
  "Solving gives ~x=(e-1)/2~. This is to the right of the boundary ~x=-1/2~.",
  ["~1/2~","~(e+1)/2~","~(e-1)/2~","~e-1~"]);
ask("A negative test height","Which input on ~y=2\\ln(x-3)~ gives the height −2?",level,curve(1,-3,2,-2),"~3+1/e~",
  "Remove the outer factor before finding the argument.","Divide by 2 to get ~\\ln(x-3)=-1~. Hence ~x-3=e^{-1}=1/e~.",
  "The input is ~x=3+1/e~. This lies between the boundary at 3 and the crossing at 4.",
  ["~3-1/e~","~3+1/e~","~3+e~","~3+1/e^2~"]);
ask("Count the intersections","A horizontal line ~y=c~ meets ~y=-\\ln(5-2x)~. How many points of intersection are there for any real ~c~?",level,curve(-2,5,-1,-1),1,
  "Try a positive height and a negative height. Explain why the count remains the same.","The equation gives ~5-2x=e^{-c}~, hence ~x=(5-e^{-c})/2~. This supplies one input for each real c.",
  "Since ~e^{-c}>0~, the input is always less than ~5/2~ and is valid. There is exactly one intersection.");

section("Reconstruct the curve",undefined,10,[23,25,27],
  "At the boundary the linear argument is zero. At the crossing it is one. Use these two facts to recover the inside of the logarithm, then use the direction or another height to determine the multiplier.",
  ["Read the signed gap","For ~y=k\\ln(ax+b)~ with non-zero a and k, let the asymptote be ~x=h~ and the x-intercept be ~r~. Then ~ah+b=0~ and ~ar+b=1~. Subtract to get ~a(r-h)=1~. For ~h=-2~ and ~r=-1.5~, this gives ~a=2~ and ~b=-ah=4~."]);
ask("A half-unit gap","The graph ~y=\\ln(ax+b)~ has asymptote ~x=1~ and x-intercept ~3/2~. Enter ~a~ then ~b~.",points,follow(2,-2,1),[2,-2],
  "The argument rises from 0 to 1 as x increases by one half.","At the boundary, ~a+b=0~. At the crossing, ~3a/2+b=1~.",
  "Subtract to obtain ~a/2=1~, so ~a=2~ and ~b=-2~.",order);
ask("A crossing on the left","The asymptote of ~y=\\ln(ax+b)~ is ~x=1~ and the crossing is at ~x=2/3~. Enter ~a~ then ~b~.",points,follow(-3,3,1),[-3,3],
  "Keep the sign of the gap from the asymptote to the crossing.","We have ~a+b=0~ and ~2a/3+b=1~. Subtract the first equation from the second to obtain ~-a/3=1~.",
  "Therefore ~a=-3~ and ~b=3~. The domain is ~x<1~, which contains the given crossing.",order);
ask("Measure the vertical scale","The graph ~y=k\\ln(2x+1)~ contains the point ~((e-1)/2,-2)~. Find ~k~.",points,follow(2,1,-2,1),-2,
  "Substitute the x-coordinate before simplifying the logarithm.","The argument is ~2((e-1)/2)+1=e~. Thus ~k\\ln e=-2~.",
  "As ~\\ln e=1~, we get ~k=-2~.");
ask("Limit the input window","Find the exact range of ~y=-2\\ln(x+1)~ when ~0\\leq x\\leq2~.",gate,curve(1,1,-2,2),"~-2\\ln 3\\leq y\\leq0~",
  "The restricted graph decreases. Decide which endpoint produces the smaller height.","At 0 the height is ~-2\\ln 1=0~. At 2 the height is ~-2\\ln 3~.",
  "The curve decreases continuously between the endpoints, so ~-2\\ln 3\\leq y\\leq0~.",
  ["All real numbers","~-2\\ln 3\\leq y\\leq0~","~0\\leq y\\leq2\\ln 3~","~-2\\ln 3<y<0~"]);
ask("Identify the matching rule","A logarithmic curve lies to the left of ~x=-1~, crosses at ~x=-3/2~ and increases throughout its domain. Which rule fits?",level,curve(-2,-2,-1),"~y=-\\ln(-2x-2)~",
  "Use the signed gap to recover the argument. Then check whether the outer sign reverses the direction.","The gap is ~-3/2-(-1)=-1/2~, so the inner coefficient is −2. The argument ~-2x-2~ is zero at −1 and one at ~-3/2~.",
  "This argument decreases. The outer minus sign makes the graph increase, so ~y=-\\ln(-2x-2)~ fits.",
  ["~y=\\ln(-2x-2)~","~y=-\\ln(2x+2)~","~y=-\\ln(-2x-2)~","~y=-\\ln(-x-1)~"]);

section("Exit check",undefined,8,[28,29,30],
  "Sketch first. Mark the excluded boundary and the axis crossing. Explain which side of the boundary contains the graph before testing any particular height.",
  ["One final comparison","For ~y=\\ln(1-x)~, the domain is ~x<1~ and the vertical asymptote is ~x=1~. At ~x=0~ the height is zero. The curve decreases through the origin and falls without bound as x approaches 1 from the left."]);
ask("Exit · two landmarks","For ~y=3\\ln(1-4x)~, enter the position of the vertical asymptote followed by the x-intercept value.",gate,curve(-4,1,3,0),["1/4",0],
  "The factor 3 changes heights but leaves the boundary and crossing fixed.","The argument is zero at ~1-4x=0~, giving ~x=1/4~.",
  "The logarithm is zero at ~1-4x=1~, giving ~x=0~. The curve passes through the origin.",order);
ask("Exit · choose the sign","What is the sign of ~y=-\\ln(2x-3)~ at ~x=7/4~?",gate,curve(2,-3,-1,1.75),"Positive",
  "Is the argument greater than 1 or between 0 and 1? Apply the minus sign last.","The argument is ~2(7/4)-3=1/2~, so its logarithm is negative.",
  "Changing the sign gives a positive height. This input lies between the boundary and the crossing.",
  ["Negative","Zero","Positive","Undefined"]);
ask("Exit · a time before the limit","A simulation uses ~S=2\\ln(3-t)~ for ~0\\leq t<3~, with t in seconds. At what time does S reach −2? Give three decimal places.",level,curve(-1,3,2,-2),"2.632",
  "First find the argument that makes the logarithm equal to −1.","Divide by 2 to get ~\\ln(3-t)=-1~. Hence ~3-t=1/e~.",
  "The time is ~t=3-1/e\\approx2.632~ seconds. It lies in the permitted interval.","precision");

export const amLogGraphsDeck=assemble(additionalLessons[8],groups,cards,{model:gate,seed:curve(1,-2,1,3)},{
  hook:"A sketch has a dashed vertical line at 2 and crosses the horizontal axis at 3. Why are those two positions different?",
  objective:"Sketch transformed natural logarithms by finding the domain, asymptote and intercepts. Use a point on the original curve to locate a point on its image.",
  success:"I can justify which side of a boundary contains a logarithmic curve, determine its direction and recover a rule from its landmarks.",
  codes:"0606 · 6.1 · Graphs of logarithms",
  homework:"Design two increasing logarithmic curves with the same vertical asymptote but with domains on opposite sides. Mark both x-intercepts and a further point on each graph. Explain your choices of signs.",
  examples,notes:[
    ["Start inside","For ~y=k\\ln(ax+b)~ assume ~a\\ne0~ and ~k\\ne0~. Require ~ax+b>0~. The line ~x=-b/a~ is a vertical asymptote."],
    ["Axis checks","The x-intercept is ~(1-b)/a~. A y-intercept exists exactly when ~b>0~ and equals ~k\\ln b~."],
    ["Point mapping","The point ~(u,\\ln u)~ with ~u>0~ maps to ~((u-b)/a,k\\ln u)~."],
    ["Direction","If a and k have the same sign the graph increases. Opposite signs give a decreasing graph. Over the whole domain the range is all real numbers."],
    ["Recover a and b","For asymptote ~x=h~ and crossing ~x=r~, use ~a=1/(r-h)~ and ~b=-ah~. Keep the sign of the gap."]
  ]
});
