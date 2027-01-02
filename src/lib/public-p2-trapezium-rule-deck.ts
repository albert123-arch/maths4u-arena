import {advancedLessons} from "./public-advanced-lessons";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {P2TrapeziumRuleModel} from "./public-p2-trapezium-rule-tools";

const {groups,cards,examples,section,ask}=lessonCards<P2TrapeziumRuleModel>();
const strips="p2Strips",weights="p2NodeWeights",table="p2Ordinates",gap="p2ChordError",refine="p2Refine";
const start=(probe:number,i=0,j=0)=>[probe,i,j,0];
const direction=["Overestimate","Underestimate","Exact","Cannot tell"];

section("Turn a chord into an area",undefined,10,[1,3,5],
  "Divide ~[a,b]~ into ~n~ equal strips, each of width ~h=(b-a)/n~. At ~x_k=a+kh~, write ~y_k=f(x_k)~. Replace the curve between two neighbours by the straight chord joining them.",
  ["One strip of a canal","At stations 3 m apart the water is 1.2 m and 2 m deep. A straight bed between them gives a trapezium of area ~3(1.2+2)/2=4.8~ square metres. The mean depth times the spacing is exact for that segment. If the bed dips below the chord, more water fits."]);
ask("Count the stations","A survey spans ~-2\\le x\\le 7~ in six equal strips. Give the strip width, then the number of heights recorded, including both ends.",
  strips,start(6,0,1),["3/2",7],"Mark both boundaries of the first strip. Each extra strip adds one new boundary.",
  "The interval has length ~7-(-2)=9~, so ~h=9/6=3/2~.",
  "The heights run from ~y_0~ to ~y_6~. There are seven readings.","ordered");
ask("Missing station","Seven readings are evenly spaced from ~x=-1~ to ~x=2~. Give the x-coordinate of the fourth reading.",
  strips,start(6), "1/2","The first reading is at index zero.",
  "Seven readings make six intervals, so ~h=(2+1)/6=1/2~.",
  "The fourth station is three steps from the start, at ~-1+3/2=1/2~.");
ask("Flow in one interval","A pump delivers 8 litres per minute at minute 2 and 14 litres per minute at minute 7. Use a single straight chord to estimate the volume delivered between the readings, in litres.",
  strips,start(1,1,1),55,"The parallel sides on a rate graph are the two rates.",
  "A linear change has mean rate ~(8+14)/2=11~ litres per minute.",
  "The elapsed time is ~7-2=5~ minutes. The estimated volume is ~5\\times11=55~ litres.");
ask("Recover an endpoint","A trapezium of width ~0.8~ has area ~5.2~. The left height is 4. Find the right height.",
  strips,start(1,0,1),9,"Divide the area by the width to get the mean height.",
  "The mean height is ~5.2/0.8=6.5~. Both heights together must total 13.",
  "Writing ~4+y_1=13~ gives ~y_1=9~.");
ask("Join two strips","At ~x=0,2,4~ a curve has heights ~1,2,5~ respectively. Add the two trapezium areas to estimate the integral from 0 to 4.",
  strips,start(2,0,1),10,"Use each consecutive pair of heights with the same width.",
  "On the first strip the area is ~2(1+2)/2=3~. On the next it is ~2(2+5)/2=7~.",
  "The estimate is ~3+7=10~. The middle height entered both areas.");

section("Weigh the readings",undefined,11,[6,7,9,10],
  "Adding the strips gives ~T_n=\\tfrac h2[y_0+2(y_1+\\cdots+y_{n-1})+y_n]~. The first and last heights belong to one strip each. Every other height belongs to two.",
  ["Walk along a roof","A roof profile has heights 2, 5, 4 and 1 m at 1.5 m intervals. Pairwise sums are 7, 9 and 5. The same total comes from ~2+2(5+4)+1=21~. Multiply once by ~1.5/2~ to estimate the area as ~15.75~ square metres."]);
