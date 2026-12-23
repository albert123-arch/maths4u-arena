import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const slope="diff-tangent-estimates",rate="practical-graphs-tangents",line="coordinate-grid-gradients";

section("Read the direction at one point",slope,8,[1,2],"A tangent is a straight line through a point that follows the local direction of the curve. Its gradient measures how fast the height is changing there.",
  ["Turn a ruler","On a hill, an uphill section has a positive gradient and a downhill section has a negative gradient. At a smooth hilltop the tangent is horizontal. A high position need not have a large gradient."]);
ask("A walking trail","A trail climbs to a smooth summit at 4 km and then descends. The model shows heights of 360 m, 400 m and 360 m at 2, 4 and 6 km. Which statements describe the gradients? Select all that apply.",
  "tgRate",[1,2,1,0],"Positive at 2 km|Zero at 4 km|Negative at 6 km","Move the marked point from left to right. Watch the direction of the tangent.",
  "At 2 km the tangent rises. At the summit it is horizontal.","At 6 km the tangent falls. Equal heights at 2 and 6 km do not imply equal gradients.",
  ["Positive at 2 km","Zero at 4 km","Negative at 6 km","Equal gradients at 2 and 6 km"]);
ask("Pivot a ruler","For ~y=0.5x^2~, try to align the line at (2, 2). Fit the tangent to check. It passes through (1, 0) and (3, 4). What gradient do those readings give?",
  "tgAlign",[1,2,1,1,0,0],2,"Keep the line through the marked point. Divide its rise by its run.",
  "The line rises 4 units as x increases from 1 to 3.","Its gradient is ~\\frac{4-0}{3-1}=2~. A trial line through the point can still have the wrong tilt.");

section("Use two points on the tangent",line,10,[3,4,5],"Draw a large right-angled triangle. Read distances from the axis scales, keeping both subtractions in the same direction.",
  ["A falling tangent","A line through (−2, 8) and (6, 2) has run 8 and signed rise −6. The gradient is ~\\frac{-6}{8}=-0.75~. Choosing the points in reverse changes both signs and leaves the ratio unchanged."]);
ask("A falling line","A tangent at (−2, 2) passes through (−3, 4) and (−1, 0). Use these readings to estimate the gradient.",
  "tgAlign",[1,-2,-2,1,1,1],-2,"Read the right-hand height minus the left-hand height.",
  "The signed rise is 0 − 4 = −4. The run is −1 − (−3) = 2.","The gradient is ~\\frac{-4}{2}=-2~. Its sign agrees with a falling tangent.");
ask("Build a large triangle","The tangent to ~y=4-0.5x^2~ at x = 1 runs from (−1, 5.5) to (3, 1.5). Give the signed rise and then the run from left to right.",
  "tgAlign",[2,1,0,2,1,0],[-4,4],"Use the two points on the line. They need not be on the curve.",
  "The signed vertical change is 1.5 − 5.5 = −4.","The horizontal change is 3 − (−1) = 4.","ordered");
ask("Same line, smaller triangle","For the tangent in the model at (1, 3.5), the large triangle has rise −4 and run 4. A smaller one has run 1.5. Give the gradient, then the smaller signed rise.",
  "tgAlign",[2,1,0,2,1,1],[-1,-1.5],"Enlarging or shrinking a triangle on a straight line leaves its gradient unchanged.",
  "The gradient is −4 ÷ 4 = −1.","For a run of 1.5 the rise is −1 × 1.5 = −1.5.","ordered");

section("Give the gradient its units",rate,5,[6],"For a rate of change, divide the vertical unit by the horizontal unit and state what the answer describes.",
  ["A rising reservoir","A tangent to a depth–time graph passes through (2 h, 14 cm) and (6 h, 24 cm). The estimated rate at the point of contact is 10 ÷ 4 = 2.5 cm per hour. The two readings belong to the tangent."]);
ask("Climbing plant","A plant’s height is plotted in centimetres against weeks. At week 4 a tangent passes through (2, 34) and (6, 66). Estimate the growth rate at week 4 in centimetres per week.",
  "tgRate",[2,4,2,1],8,"Read the height change on the tangent and divide by the time difference.",
  "The line rises 66 − 34 = 32 cm in 6 − 2 = 4 weeks.","The rate at week 4 is about 8 cm per week. The plant’s height at week 4 is a different quantity.");

