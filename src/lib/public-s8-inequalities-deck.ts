import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-equations-intervals";

section("Where does the ray start?",reader,8,[1,2,4,6,7,10],"Mark a boundary and choose the direction. Distinguish a real value from the nearest allowed integer.",
  ["A temperature limit","The statement ~t>-3~ excludes −3 itself. Draw a ring there and shade to the right. The number −2.9 qualifies. The least integer is −2. Changing the sign to ~\\ge~ adds exactly one number, −3."]);
ask("First two beyond a ring","A ring at 3 sends a ray to the right. Give the two smallest integers on it, in increasing order.","s8Ray",[3,1,0,2],[4,5],
  "The centre of a ring is excluded.","The ray represents ~x>3~, so start one integer beyond three.","The first two integers are four and five.","ordered");
ask("From ray to segment","Read the interval ~-4\\le x<3~. Give the least and greatest integers that belong, in order.","s8Range",[-4,3,1,0,1,0],[-4,2],
  "Check whether equality is allowed at each end.","The lower sign permits −4. The upper sign excludes 3.","The range of integers starts at −4 and ends at 2.","ordered");
ask("A probe just inside","What is the greatest integer strictly less than −1.25?","s8Ray",[-1.25,0,0,-1],-2,
  "Greater integers are farther right, even below zero.","The integer −1 lies to the right of the boundary.","Moving left reaches −2 first.");
ask("Four choices on a segment","List every integer in ~-2<x\\le 2~.","s8Range",[-2,2,0,1,-2,0],[-1,0,1,2],
  "Count through zero.","Start with −1 because the lower end is open.","Zero, one and two finish the list. The upper end is included.");
ask("The lid closes","An interval changes from ~1<x<6~ to ~1<x\\le6~. How many additional real values are allowed?","s8Range",[1,6,0,0,6,0],1,
  "Use the upper-end control and test six.","All the values below six keep their original status.","Only the number six joins the interval.");
ask("Only negative members","List the integers satisfying ~-7\\le n<-3~.","s8Range",[-7,-3,1,0,-3,0],[-7,-6,-5,-4],
  "Start at the more negative end.","Include −7 and move in steps of one.","Stop at −4 because −3 is excluded.");
ask("At most","A lift accepts a mass m of at most 8 tonnes. Which condition states its upper limit?","s8Ray",[8,0,1,7],"m ≤ 8",
  "The wording includes the exact limit.","Smaller values are allowed, so the ray points left.","Eight itself is allowed, giving a solid point.",["m < 8","m ≥ 8","m ≤ 8"]);
ask("Above zero","Which number belongs to ~x>0~ and fails ~x\\ge1~?","s8Ray",[0,1,0,0],"0.25",
  "A number can be positive and less than one.","The number must lie strictly between zero and one.","Only 0.25 is in that gap.",["0","0.25","1","−0.25"]);
ask("An unlimited direction","What is the greatest integer allowed by ~x\\le-5~?","s8Ray",[-5,0,1,-6],-5,
  "The solid boundary itself can be tested.","Every number farther right is too large.","The greatest allowed integer is −5. The ray continues without a least integer.");
ask("Describe a half-line","A solid point is drawn at −2 with an arrow to the right. Which rule fits?","s8Ray",[-2,1,1,1],"x ≥ −2",
  "Read the arrow and then check the point.","The arrow means greater values. The solid point keeps equality.","The rule includes −2 and every larger number.",["x > −2","x ≤ −2","x ≥ −2"]);

section("Write and read both ends",reader,10,[11,13,15,17,19,21,23],"Draw the four combinations of ends. Translate between a description, a number line and a paired inequality.",
  ["A delivery window","A parcel arrives at least 2 hours and less than 5 hours after dispatch. For time t the rule is ~2\\le t<5~. Draw a filled point at 2, a ring at 5 and a line between. The time 4.9 hours qualifies."]);