ask("Track the centre","Five equally spaced heights are ~1,3,4,2,5~. Give the multiplier of 4 inside the bracket, then the value of the entire bracket before multiplying by ~h/2~.",
  weights,start(2,0,1),[2,24],"Move the highlighted node to the middle and count its neighbours.",
  "The height 4 belongs to the second and third strips, so its multiplier is 2.",
  "The bracket is ~1+2(3+4+2)+5=24~.","ordered");
ask("A narrow channel","The widths of a channel in metres are ~1,3,4,2,5~ at successive stations half a metre apart. Estimate the plan area in square metres.",
  weights,start(1,1,1),6,"Check whether the given spacing is h or half of h.",
  "The end widths sum to 6 and the three inner widths sum to 9. The bracket is ~6+2(9)=24~.",
  "Here ~h=0.5~, so ~T_4=(0.5/2)24=6~ square metres.");
ask("One reading is wrong","The spacing is ~0.4~. An internal reading was entered as ~7.1~ instead of ~5.6~. By how much must the estimate be reduced?",
  weights,start(3), "3/5","Only one recorded height changes, but it contributes to two strips.",
  "The height is too large by ~7.1-5.6=1.5~. The error in the bracket is twice this.",
  "Reduce the estimate by ~(0.4/2)\\times 3=0.6~.");
ask("A missing sensor value","At times ~0,2,4,6~ seconds the speeds in metres per second are ~3,v,9,5~. A trapezium estimate gives 38 m travelled. Find v.",
  weights,start(1,0,1),6,"Factor out half the spacing before solving for the missing height.",
  "Here ~h/2=1~, so ~38=3+2(v+9)+5=26+2v~.",
  "Thus ~2v=12~ and ~v=6~ metres per second. Using the three strips gives ~9+15+14=38~.");
ask("Uneven sampling","Samples at ~x=0,1,4~ have heights ~2,8,4~. Join neighbours by chords. Use the actual widths to estimate the integral.",
  weights,start(0,1),23,"The widths differ. Work with two separate trapezia.",
  "The first strip has width 1 and area ~1(2+8)/2=5~.",
  "The second has width 3 and area ~3(8+4)/2=18~. The total is ~5+18=23~.");

section("Calculate the ordinates",undefined,10,[11,12,13,15],
  "An ordinate is a y-coordinate. Make a row of equally spaced inputs first. Evaluate the heights at full calculator precision, use radians for trigonometry and round only the final result.",
  ["A varying response","Estimate ~\\int_0^1\\cos(x^2)\\,dx~ with two strips. The nodes are 0, 0.5 and 1. The bracket is ~1+2\\cos(0.25)+\\cos(1)~ in radians. Multiplying by ~1/4~ gives ~0.8695318\\ldots~, or 0.870 to 3 decimal places."]);
ask("Four reciprocal strips","Estimate ~\\int_0^1\\frac{1}{1+x}\\,dx~ using four equal strips. Give the result to 4 decimal places.",
  table,start(2,0,1),"0.6970","Write the interior heights as fractions to avoid rounding.",
  "The step is ~1/4~. The five heights are ~1,4/5,2/3,4/7,1/2~.",
  "Multiply ~1+2(4/5+2/3+4/7)+1/2~ by ~1/8~. This gives ~0.6970238\\ldots~, which rounds to 0.6970.","precision");
ask("Root at each station","Use four equal strips for ~\\int_0^1\\sqrt{1+x}\\,dx~. Enter the estimate to 4 decimal places.",
  table,start(4,1,1),"1.2182","Add 1 before taking each square root.",
  "The endpoints contribute ~1+\\sqrt2~. The inner sum is ~\\sqrt{1.25}+\\sqrt{1.5}+\\sqrt{1.75}~.",
  "Double the inner sum, add the endpoints and multiply by ~0.125~. The estimate ~1.2181903\\ldots~ rounds to 1.2182.","precision");