section("Compare a chord and a tangent",slope,12,[7,8,9],"A chord joins two points of a curve. Its gradient is an average over an interval. Move the second point closer to estimate the gradient at the first point.",
  ["Shrink the interval","On ~y=x^2~, from x = 1 to 2 the chord gradient is 3. From x = 1 to 1.5 it is 2.5. From x = 1 to 1.1 it is 2.1. The gradients approach 2. At zero step the calculation would divide by zero."]);
ask("First sighting","For ~y=0.5x^2~, draw a tangent at (1, 0.5). It passes through (0, −0.5) and (2, 1.5). Find the gradient from this line.",
  "tgAlign",[1,1,0.5,1,0,0],1,"Adjust the trial line and then fit the tangent. Count a run of 2.",
  "The rise is 1.5 − (−0.5) = 2.","The gradient is 2 ÷ 2 = 1.");
ask("Second sighting","On the same curve ~y=0.5x^2~, the tangent at (3, 4.5) passes through (2, 1.5) and (4, 7.5). Find the gradient there, then its increase from the gradient 1 at x = 1.",
  "tgAlign",[1,3,1,1,0,0],[3,2],"Read the two points on the new tangent before comparing.",
  "The gradient is (7.5 − 1.5) ÷ (4 − 2) = 3.","It has increased by 3 − 1 = 2.","ordered");
ask("Shorten the chord","For ~y=0.5x^2~, fix x = 1. The tangent gradient there is 1. Compute the chord gradients to x = 3 and then to x = 1.5. Give them in that order.",
  "tgSecant",[1,1,2,1],[2,1.25],"Use Shorten step twice. In each case divide the rise by that step.",
  "The fixed height is 0.5. The first gradient is (4.5 − 0.5) ÷ 2 = 2.","The next height is 1.125. The new gradient is (1.125 − 0.5) ÷ 0.5 = 1.25, closer to 1.","ordered");

section("Interpret a changing population",rate,6,[10,11],"A tangent gives the rate at one time. Multiplying by a short time step can give a local estimate, but the rate may change.",
  ["A local estimate","A town has 2400 residents. The tangent on a population graph suggests growth of 80 people per year. After three months an estimate is 2400 + 80 × 0.25 = 2420. Extending this line for decades could give a poor prediction."]);
ask("A village census","Time is measured in years. The village population is 1360 at year 4. The tangent there passes through (2, 1240) and (6, 1480). Estimate the growth rate at year 4 in people per year.",
  "tgRate",[3,4,2,1],60,"Choose two readings on the dashed line. Subtract the years as well as the populations.",
  "The tangent rises by 1480 − 1240 = 240 people in a horizontal interval of 4 years.","The estimated rate is 240 ÷ 4 = 60 people per year.");
ask("Half a year later","At year 4 a village has 1360 residents and its population is increasing at about 60 people per year. Which conclusions follow? Select all that apply.",
  "tgRate",[3,4,2,1],"A local estimate at year 4.5 is 1390|The rate may change","Use the tangent over just half a year. Compare it with the curve farther away.",
  "An extra half-year at this rate adds about 30 people, so 1360 + 30 = 1390 is an estimate.","The rate can change. The tangent cannot guarantee the population at another date.",
  ["A local estimate at year 4.5 is 1390","The population is 60 at year 4","The rate may change","The increase over ten years must be 600"]);

section("Draw before estimating",slope,8,[12,13],"Plot a smooth curve using a sensible scale. Lay a ruler through the point and adjust it until the nearby curve follows the line on both sides.",
  ["A tangent at a turn","Mark (−1, 1), (0, 0) and (1, 1) on ~y=x^2~. The segments from the origin to its neighbours have gradients −1 and 1. A smooth sketch has a horizontal tangent at the origin, with gradient 0."]);
ask("Build the graph","Make a table and draw ~y=x^2-4x+3~ from x = −1 to 5 at unit intervals. Give the heights at x = 1, 2 and 3 in that order. Use the model to check the turn.",
  "paTable",[2,-1,1,1,0],[0,-1,0],"Rewrite the rule as ~y=(x-2)^2-1~. Equal distances from 2 give equal heights.",
  "The seven heights are 8, 3, 0, −1, 0, 3 and 8.","The middle three values are 0, −1, 0. Draw a smooth U with its lowest point at (2, −1).","ordered");