ask("Two open ends","Sketch rings at −5 and 2, joining them by a line. Choose its rule.","s8Range",[-5,2,0,0,2,0],"−5 < x < 2",
  "Each ring excludes one boundary.","The lower condition is ~-5<x~ and the upper one is ~x<2~.","Both signs must be strict.",["−5 ≤ x < 2","−5 < x < 2","−5 < x ≤ 2"]);
ask("The second end belongs","The interval extends from an open point at 1 to a filled point at 7. Which rule describes it?","s8Range",[1,7,0,1,7,0],"1 < x ≤ 7",
  "Check one and seven separately.","One fails the test but seven passes.","The lower sign is strict and the upper sign allows equality.",["1 < x ≤ 7","1 ≤ x < 7","1 < x < 7"]);
ask("A closed band","A sensor accepts readings from −6 to −1 including both limits. Choose the interval.","s8Range",[-6,-1,1,1,0,0],"−6 ≤ x ≤ −1",
  "A value at either limit should pass.","Put the more negative number on the left.","Use two signs allowing equality.",["−6 < x ≤ −1","−1 ≤ x ≤ −6","−6 ≤ x ≤ −1"]);
ask("Reverse the order","Rewrite ~4>x\\ge-2~ with the least number on the left.","s8Range",[-2,4,1,0,4,0],"−2 ≤ x < 4",
  "Read both comparisons from right to left.","The lower end −2 belongs. Four is excluded.","Put x between them and keep both comparisons true.",["−2 < x ≤ 4","−2 ≤ x < 4","−2 ≤ x ≤ 4"]);
ask("How many solid ends?","Sketch ~-3<x\\le4~. How many boundary marks are filled?","s8Range",[-3,4,0,1,0,0],1,
  "Look for an equality bar.","The mark at −3 is open and the mark at four is closed.","Exactly one boundary is filled.");
ask("Measure the span","The real interval ~-4\\le x\\le5~ includes its endpoints. What is its length?","s8Range",[-4,5,1,1,1,0],9,
  "Measure the gaps between unit marks.","From −4 to zero there are four units. From zero to five there are five.","The span is nine units even though it contains ten integers.");
ask("A value between integers","How many integers satisfy ~6<x<7~?","s8Range",[6,7,0,0,6.5,0],0,
  "Can the next integer after six be used?","The two bounds are consecutive integers and both are excluded.","There are no integers. Real values such as 6.5 still belong.");
ask("Integer or real?","What is the least real number that satisfies ~x>4~?","s8Ray",[4,1,0,4.25],"No least value",
  "For any trial above four, try halfway back towards four.","If x exceeds four then ~(x+4)/2~ also exceeds four and is smaller.","No least real number exists. The least integer is five.",["4","4.01","5","No least value"]);
ask("Entry ages","Entry requires an age a in years of at least 6 and below 10. Choose the condition for an exact age.","s8Range",[6,10,1,0,9.75,0],"6 ≤ a < 10",
  "Test a sixth birthday and a tenth birthday.","The sixth birthday qualifies and the tenth does not.","The younger limit is closed and the older limit is open.",["6 < a ≤ 10","6 ≤ a < 10","6 ≤ a ≤ 10"]);
ask("Heights in a tray","A tray fits a part whose height h in cm exceeds 3 and is no greater than 8. Which rule fits?","s8Range",[3,8,0,1,2,0],"3 < h ≤ 8",
  "Exceeds means strictly greater.","Three is excluded while eight is permitted.","Keep the ring at the lower end and fill the upper end.",["3 < h < 8","3 ≤ h < 8","3 < h ≤ 8"]);
ask("Exactly two integers","Which real interval has exactly two integer members? Sketch it and mark them.","s8Range",[2,5,0,0,3.5,0],"2 < x < 5",
  "First write down all integers from two through five.","With both ends closed the list is 2, 3, 4, 5. Removing just one leaves three.","Removing both leaves 3 and 4.",["2 < x < 5","2 ≤ x < 5","2 ≤ x ≤ 5"]);