ask("An angle step","Use three equal strips to estimate ~\\int_0^{\\pi/2}\\sin x\\,dx~. Give the estimate to 3 decimal places.",
  table,start(3,2,1),"0.977","Find h in radians. Each internal angle gives a familiar exact sine.",
  "The step is ~\\pi/6~. At ~0,\\pi/6,\\pi/3,\\pi/2~ the heights are ~0,1/2,\\sqrt3/2,1~.",
  "So ~T_3=(\\pi/12)(2+\\sqrt3)=0.9770486\\ldots~. The required estimate is 0.977.","precision");
ask("Decay across a screen","Brightness is modelled by ~e^{-x^2}~. Estimate its integral from 0 to 1 using four equal strips, to 3 decimal places.",
  table,start(4,3,1),"0.743","Square x first. The exponent is negative except at the origin.",
  "The inputs are ~0,1/4,1/2,3/4,1~. The inside heights are ~e^{-1/16},e^{-1/4},e^{-9/16}~.",
  "Add twice their sum to ~1+e^{-1}~ and divide by 8. This gives ~0.7429840\\ldots~, or 0.743.","precision");
ask("A shifted interval","Apply the rule to ~\\int_1^2\\ln x\\,dx~ with four equal strips. Give the estimate to 4 decimal places.",
  table,start(4,4,1),"0.3837","Begin the input row at 1. The logarithm of 1 is zero.",
  "The internal nodes are ~1.25,1.5,1.75~. The endpoint sum is ~0+\\ln 2~.",
  "Multiply ~2(\\ln 1.25+\\ln 1.5+\\ln 1.75)+\\ln 2~ by ~1/8~. The result is ~0.3836995\\ldots~, giving 0.3837.","precision");

section("Read the error from a sketch",undefined,10,[16,17,19],
  "Sketch the curve and draw a chord over each strip. Wherever a chord is above the curve, its signed contribution is too large. Below the curve it is too small. Check the whole interval before giving a direction.",
  ["A falling graph can bulge either way","Compare ~y=1/(1+x)~ and ~y=\\sqrt{1-x}~ on ~[0,1]~. At the midpoint their end chords have heights ~3/4~ and ~1/2~. The curves have heights ~2/3~ and ~1/\\sqrt2~. Sketches show the first chord stays above its curve and the second stays below. Both curves fall, but the first estimate is high and the second low."]);
ask("A rising bowl","Sketch ~y=1+x^2/4~ for ~0\\le x\\le4~. Join the samples at ~x=0,2,4~. How does the estimate compare with the integral?",
  gap,start(2),"Overestimate","Compare the solid curve with each dashed chord between the sample points.",
  "The bowl bends upwards. For instance, the first chord has height ~1.5~ at ~x=1~, where the curve has height ~1.25~.",
  "Both chords stay above the curve inside their strips. Adding these extra areas gives an overestimate.",direction);
ask("A rising arch","Sketch ~y=1+2x-x^2/4~ on ~[0,4]~ and draw four equal strips. Which description fits the estimate?",
  gap,start(4,1),"Underestimate","Follow the arch from left to right as its slope becomes less steep.",
  "The graph rises but bends down. The first chord passes through ~(0,1)~ and ~(1,2.75)~. At ~x=0.5~ it lies below the curve.",
  "The other chords also lie below the arch. Each omits a positive gap, giving an underestimate.",direction);
ask("Reverse the horizontal axis","Use two strips for ~y=1+(4-x)^2/4~ from 0 to 4. Predict the direction of error from the reflected sketch.",
  gap,start(2,0,1),"Overestimate","Compare the picture with the rising bowl. Track the gaps when you reflect it.",
  "The values now run from 5 through 2 to 1. The reflection exchanges the two strips without changing the vertical position of a chord relative to its curve.",
  "The chords are still above the curve. The estimate is too large even though the graph falls.",direction);
ask("Below the axis","Translate the bowl ~y=1+x^2/4~ down by 6. For ~\\int_0^4(x^2/4-5)\\,dx~, classify the two-strip estimate of the signed integral.",
  gap,start(2),"Overestimate","Compare signed values. Subtracting the same constant from both heights leaves their gap intact.",
  "The translated chords are closer to the axis than the curve. The heights are ~-5,-4,-1~, so ~T_2=-14~.",
  "The curve gives ~28/3-24=-44/3~. Since ~-14>-44/3~, this is an overestimate of the integral. The unsigned area would be underestimated.",direction);