ask("Use the falling branch","On ~y=x^2-4x+3~, draw a tangent at (1, 0). One careful drawing gives (0, 2) and (2, −2) on the line. Find the gradient from those readings.",
  "tgAlign",[4,1,0,1,1,1],-2,"The point (2, −2) is on the tangent. At x = 2 the curve has height −1.",
  "Read the signed rise as −2 − 2 = −4 and the run as 2 − 0 = 2.","This gives −4 ÷ 2 = −2. The minus sign agrees with the direction of the curve.");

section("Measure speed at an instant",rate,5,[14],"On a distance–time graph the gradient of the tangent gives the speed at that instant. A horizontal tangent means momentary rest.",
  ["Check the time unit","On a distance–time graph a tangent rises 90 m in 0.5 minutes. The time interval is 30 s. The estimated speed is 90 ÷ 30 = 3 m/s."]);
ask("Accelerating trolley","A trolley’s distance in metres is plotted against time in seconds. A tangent at 3 s passes through (1, 0.5) and (5, 20.5). Estimate the speed at 3 s in m/s.",
  "tgRate",[4,3,2,1],5,"Use the two points from the tangent even though the trolley follows a curve.",
  "The distance change on the line is 20.5 − 0.5 = 20 m over 5 − 1 = 4 s.","The speed is about 20 ÷ 4 = 5 m/s.");

section("Independent check",slope,6,[15,16,17],"Check the sign, the choice of line and the units.");
ask("Exit · a level tangent","For ~y=0.25x^3~ the tangent at the origin passes through (−2, 0) and (2, 0). What is its gradient?",
  "tgAlign",[3,0,1,2,0,0],0,"Subtract the heights. Does a horizontal tangent always mean a maximum or minimum?",
  "The rise is 0 and the run is 4, so the gradient is 0.","The curve still passes from negative to positive values. There is no turn at the origin.");
ask("Exit · choose a line","A curve passes through (2, 2) and (4, −4). Its tangent at (2, 2) passes through (1, 4) and (3, 0). Give the gradient of the chord joining the first two points and then the gradient at x = 2.",
  "tgSecant",[2,2,2,1],[-3,-2],"Use two points on the curve for the chord. Use two points on the tangent for the instant.",
  "The chord gradient is (−4 − 2) ÷ (4 − 2) = −3.","At x = 2 the tangent gradient is (0 − 4) ÷ (3 − 1) = −2.","ordered");
ask("Exit · back down the hill","At 5 km the tangent on a trail profile passes through (3 km, 430 m) and (7 km, 350 m). Give the signed rate of change of height in metres per kilometre.",
  "tgRate",[1,5,2,0],-20,"Keep both differences in the direction of increasing distance.",
  "The height change is 350 − 430 = −80 m over a run of 4 km.","The rate is −20 m/km. The negative sign indicates descent.");

export const gradientDeck=assemble(course[103],groups,cards,{model:"tgAlign",seed:[2,1,0,2,0,1]},{
  hook:"If two walkers are at the same height on opposite sides of a hill, are they climbing at the same rate?",
  objective:"Draw a tangent to estimate the gradient of a curve and explain what that gradient measures.",
  success:"I can distinguish a tangent from a chord, read a large triangle and interpret its signed gradient with units.",
  codes:"Extended · E2.12 · C3.3 / E3.3 · C2.9 / E2.9",
  homework:"Plot y = 4 − 0.5x² from x = −3 to 3 in half steps. Draw tangents at −2, 0 and 2. Mark two readings on each line, find each gradient and explain the symmetry. Compare with the gradient of the chord from −2 to 2.",
  examples,notes:[
    ["At a point","Use a smooth curve and a ruler. Turn the ruler through the point to match the local direction. A tangent may cross the curve."],
    ["Triangle","Choose two well-separated points on the tangent. Calculate ~m=\\frac{y_2-y_1}{x_2-x_1}~. Read axis values even when grid squares represent different amounts."],
    ["Signs","Rising gives a positive gradient, falling gives a negative gradient and horizontal gives zero. At a smooth turning point the gradient is zero. The converse can fail."],
    ["Over an interval","A chord gives an average rate. On a smooth curve a short chord can help estimate the local gradient. Never divide by a zero interval."],
    ["Units","Divide the vertical unit by the horizontal unit. Give a sensible estimate from a drawing and describe the sign in context."]
  ]
});