ask("Every solution is negative","Which rule allows only negative numbers and includes −4?","s8Range",[-4,0,1,0,-4,0],"−4 ≤ x < 0",
  "Zero must fail the test.","The left sign must keep −4 and the right sign must remove zero.","The resulting interval contains negative values only.",["−4 < x < 0","−4 ≤ x ≤ 0","−4 ≤ x < 0"]);
ask("Compare the ends","Count the integers in ~-2<x<4~ and then in ~-2\\le x\\le4~. Give the two counts in order.","s8Range",[-2,4,0,0,0,0],[5,7],
  "Switch both rings to solid points.","The first list is −1, 0, 1, 2, 3.","The second adds both −2 and 4. The counts are five and seven.","ordered");

section("Preserve the solution set",reader,8,[24,26,27,29,30],"Use a boundary and a test point to check equivalent rules. Undo additions and positive scale factors.",
  ["The same ray in two forms","If ~3x+1\\le13~, subtract one and divide by positive three. The result ~x\\le4~ includes four and excludes five. The boundary machine finds four. Test a value on each side to determine the direction."]);
ask("The same ray","Which condition has exactly the same real solutions as ~x>2~?","s8Ray",[2,1,0,2.5],"2 < x",
  "Test two, then a value between two and three.","The comparison can be read in either direction if the sign also turns.","The rule ~2<x~ includes 2.5 and excludes 2.",["x ≥ 3","2 < x","2 ≤ x"]);
ask("A claim about integers","For integer n, which condition is equivalent to ~n<5~?","s8Ray",[5,0,0,4],"n ≤ 4",
  "Identify the greatest integer below five.","Four is included and no integers lie strictly between four and five.","For integers the closed ray ending at four has the same members.",["n < 4","n ≤ 5","n ≤ 4"]);
ask("Spot the change","Which value proves that ~x\\le1~ and ~x<2~ give different sets of real numbers?","s8Ray",[1,0,1,1.5],"1.5",
  "Look inside the gap between the two bounds.","Both rules include one and exclude two.","The value 1.5 is below two and above one. Only the second rule accepts it.",["1.5","1","2","−1"]);
ask("Reverse the machine","For ~4x+3<31~, give the boundary x and the greatest allowed integer.","lnMachine",[4,3,31,0],[7,6],
  "The machine solves equality at the edge. Read the strict sign afterwards.","Remove three and divide by four to find ~x<7~.","The edge is seven and six is the last integer before it.","ordered");
ask("A minimum score","A score ~3x+2~ must be at least 20. Give the least integer x and the score for that value.","lnMachine",[3,2,20,0],[6,20],
  "Equality is enough for the minimum.","The rule ~3x+2\\ge20~ gives ~3x\\ge18~, hence ~x\\ge6~.","An input of six gives 20.","ordered");
ask("A strict capacity","A bag weighs 1 kg empty. Each item weighs 2 kg. The load including the bag must weigh less than 16 kg. Give the maximum item count and the mass in kg then.","lnMachine",[2,1,16,0],[7,15],
  "Locate the boundary, then choose a whole number below it.","The rule ~2x+1<16~ gives ~x<7.5~. The greatest count is seven.","The bag and seven items weigh 15 kg. Eight items would give 17 kg.","ordered");
ask("Work inside brackets","For ~5(x+3)>40~, give the boundary value of x and the least allowed integer.","lnMachine",[5,3,40,1],[5,6],
  "Divide by five before undoing the addition.","The rule becomes ~x+3>8~, giving ~x>5~.","The boundary is five and the least integer allowed is six.","ordered");

section("From bounds to integer lists",reader,12,[31,33,35,37,38,40,42,44,45],"Locate the first and last allowed integer. Count the gaps plus one and check by listing.",
  ["Counting across zero","For ~-5<x\\le2~ the first integer is −4 and the last is two. Their distance is six. Count both ends of the integer list, giving ~2-(-4)+1=7~."]);
