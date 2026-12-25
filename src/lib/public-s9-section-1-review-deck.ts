import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-indices";

const index="s9SignedIndices",prism="s9Shelter",plot="s9PointCloud";
section("Check powers",reader,4,[1,2],
  "For each calculation predict the size before using index laws. A negative index is a reciprocal. Test your rule on a small whole-number example, then generalise for a non-zero base.",
  ["Undo three steps","Dividing by ~10^3~ moves three place values down. The same change is multiplication by ~10^{-3}~. So ~8\\times10^{-3}=0.008~."]);
ask("A small step","A microscope scale uses the factor ~10^{-4}\\times10^{-2}~. Give the combined index of 10.",index,[10,-4,-2,0,0],-6,
  "With a common base, add indices for a product.","We have ~-4+(-2)=-6~.","The factor is ~10^{-6}~, one millionth.");
ask("Compare two marks","Two lengths are ~10^{-3}~ m and ~10^{-5}~ m. How many times as long is the first?",index,[10,-3,-5,1,0],100,
  "Divide the first length by the second.","The exponent is ~-3-(-5)=2~.","The ratio is ~10^2=100~. Both lengths are small but their ratio is large.");
section("Measure the inside","lower-0862-s9-units-volume",4,[3],
  "A measured outside dimension can include two walls. Draw a section, locate every layer and model just the usable space.",
  ["A foam-lined case","An outside length of 25 cm includes 1.5 cm of foam at each end. The clear length is ~25-2(1.5)=22~ cm. Repeat independently in the other directions."]);
ask("A closed storage box","A sealed cuboid has outside dimensions 10 cm by 8 cm by 26 cm. Every wall, including base and lid, is 1 cm thick. Find the inside capacity in mL. Rotate the model of the space inside to check each dimension.","s9LayerPrism",[8,6,24,1,100,26,0],1152,
  "Remove 2 cm in each of three directions.","Inside lengths are 8, 6 and 24 cm. The cross-sectional area is 48 cm².","The volume is ~48\\times24=1152~ cm³. Each cubic centimetre is 1 mL.");
section("Plan a fair trial","lower-0862-s9-data-collection",4,[4],
  "Name the population, specify the sampling frame and look for groups that the trial could miss. Compare repeated draws and improve a biased method.",
  ["Two year groups","An investigation covers 80 pupils in one year and 120 in another. A proportional sample of 20 uses 8 and 12. Randomly draw the required number from each complete list."]);
ask("Two shelves","A library has 36 fiction titles and 24 information titles. A pilot uses the first 15 fiction titles to estimate average page count across all 60. Explain the risk. How many from each shelf should a proportional random sample of 15 contain, fiction first? Test the methods and suggest a follow-up question.","s9ReadingList",[1,3,2,0],[9,6],
  "Calculate each shelf’s share of 60.","The pilot excludes the information books, whose lengths might differ. Choose ~15(36/60)=9~ fiction and ~15(24/60)=6~ information books at random within each shelf.","Try the by-shelf method on several draws. A useful follow-up is whether the median page count differs by shelf.","ordered");
section("Compare the arcs","lower-0862-s9-circles-compound",3,[5],
  "The same fraction of a turn covers different distances on two parallel circular paths. Subtract the radii before multiplying by the angle fraction.",
  ["A semicircle","With radii 9 and 12 m, a half turn gives a difference of ~\\frac12\\times2\\pi(12-9)=3\\pi~ m."]);
ask("A staggered start","Two lanes have radii 18 m and 22 m. Each runner completes three quarters of a turn. How much farther does the outer runner travel? Give the coefficient of π in metres. Critique a claim that the difference is a complete circumference of radius 4 m.","s9CircularLanes",[18,4,0,270,0],6,
  "Check what fraction of the complete circle is run.","The complete difference would be ~2\\pi(22-18)=8\\pi~ m.","Only three quarters is run. The difference is ~6\\pi~ m, so the complete-circle claim overstates it.");
section("Locate the base","lower-0862-s9-expressions",5,[6,7],
  "When substituting a negative value, place it inside brackets. Trace the order of operations in each expression before comparing the results.",
  ["Read the power","At ~x=-2~, the expression ~3x^2~ gives ~3(4)=12~. Squaring ~3x~ instead gives ~(-6)^2=36~."]);
ask("Only the input is squared","Evaluate ~4x^2-5~ when ~x=-3~.","s9PowerBranches",[-3,4,-5,2,0],31,
  "The coefficient 4 is outside the square.","First ~(-3)^2=9~, then ~4(9)=36~.","Subtracting 5 gives 31.");
ask("Now square the product","At ~x=-3~, how much larger is ~(4x)^2-5~ than ~4x^2-5~?","s9PowerBranches",[-3,4,-5,2,0],108,
  "Track what changes when the 4 goes inside the brackets.","The first value is ~(-12)^2-5=139~. The second is ~4(9)-5=31~.","The difference is ~139-31=108~. Both expressions subtract the same 5.");