ask("A straight profile","A sensor follows ~y=5-x~ on ~[0,4]~. Classify the estimate for any positive number of equal strips.",
  gap,start(3,2,1),"Exact","Place two points on the line, then draw their chord.",
  "Every chord lies on the graph. No gaps occur anywhere, regardless of the width.",
  "The entire trapezium has area ~4(5+1)/2=12~. Subdividing preserves that value exactly.",direction);

section("Spend the next readings wisely",undefined,12,[21,22,24,27],
  "Double the number of strips by inserting one midpoint in each old strip. The old nodes retain their weights but the common factor halves. The new values are all interior. Compare the new result with your sketch.",
  ["Four extra samples","Suppose ~T_4=9.5~ with width 1. The four new heights sum to 9.25. The old contribution halves to 4.75. The new heights contribute ~0.5(9.25)=4.625~, giving ~T_8=9.375~. Keep the original readings so that rounding does not compound."]);
ask("Which readings are new?","An estimate on ~[0,4]~ uses four equal strips. Which x-coordinates must be sampled to make eight equal strips while keeping all existing readings?",
  refine,start(4,0,0),"0.5|1.5|2.5|3.5","Write the old nodes first. Find the midpoint of each adjacent pair.",
  "The old nodes are ~0,1,2,3,4~. A new node sits half a unit beyond the start of each old strip.",
  "Measure only at ~0.5,1.5,2.5,3.5~. The five original measurements are still used.",["0","0.5","1.5","2","2.5","3.5"]);
ask("Bisect a bowl","For ~y=1+x^2/4~ on ~[0,4]~, the estimate with two strips is 10. Find the new value with four strips.",
  refine,start(2,0,1),"19/2","Reuse half the old estimate. The new nodes are at 1 and 3.",
  "The old width was 2. The new internal heights are ~5/4~ and ~13/4~. Their combined contribution is ~1(5/4+13/4)=9/2~.",
  "The old nodes contribute ~10/2=5~, so the new estimate is ~5+9/2=19/2~.");
ask("Recover a sum","A set of three strips has width ~0.8~ and ~T_3=12.4~. With six strips ~T_6=12.0~. Find the sum of the three inserted heights.",
  refine,start(3,1,1),"29/2","Let S be their sum. Each has weight 2 inside the new bracket.",
  "The new width is ~0.4~. With the old term halved, ~12=6.2+0.4S~.",
  "Therefore ~S=(12-6.2)/0.4=14.5~.");
ask("Measure the improvement","For the bowl on ~[0,4]~, the exact integral is ~28/3~. Two strips give 10 and four give ~19/2~. Divide the first absolute error by the second.",
  refine,start(2,0,1),4,"Find each error as an exact fraction before dividing.",
  "The first error is ~10-28/3=2/3~. The second is ~19/2-28/3=1/6~.",
  "The ratio is ~(2/3)/(1/6)=4~. This comparison uses the given curve and exact integral.");
ask("Estimate from below","For the arch ~1+2x-x^2/4~ from 0 to 4, find the two-strip estimate, then the four-strip estimate.",
  refine,start(2,1,1),[14,"29/2"],"The heights at the two ends are 1 and 5. Start with the point at 2.",
  "At ~x=2~ the height is 4. The coarse estimate is ~1+2(4)+5=14~.",
  "The inserted heights are ~11/4~ and ~19/4~. Add their sum to ~14/2~ to get ~29/2~. Both estimates lie below ~44/3~.","ordered");
ask("Two gaps cancel","For ~f(x)=3+x^3~ on ~[-1,1]~, find the two-strip estimate and then its signed error ~T_2-\\int_{-1}^1 f(x)\\,dx~.",
  refine,start(2,2,1),[6,0],"The cubic term changes sign under reflection in the origin.",
  "The heights are ~2,3,4~ and the width is 1. Thus ~T_2=(2+6+4)/2=6~.",
  "The constant contributes 6 to the integral and the cubic contributes zero by symmetry. The arch on the left and bowl on the right give opposite errors, so the signed error is zero.","ordered");
