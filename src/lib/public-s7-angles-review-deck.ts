import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-angle-reasoning",draw="lower-0862-s7-shapes-lines";

section("Choose the right total",reader,12,[1,2],"Resolve an ambiguous pair of equal angles and justify a quadrilateral calculation in two ways.",
  ["When two gaps match","A ring has one 94° sector and two equal gaps. Share ~360°-94°=266°~ equally. Each gap is 133°. If a different pair is marked equal, check which numbers actually repeat."]);
ask("A smudged pair of marks","Around a point the sectors in order are 90°, 64°, x° and y°. A note says x equals one of the two known angles. Draw both possible plans. Enter y first when x = 90 and then when x = 64. Which plan has an obtuse y closer to 120°?","s7MoveRay",[90,64,90,0],[116,142],
  "Calculate the fixed sum x + y before deciding which repeated angle to use.",
  "The two unknown angles total ~360°-90°-64°=206°~. Subtracting 90° gives 116°. Subtracting 64° gives 142°.",
  "Both are obtuse. The first plan is only 4° away from 120°, while the second is 22° away. The surviving note alone does not select a plan.","ordered");
ask("A folded kite","Kite ABCD folds along AC, putting B onto D. B is 55° and C is 140°. Predict D, A and then half of A in degrees. Copy the shape and use both the diagonal and the whole outline to justify your answers.","s7Corners",[6,0,0],[55,110,55],
  "The fold makes two matching triangles. Which two corners does it halve?",
  "D equals B, so D is 55°. The whole outline gives ~A=360°-55°-55°-140°=110°~.",
  "The fold splits C into two 70° angles. In triangle ABC the angle at A is ~180°-70°-55°=55°~, confirming half of A.","ordered");

section("Draw and check",draw,16,[3,4],"Plan a four-step construction, use a ruler with a damaged zero and cross-check the diagonals.",
  ["Draw from the baseline","Start at the 12 mm and 76 mm marks for a 64 mm base. Make two perpendiculars on the same side. Equal heights give a rectangle. Unequal heights give a sloping fourth side."]);
ask("A sign for a stall","Construct a sign ABCD. Draw AB = 64 mm. On the same side draw AD = 48 mm and BC = 27 mm, each perpendicular to AB. Join DC. Before measuring, select every prediction that must hold and explain it to a partner.","s7FourSteps",[64,48,27,1,0],"AD is parallel to BC|A and B are right angles|BD is longer than AC",
  "Slide a set square along AB. Compare the horizontal and vertical parts of each diagonal.",
  "The two perpendiculars make right angles at A and B and are parallel. D is higher than C, so DC is not parallel to AB.",
  "Both diagonals cross the full 64 mm width. BD reaches the larger height, so it is longer. Mark the parallel sides with arrows.",["AD is parallel to BC","DC is parallel to AB","A and B are right angles","BD is longer than AC"]);
ask("Read the diagonals","Draw AB = 64 mm and perpendicular heights AD = 48 mm and BC = 27 mm on the same side. One ruler shows BD from 13 to 93 mm. For AC it shows 18 to 87 mm, to the nearest mm. Enter BD, AC and their measured difference in mm. Compare with your drawing.","rulerMark",[13,93],[80,69,11],
  "Subtract the starting mark separately on each reading. Change both endpoints in the model to check the second length.",
  "For BD the length is ~93-13=80~ mm. For AC it is ~87-18=69~ mm to the nearest millimetre.",
  "The reported difference is 11 mm. A small mismatch on paper can come from pencil width or ruler placement. A large mismatch needs a check of the perpendiculars and endpoints.","ordered");

section("Follow each transversal",reader,12,[5,6],"Draw six crossings and defend angle predictions without relying on the apparent tilt of a sketch.",
  ["Two measurements, two families","Where a sloping line crosses three horizontal parallels at 61°, its other angle is 119°. A different sloping line need not have the same pair. Give it a different colour."]);
ask("Twenty-four labels","Draw three parallel lines on squared paper. Draw two transversals rising towards each other. Their acute angles with the parallels are 54° on the left and 76° on the right. Label the 24 angles. Enter the two obtuse sizes from left to right, then how many of the 24 angles are 76°.","s7Rails",[54,76,0,0],[126,104,6],
  "Start with one crossing on each line. Match each pair before travelling to the next crossing.",
  "The left transversal gives 54° and 126°. The right one gives 76° and 104°. Each appears twice at a crossing on its own transversal.",
  "There are three crossings on the right, giving six angles of 76°. Each of the four sizes occurs six times.","ordered");