section("Plan a recording","lower-0862-s9-standard-form",4,[8],
  "Use decimal storage units here. A gigabyte holds a thousand megabytes. A rate multiplied by time gives a file size. Check the next whole file to justify a maximum.",
  ["A full minute","A stream at 2.5 MB each second uses ~2.5\\times60=150~ MB in a minute. Dividing by ~10^3~ gives 0.15 GB."]);
ask("A film archive","A recorder reserves 15% of a 6 GB card. Each film lasts 150 seconds at 2.4 MB per second. With 1 GB equal to 1000 MB, how many complete films fit?","s9FileBudget",[6000,15,360,12,0],14,
  "Convert the full card and keep the reserve untouched.","There are ~6\\times10^3\\times0.85=5100~ MB available. One film takes 360 MB.","Fourteen films take 5040 MB. Fifteen would need 5400 MB, so the maximum is 14.");
section("Read paired observations","lower-0862-s9-chart-choices",8,[9,10,11],
  "Check the observations as ordered pairs. Describe the pattern, mention exceptions and distinguish an association from a causal claim.",
  ["A downward trend","Points (1, 8), (2, 6), (3, 7) and (4, 3) show a generally falling pattern. A local rise is compatible with negative correlation."]);
const data="At distances 1 to 8 km in order, eight sensors record signal scores 10, 8, 9, 6, 5, 4, 3, 1. ";
ask("Locate the unusual rise",data+"Enter the two consecutive distances where the second score exceeds the first, in increasing order.",plot,[3,2,8,0],[2,3],
  "Move along the x-axis one kilometre at a time.","From 2 km to 3 km the reading rises from 8 to 9.","All other steps are downwards. The requested distances are 2 and 3 km.","ordered");
ask("Interpret the plot",data+"Choose the most precise description of the linear association.",plot,[3,4,8,0],"Strong negative",
  "Compare the general direction with the closeness to a line.","The points fall in a narrow descending band, with one small upward step.","They show strong negative association. A perfect line would require every point to fall on it.",["Strong positive","No visible trend","Strong negative","Perfect negative"]);
ask("What follows?",data+"A technician says distance alone determines the score everywhere. Which conclusion is best supported?",plot,[3,7,8,0],"Lower scores tend to occur farther away in this sample",
  "Consider other conditions such as obstacles.","This sample shows association. The study did not control for terrain, weather or equipment.","The data support a tendency within the sample. They cannot establish a sole cause or predict every future reading.",["A score of 0 is certain at 9 km","Moving away always reduces the score","Lower scores tend to occur farther away in this sample","Distance has no association with the scores"]);
section("Reconstruct a missing side","lower-0862-s9-pythagoras",3,[12],
  "The ridge of an isosceles triangular prism is above the midpoint of the base. Mark the right triangle inside the end before measuring its two sloping panels.",
  ["A triangular end","An end 14 cm wide and 24 cm high gives a half-width of 7 cm and a slope of ~\\sqrt{7^2+24^2}=25~ cm."]);
const packageShape="A closed right prism is 18 cm long. Each isosceles triangular end is 16 cm wide with perpendicular height 15 cm. ";
ask("The sloping edge",packageShape+"Find one sloping side of the end in cm.",prism,[16,15,18,1,2,0,24,0],17,
  "Use half the base in Pythagoras’ theorem.","The horizontal leg is 8 cm. The squared slope is ~8^2+15^2=289~.","The slant is 17 cm. It exceeds both perpendicular legs.");
section("Use the end twice","lower-0862-s9-surface-symmetry",6,[13,14],
  "Use the triangular end area once per centimetre to measure the contents. Use two ends plus the complete strip to measure the wrapping.",
  ["A short prism","An end of area 9 cm² and perimeter 18 cm extends through 7 cm. The volume is 63 cm³. Both ends and the strip use ~18+18(7)=144~ cm²."]);
ask("Inside the prism",packageShape+"Find the volume in cm³.",prism,[16,15,18,1,2,0,42,0],2160,
  "Calculate the area perpendicular to the 18 cm length.","The triangular area is ~16\\times15/2=120~ cm².","The volume is ~120\\times18=2160~ cm³.");
ask("Cover every face",packageShape+"Find the exact surface area in cm². Rotate the solid to check for missing panels.",prism,[16,15,18,1,2,0,29,0],1140,
  "Use both 17 cm slopes when finding the perimeter.","The strip covers ~(16+17+17)18=900~ cm² and the two ends cover ~2(120)=240~ cm².","In total the area is ~900+240=1140~ cm².");

section("Test exact measurements","lower-0862-s9-number-types",5,[15,16],
  "To overturn an ‘always’ claim it is enough to produce one reliable counterexample. Check the exact product before you decide whether it is rational.",
  ["A square tile","A square with side ~\\sqrt{17}~ m has irrational side length but rational area 17 m². Its perimeter is irrational because dividing ~4\\sqrt{17}~ by 4 recovers the irrational side."]);