ask("Include just the lower mark","Give all integers satisfying ~-3\\le x<1~.","s8Range",[-3,1,1,0,1,0],[-3,-2,-1,0],
  "Zero is one integer below one.","Keep the lower endpoint and exclude the upper endpoint.","The list is −3, −2, −1 and 0.");
ask("Count across a longer interval","How many integers lie in ~-8<x\\le5~?","s8Range",[-8,5,0,1,1,0],13,
  "Find the first and last allowed integers.","The list runs from −7 to 5.","Counting both gives ~5-(-7)+1=13~.");
ask("Read a negative interval","Give the least and greatest integers in ~-9<x<-2~.","s8Range",[-9,-2,0,0,-4,0],[-8,-3],
  "Move inwards one unit at each end.","The first integer greater than −9 is −8.","The last integer before −2 is −3.","ordered");
ask("A pair of limits","For ~0\\le n<9~, give the largest integer and then the number of integers.","s8Range",[0,9,1,0,1,0],[8,9],
  "Begin the count with zero.","The integers start at zero and end at eight.","There are nine values because zero counts too.","ordered");
ask("Before a checkpoint","List the whole minutes m with ~3<m\\le7~.","s8Range",[3,7,0,1,5,0],[4,5,6,7],
  "The first minute must exceed three.","Four, five and six lie inside.","Seven also qualifies because the second sign allows equality.");
ask("Endpoints included","For ~-5\\le x\\le-1~, give the number of integers and then the interval length.","s8Range",[-5,-1,1,1,-2,0],[5,4],
  "Compare marks with gaps.","There are five labelled integers from −5 to −1.","Only four unit gaps separate the two ends.","ordered");
ask("At the very edge","For ~7\\le n\\le7~, give the number of integer solutions and their sum.","s8Range",[7,7,1,1,6,0],[1,7],
  "Both conditions can hold at the same point.","Any number below seven fails the first test. Any above fails the second.","Seven alone passes. The count is one and the sum is seven.","ordered");
ask("Opposite pairs","List the integers strictly between −3 and 3.","s8Range",[-3,3,0,0,0,0],[-2,-1,0,1,2],
  "The bounds have equal distance from zero.","The positive values are one and two. Their opposites also qualify.","Include zero to obtain −2, −1, 0, 1 and 2.");
ask("A shorter cold spell","Temperatures t in degrees satisfy ~-8\\le t<-4~. Give the highest integer temperature and the count of integer temperatures.","s8Range",[-8,-4,1,0,-6,0],[-5,4],
  "Higher means farther right.","The upper endpoint −4 is unavailable, so −5 is highest.","The four values run from −8 through −5.","ordered");
ask("Repair an extra endpoint","Someone lists all integers from −2 to 6 for ~-2<x\\le6~. Give the entry to remove and the corrected number of entries.","s8Range",[-2,6,0,1,-2,0],[-2,8],
  "Check each endpoint against the comparison signs.","The strict left sign removes −2. The right sign accepts six.","There are ~6-(-1)+1=8~ integers left.","ordered");
ask("Strictly inside the target","List all integers in ~4<x<8~.","s8Range",[4,8,0,0,8,0],[5,6,7],
  "Move inside both rings.","Five is the first integer that exceeds four.","Seven is the last before eight, leaving five, six and seven.");
ask("Odd members","Among the odd integers satisfying ~-6<x\\le4~, give the smallest and the greatest.","s8Range",[-6,4,0,1,-4,0],[-5,3],
  "Filter the allowed list by parity.","The first integer above −6 is −5, which is odd.","Four is allowed but even. The last odd value is three.","ordered");
ask("How far can the probe travel?","A probe may stand at integer positions ~-7\\le x<6~. Give the greatest distance between two allowed positions and then the number of positions.","s8Range",[-7,6,1,0,2,0],[12,13],
  "Take the two extreme positions first.","The probe can move from −7 to 5, a span of twelve units.","These twelve gaps have thirteen integer positions.","ordered");