ask("Extend the lines","Two transversals rise towards each other across three horizontal parallels. They make acute angles of 54° left and 76° right. Extend them until they meet above the top parallel. Select all correct predictions about the new crossing and explain them.","s7Rails",[54,76,0,0],"The angle inside the top triangle is 50°|The angle opposite it is 50°|Both adjacent angles are 130°",
  "Use the triangle above the parallel lines before thinking about the new crossing.",
  "The base angles are 54° and 76°. The third is ~180°-54°-76°=50°~.",
  "The vertically opposite angle is 50°. Each adjacent angle is 130°. The transversals are not perpendicular.",["The angle inside the top triangle is 50°","The angle opposite it is 50°","Both adjacent angles are 130°","The transversals are perpendicular"]);

section("Change one direction",draw,10,[7],"Predict, construct and explain how a change at one crossing affects a distant angle.",
  ["Check the direction of change","If one base angle of a triangle increases by 7° and the other is fixed, the top angle must decrease by 7°. The sum remains 180°."]);
ask("Test a designer's claim","Draw a triangle above a horizontal line with base angles 47° and 68°. Extend the sides past the top. A designer keeps the right base angle fixed and increases the left one to 59°. Predict and then measure the old and new top angles and the new adjacent exterior angle, in degrees. Does the top angle grow?","s7Rails",[47,68,1,0],[65,53,127],
  "For each drawing subtract both base angles from a straight angle. Check each top angle with a protractor.",
  "The old top measures ~180°-47°-68°=65°~. The new one measures ~180°-59°-68°=53°~.",
  "The new exterior angle is ~180°-53°=127°~. The top angle shrank by 12°, exactly as much as the left angle grew.","ordered");

section("Exit check",reader,10,[8,9,10],"Independently check a reflex angle, a parallel-line claim and a set-square alignment.");
ask("Exit · inside the dart","A dart has two equal corners of 45° each and a third of 50°. A learner records 140° inside the notch. Enter the actual interior angle and the amount by which the learner's reading is too small, in degrees.","s7Corners",[14,0,0],[220,80],
  "Which side of the outline is inside the shape?",
  "The three small angles account for ~45°+45°+50°=140°~. The interior reflex angle is 220°.",
  "The learner took the outside angle. The error is ~220°-140°=80°~.","ordered");
ask("Exit · test a pair","The interior angles on the same side of a transversal are 73° and 104°. Can the lines be parallel? Keeping 73° fixed, enter the replacement for 104° that makes the lines parallel, then the required increase, in degrees.","parallelTest",[73,-3,3,2],[107,3],
  "For parallel lines this pair would have a specific sum.",
  "The sum is 177°, so the lines are not parallel. The partner should be ~180°-73°=107°~.",
  "Increase 104° by 3°. Check that the sum is now 180°.","ordered");
ask("Exit · verify a foot","P is 36 mm above the 42 mm mark of a baseline. A trial segment runs to mark 69 mm. Use the model to measure the trial segment. Enter the trial length, the perpendicular distance and the saving, in mm.","s7SetSquare",[42,36,69,-8,0],[45,36,9],
  "Read the trial distance before sliding the right-angle edge to P.",
  "The sloping segment measures 45 mm. The correct foot is at mark 42 mm and the perpendicular measures 36 mm.",
  "The shorter route saves 9 mm. The tilt of the whole baseline does not change either distance.","ordered");

export const anglesReviewDeck=assemble(lowerLessons[27],groups,cards,{model:"s7FourSteps",seed:[64,48,27,1,0]},{
  hook:"A designer has lost the angle labels and chipped the end of a ruler. Which measurements can you recover, and how could someone else check them?",
  objective:"Connect the angle sums at a point and in a quadrilateral with accurate drawings, perpendicular measurements and reasoning across parallel lines.",
  success:"I can select the right angle rule, explain each construction and test a prediction by a second method.",
  codes:"7Gg.11 · 7Gg.12 · 7Gg.13 · 7Gg.14 · TWM.03 · TWM.04",
  homework:"Make a scale drawing of a sign with two right angles. Hide one length and one angle. Write enough clues for someone to recover both. Check your clues by solving the problem in a different order and mark any measurement that is only approximate.",
  examples,notes:[
    ["At a point","Angles round a point total 360°. The angles on one side of a straight line total 180°."],
    ["Inside the boundary","Use an internal diagonal to split a quadrilateral into two triangles. Include the reflex corner of a dart."],
    ["Crossings","Opposite angles at a crossing of straight lines are equal. Neighbours there total 180°."],
    ["Parallel test","Look for equal corresponding or alternate angles, or same-side interior angles totalling 180°."],
    ["Measurement","Use the perpendicular for distance to a line. Read the difference of the two ruler marks and round only at the end."]
  ]
});