ask("What can a sketch certify?","A sketch shows a chord below the curve on one strip and a chord above it on another. The sizes of these two gaps are unknown. What can you conclude about the total estimate?",
  refine,start(2,2),"Cannot tell","Imagine increasing the size of only one gap while keeping the measured endpoints fixed.",
  "The strip errors have opposite signs. The larger gap in area determines the sign of their sum.",
  "Either gap could dominate, or the areas could cancel. Mixed curvature alone does not decide the total.",direction);

section("Check the estimate",undefined,7,[28,29,30],
  "Check the interval, number of strips and endpoint weights. Compare the chords with the curve, then state which quantity you have estimated and give the requested precision.",
  ["A quick reasonableness test","For a positive height between 2 and 5 over length 3, both the integral and the trapezium estimate must be between 6 and 15. A reported estimate of 22 suggests a missing factor of one half. Inspect the bracket before rounding."]);
ask("Exit · read the spacing","A cross-section has heights ~2,4,7,3,1~ metres at five evenly spaced points along a 6 m base. Estimate its area in square metres.",
  weights,start(4),"93/4","Count the gaps along the base before multiplying the bracket.",
  "Four strips give ~h=6/4=1.5~. The bracket is ~2+2(4+7+3)+1=31~.",
  "The estimate is ~0.75(31)=23.25~ square metres.");
ask("Exit · read the chord","Sketch ~y=\\sqrt{1+x}~ on ~[0,1]~. Which way does a trapezium estimate with two equal strips err?",
  table,start(2,1),"Underestimate","Sketch a rising curve that gradually flattens and join the sample points.",
  "The graph bends down throughout. The chords from 0 to ~1/2~ and from ~1/2~ to 1 both run below the graph.",
  "The trapezia miss the area between the chords and the curve. The estimate is too small.",direction);
ask("Exit · audit a calculator","Use four equal strips to estimate ~\\int_0^2\\frac{1}{1+x^2}\\,dx~. Give your result to 4 decimal places.",
  table,start(4,5,1),"1.1038","Evaluate the square before adding 1. Keep all five values until the last line.",
  "The width is ~1/2~. The heights are ~1,4/5,1/2,4/13,1/5~.",
  "The estimate is ~\\tfrac14[1+2(4/5+1/2+4/13)+1/5]=1.103846\\ldots~, giving 1.1038.","precision");

export const p2TrapeziumRuleDeck=assemble(advancedLessons.find(l=>l.id==="p2TrapeziumRule")!,groups,cards,
  {model:strips,seed:start(2,0,1)},{
    hook:"A survey team has measured the depth of a canal at a few points. Join the readings, estimate the cross-section and decide whether the water could be deeper between them.",
    success:"I can choose a width, weight the readings, calculate an estimate and justify its direction with chords.",
    objective:"Estimate definite integrals with the trapezium rule, read the sign of the error from a sketch and compare estimates after inserting midpoints.",
    codes:"9709 P2 · 2.5 Integration · The trapezium rule and estimation error",
    homework:"Depths of 1, 2.5, 3 and 2 m are recorded at 2 m intervals. Estimate the cross-section. Use four strips for ~\\int_0^2\\sqrt{4+x}\\,dx~ to 3 decimal places and justify the direction of error. For ~y=2+x^2~ on ~[0,2]~, compare one strip and two strips with the exact integral.",
    examples,notes:[
      ["Width","Use ~h=(b-a)/n~ for n equal strips and record ~n+1~ heights."],
      ["Weights","Give each end weight 1 and each internal height weight 2. Multiply their weighted sum by ~h/2~."],
      ["Accuracy","Keep full calculator values. Check angle mode before using a trigonometric function."],
      ["Chords","Above the curve gives a positive signed error. Below gives a negative one. Opposite errors may cancel."],
      ["Refine","If M is the sum of midpoint heights, ~T_{2n}=(T_n+hM)/2~ using the old h."]
    ]
  });