ask("A condition written backwards","List the integers satisfying ~2\\ge n>-2~.","s8Range",[-2,2,0,1,-2,0],[-1,0,1,2],
  "Rewrite with the smaller number first.","The equivalent rule is ~-2<n\\le2~.","Include the integers from −1 through two.");
ask("Choose a new upper boundary","A rule ~-3\\le n<b~ with integer b has exactly seven integer solutions. Give the largest solution and then b.","s8Range",[-3,6,1,0,3,0],[3,4],
  "Seven entries span six unit steps.","Six steps from −3 reach three, the last allowed integer.","The excluded upper integer must be four.","ordered");

section("Both conditions must hold",reader,8,[46,48,49,50,52,53],"Draw the two rays on separate rows and shade the part they share. Check a boundary on both rows.",
  ["Competing limits","A shelf needs a length l of at least 4 cm and also less than 9 cm. Mark ~l\\ge4~ and ~l<9~ separately. Their common part is ~4\\le l<9~. Try 4, 8.5 and 9 to test the result."]);
ask("Two rays at once","If ~x>-6~ and ~x\\le2~, give the first and last integers in their overlap.","s8Both",[-6,2,0,1,-3,0],[-5,2],
  "Start with the open lower boundary.","The first possible integer is −5.","Two passes both conditions and every larger integer fails.","ordered");
ask("Tighten a condition","Integers satisfy ~-4\\le n\\le6~. Now require ~n>1~ as well. Give the new least value and the new count.","s8Both",[1,6,0,1,1,0],[2,5],
  "The stronger lower limit decides where to begin.","The new rule is ~1<n\\le6~. The first integer is two.","The values two through six give five integers.","ordered");
ask("Meeting or missing?","Compare ~x\\ge2~ with ~x\\le2~, then with ~x<2~ instead. Give the number of shared real values in the first case and in the second case.","s8Both",[2,2,1,1,2,0],[1,0],
  "Try the common boundary in both rows.","The first pair shares only two.","When the upper test is strict, two fails and nothing remains.","ordered");
ask("Two rules for a queue","Ticket numbers are integers. A ticket must be greater than 3 and less than 10. Give the last eligible number and the count.","s8Both",[3,10,0,0,6,0],[9,6],
  "Neither limit belongs.","The eligible run starts at four and stops at nine.","There are ~9-4+1=6~ numbers.","ordered");
ask("Shared by two bands","Choose the overlap of ~-6\\le x<3~ and ~-2<x\\le7~.","s8Both",[-2,3,0,0,2,0],"−2 < x < 3",
  "Keep the later start and the earlier finish.","The second rule removes everything up to and including −2.","The first rule removes three and above. Both ends are open.",["−6 ≤ x ≤ 7","−2 < x < 3","−2 ≤ x < 3"]);
ask("Which end wins?","Find the common part of ~1<x\\le6~ and ~4\\le x\\le9~.","s8Both",[4,6,1,1,4,0],"4 ≤ x ≤ 6",
  "Try four and six in both rules.","The first band stops at six, the second starts at four.","Both include four and six, as well as every value between.",["4 < x ≤ 6","1 < x ≤ 9","4 ≤ x ≤ 6"]);
ask("A stronger upper test","Three rules are ~x\\ge-3~, ~x\\le1~ and ~x<1~. Select their combined interval.","s8Both",[-3,1,1,0,-1,0],"−3 ≤ x < 1",
  "The upper tests disagree only at one.","The strict comparison excludes one.","The lower rule keeps −3, so only the right end is open.",["−3 ≤ x < 1","−3 < x ≤ 1","−3 ≤ x ≤ 1"]);