ask("A rational area","A rectangle has sides ~\\sqrt{27}~ and ~\\sqrt{48}~ in metres. Find its area in m². Explain what this shows about the claim that irrational sides always give irrational area.","s9RootFigure",[27,48,0,0],36,
  "Check for common square-root factors.","The lengths are ~3\\sqrt3~ and ~4\\sqrt3~. Both are irrational.","The area is ~12(3)=36~ m². This single counterexample disproves the claim.");
ask("A different rectangle","A rectangle measures ~\\sqrt{27}~ m by ~\\sqrt{12}~ m. Which measurements are irrational, in m or m²? Choose all that apply.","s9RootFigure",[27,12,0,0],"Perimeter|Diagonal",
  "Simplify the sides, then add, multiply or use Pythagoras.","The area is ~\\sqrt{324}=18~ m². The perimeter is ~2(3\\sqrt3+2\\sqrt3)=10\\sqrt3~ m.","The diagonal is ~\\sqrt{39}~ m. Both perimeter and diagonal are irrational.",["Area","Perimeter","Diagonal"]);
section("Read an overlapping survey","lower-0862-s9-outcomes",7,[17,18,19],
  "Place each respondent in one region. Keep the person who chose both in view when deciding which counts are disjoint. Use the correct total for a uniform selection.",
  ["Two activities","If 5 pupils only code, 8 only draw and 3 do both, then 16 pupils do at least one. Only ~5+8=13~ do exactly one."]);
const survey="Of 48 volunteers, 27 garden, 21 cook and 12 do both. Choose one volunteer uniformly. ";
ask("At least one activity",survey+"What is the probability of gardening or cooking?","peVenn",[15,12,9,12,1],"3/4",
  "Each of the twelve is counted in both totals.","There are ~27+21-12=36~ volunteers doing at least one.","The chance is ~36/48=3/4~.");
ask("Separate the regions",survey+"Enter the probability of doing exactly one activity and then the probability of doing neither.","peVenn",[15,12,9,12,3],["1/2","1/4"],
  "Remove the people doing both from each category.","Garden only has 15 and cook only has 9. Together they give ~24/48=1/2~.","There are ~48-36=12~ doing neither. Their probability is ~12/48=1/4~.","ordered");
ask("One missing piece","For two events, the chance of A is 0.54, of B is 0.35 and of at least one is 0.75. Find the probability that both occur.","peVenn",[40,14,21,25,2],0.14,
  "Compare the sum with the union.","The separate probabilities sum to 0.89. This counts every shared result twice.","The extra ~0.89-0.75=0.14~ is the overlap. The events are not mutually exclusive.");
section("Exit check",reader,7,[20,21,22],
  "Use a second method as a check. Decide whether a negative index reverses a scale, an edge belongs to a face and a count includes an overlap.");
ask("Exit · A quotient","Find the value of ~2^{-2}\\div2^{-5}~.",index,[2,-2,-5,1,0],8,
  "Subtract the entire second index.","The resulting index is ~-2-(-5)=3~.","This gives 8. As a fraction check, ~\\frac14\\div\\frac1{32}=8~.");
ask("Exit · Include just one end","A triangular shelter is 6 m long. Its isosceles end is 8 m wide and 3 m high. Cover the two sloping panels and one triangular end. Leave the floor and other end open. Find the area in m².",prism,[8,3,6,0,1,0,35,0],72,
  "One slope has legs 4 m and 3 m in the end view.","The slope is 5 m, so the side panels cover ~2(5)(6)=60~ m².","One end adds ~8(3)/2=12~ m². The total is 72 m².");
ask("Exit · Check a claim","In a group of 30, 18 speak one language A and 12 speak another language B. Four speak both. A student claims every person speaks A or B. How many people actually speak neither?","peVenn",[14,4,8,4,4],4,
  "Check whether the language groups are disjoint.","The union contains ~18+12-4=26~ people.","There are ~30-26=4~ people outside the two groups. The claim fails.");

export const sectionOne9Deck=assemble(lowerLessons[196],groups,cards,{model:index,seed:[10,-4,-2,0,0]},{
  hook:"Can you check a storage plan, a survey and a package design using the same habit of testing assumptions?",
  objective:"Connect powers, geometric measurement, sampling, data interpretation, exact roots and probability across the first ten chapters.",
  success:"I can defend a calculation with units, improve a sampling method and challenge a claim with precise evidence.",
  codes:"9Ni.01 · 9Ni.02 · 9Np.01 · 9Ae.01 · 9Gg.01 · 9Gg.04 · 9Gg.05 · 9Gg.10 · 9Ss.01 · 9Ss.02 · 9Ss.05 · 9Sp.01",
  homework:"Choose two questions from different chapters. For each, change one measurement or assumption, predict what will change and check with the model. Write one plausible incorrect solution and explain the first step that needs correcting.",
  examples,notes:[
    ["Powers","For a common non-zero base, subtract the denominator index from the numerator index when dividing."],
    ["Measurement","Measure the space or surface actually requested. Label units, then check dimensions."],
    ["Data","Question a sampling frame and distinguish association from evidence of a cause."],
    ["Exact values","Test square factors before approximating irrational lengths."],
    ["Outcomes","Separate overlapping sets into distinct regions. Check the total before dividing."]
  ]
});