ask("A gap between two rays","Compare the two conditions ~x\\ge5~ and ~x\\le2~. Give the number of common integers and the distance between their boundaries.","s8Both",[5,2,1,1,3,0],[0,3],
  "Can one number lie to the right of five and to the left of two?","The arrows point away from each other, so the overlap is empty.","The two edges are ~5-2=3~ units apart.","ordered");

section("Fractional ends and construction",reader,10,[54,56,57,59,61,63,65,67],"Test integers either side of a fractional bound. Construct an interval with a specified number of integers and justify it.",
  ["A negative half","For ~-3.5\\le x<1.25~, the first possible integer is −3. The last is 1, because ~1<1.25~. There are five integers. Changing a sign at a non-integer bound can change the real solutions without changing the integer list."]);
ask("Between two halves","Give the least and greatest integers in ~-2.5<x<3.5~.","s8Range",[-2.5,3.5,0,0,0,0],[-2,3],
  "Locate the whole-number marks inside the two halves.","The integer −3 is too small, leaving −2 first.","The integer four is too large, leaving three last.","ordered");
ask("A closed quarter","For ~1.25\\le x\\le5~, give the first integer and the count of integers.","s8Range",[1.25,5,1,1,1.25,0],[2,4],
  "A solid point can be fractional.","One is below 1.25. The first integer is two.","The list ends at five and contains four integers.","ordered");
ask("Negative halves","For ~-6.5<x\\le-2.5~, give the smallest and largest integers.","s8Range",[-6.5,-2.5,0,1,-2.5,0],[-6,-3],
  "Try −2 against the upper test.","The lower bound lies between −7 and −6, so begin with −6.","The upper bound is below −2. End at −3.","ordered");
ask("Between quarters","List every integer satisfying ~-1.75\\le x<2.25~.","s8Both",[-1.75,2.25,1,0,1,0],[-1,0,1,2],
  "Test the nearest whole marks.","The lower quarter excludes −2. The upper quarter allows two.","The common list runs from −1 through two.");
ask("A narrow strip","Count the integers and then the multiples of three in ~2.75<x<6.25~.","s8Range",[2.75,6.25,0,0,4,0],[4,2],
  "Decide the entire integer list before filtering.","There are four integers, namely 3, 4, 5 and 6.","Three and six are the two multiples of three.","ordered");
ask("Compare two lower signs","Count the integers in ~-0.5<x<3~ and then ~-0.5\\le x<3~.","s8Range",[-.5,3,0,0,-.5,0],[3,3],
  "Which single real value is added?","Both lists are 0, 1, 2.","Closing the lower end adds −0.5, which is not an integer.","ordered");
ask("Subtract the unwanted end","List the integers in ~-4.25<x<-1~.","s8Both",[-4.25,-1,0,0,-1,0],[-4,-3,-2],
  "Compare −4 with the number a quarter below it.","The first integer is −4. The next one is −3.","The final integer is −2 because −1 is excluded.");
ask("No whole mark","Choose an interval containing real numbers but no integers.","s8Range",[1.25,1.75,1,1,1.5,0],"1.25 ≤ x ≤ 1.75",
  "Look between two consecutive integers.","An interval strictly between one and two misses both integer marks.","The value 1.5 is inside the quarter-to-quarter band, yet there is no whole mark.",["1 ≤ x < 1.75","1.25 ≤ x ≤ 1.75","1.25 ≤ x ≤ 2"]);
ask("Locate the hidden lower end","For integer a the interval ~a<x\\le3.5~ contains exactly four integers. Give a and the smallest integer in the interval.","s8Range",[-3,3.5,0,1,0,0],[-1,0],
  "Work downwards from the largest allowed integer.","The last four are 3, 2, 1 and 0. The first is zero.","The excluded integer just before it must be −1.","ordered");
ask("Set two rings","An open interval with integer ends contains just −4 and −3 as integers. Give its left and right ends.","s8Both",[-6,-1,0,0,-4,0],[-5,-2],
  "Place rings just outside the desired list.","The integer before −4 is −5. The one after −3 is −2.","Excluding both leaves exactly the desired two integer marks.","ordered");
ask("Move a band","Translate the whole interval ~-3.25<x\\le1.5~ two units to the right. Give the new endpoints, left first.","s8Range",[-3.25,1.5,0,1,1,0],[-1.25,3.5],
  "Apply the same addition to both limits.","The new lower end is ~-3.25+2=-1.25~.","The upper end is ~1.5+2=3.5~. The types of endpoint stay the same.","ordered");
ask("Work from the centre","An interval extends 1.5 units each way from −2. Both ends are included. Give the endpoints, smaller first.","s8Range",[-3,-1,1,1,-2,0],[-3.5,-.5],
  "Subtract and add the same distance.","The left mark is ~-2-1.5=-3.5~.","The right mark is ~-2+1.5=-0.5~. Their mean is −2.","ordered");
ask("A repeated trial","For ~-2.25\\le x<2~, give the sum of the allowed integers and then the sum after closing the upper end.","s8Range",[-2.25,2,1,0,2,0],[-2,0],
  "Form opposite pairs.","The original list −2, −1, 0, 1 has sum −2.","Including two changes the sum to zero.","ordered");
ask("Design a negative interval","A closed interval has integer endpoints. Its greatest member is −2 and it contains five integers. Give the least member and the length.","s8Range",[-8,-2,1,1,0,0],[-6,4],
  "Five integer marks make four gaps.","Move four units left from −2 to reach −6.","The length is four. All five integer members are negative.","ordered");

section("Exit · explain the boundary",reader,4,[68,69,70],"Justify the endpoint signs, test a negative fraction and construct a solution set.");
ask("Exit · a laboratory reading","A reading r must be above −1.5 and no more than 2. Choose its rule.","s8Both",[-1.5,2,0,1,2,0],"−1.5 < r ≤ 2",
  "Test equality at each boundary.","Above means −1.5 is excluded. Two is still permitted.","Use a ring on the left and a solid point on the right.",["−1.5 ≤ r < 2","−1.5 < r < 2","−1.5 < r ≤ 2"]);
ask("Exit · test an integer list","For ~-5.75<x\\le-1~, give the greatest integer and the total number of integers.","s8Range",[-5.75,-1,0,1,-2,0],[-1,5],
  "Begin at the integer immediately to the right of −5.75.","The list starts at −5 and finishes at −1.","The greatest integer is −1 and there are five integers.","ordered");
ask("Exit · choose two ends","The integer solutions of ~a\\le x<b~ are 1, 2 and 3. Both a and b are integers. Give a and b in order.","s8Both",[0,5,1,0,1,0],[1,4],
  "The lower end is allowed. The upper end is excluded.","The least integer is one, so a is one.","The first integer beyond the list is four, giving b equal to four.","ordered");

export const inequalitySetsDeck=assemble(lowerLessons[98],groups,cards,{model:"s8Range",seed:[-2,4,0,0,1,0]},{
  hook:"Can an interval be full of numbers yet contain no integers? Move two rings to test a prediction.",
  objective:"Read, draw and construct open and closed intervals. Find shared solutions and distinguish real values from whole-number marks.",
  success:"I can justify each endpoint, count integer solutions across zero and design a rule for a given list.",
  codes:"8Ae.07",
  homework:"Draw a ray and three intervals. Make the intervals contain exactly two integers, no integers and only negative numbers respectively. Give a real test value for each and explain which endpoints belong.",
  examples,notes:[
    ["Symbol","A strict comparison uses a ring. An equality bar fills the point."],
    ["Ray","The arrow shows the values that continue beyond the picture."],
    ["Together","A value must pass both comparisons in a paired inequality."],
    ["Integers","Find the first and last allowable whole marks. Count the gaps and add one for a non-empty list."],
    ["Design","Check the intended first and last numbers and test the next integer outside each end."]
  ]
});
