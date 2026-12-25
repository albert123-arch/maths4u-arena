import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-data-graphs";

const draw="lower-0862-s8-tables-charts",pair="s8ComparePies",undo="s8UndoSector",single="s7WafflePie";
const art="A club poll records 12 votes for art, 8 for music and 4 for drama. ";
const trip="A survey asks how pupils travel. At East, 18 walk, 12 cycle and 6 take the bus. At West, 24 walk, 24 cycle and 12 take the bus. ";
const east=[18,12,6,24,24,12,0,0];
section("Make a circle represent a total",draw,10,[1,2,3,5],
  "A full turn represents one complete set of observations. Each sector angle is the same fraction of 360° as the corresponding count is of the total. Label the whole as well as the parts.",
  ["One turn","A library records 15 requests for fiction out of 40 requests. The angle for fiction is ~360°\\times15/40=135°~. The remaining categories must fill 225°."]);
ask("The whole survey",art+"How many votes does the complete circle represent?",single,[12,8,4,0,0,0],24,
  "Include every group exactly once.","There are ~12+8+4~ votes.","The whole circle represents 24 votes.");
ask("Angle per vote",art+"How many degrees does each vote represent?",single,[12,8,4,0,0,0],15,
  "Imagine one equal slice for each vote.","The full turn is shared between 24 votes.","The angle for one vote is ~360°/24=15°~.");
ask("Music sector",art+"What angle in degrees represents music?",single,[12,8,4,1,0,0],120,
  "Use the music count only after finding the angle per vote.","The music share is ~8/24=1/3~.","A third of a turn is 120°.");
ask("Complete the drawing",art+"Draw a pie chart. Give the art and drama angles in degrees in that order.",single,[12,8,4,2,0,0],[180,60],
  "Art is half the poll. Drama has one third as many votes as art.","Half of 360° is 180°. The drama angle is one third of 180°.","The two angles are 180° and 60°. Together with music they give 360°.","ordered");
ask("Doubling the poll",art+"A second poll gives 24, 16 and 8 votes respectively. How many degrees larger is the second music sector?",pair,[12,8,4,24,16,8,1,0],0,
  "Compare each music count with its own total.","The fractions are ~8/24~ and ~16/48~, both one third.","Both angles equal 120°, so the increase is zero.");
section("Compare different totals",reader,13,[6,8,9,11,12,13],
  "Read the two pies separately. First compare the fractions, then compare the actual numbers of people. Equal-sized circles on the page can stand for very different totals.",
  ["One third versus one quarter","Ten of 30 and 15 of 60 give sectors of 120° and 90°. The smaller sector represents five more people because its whole is twice as large."]);
ask("School totals",trip+"Give the East total followed by the West total.",pair,east,[36,60],
  "Add the three categories for each school separately.","East totals ~18+12+6~. West totals ~24+24+12~.","The circles represent 36 and 60 pupils.","ordered");
ask("Walkers at East",trip+"Find the central angle in degrees for walking at East.",pair,east,180,
  "Use East’s own denominator.","The fraction is ~18/36=1/2~.","A half turn measures 180°.");
ask("Walkers at West",trip+"Find the central angle in degrees for walking at West.",pair,east,144,
  "Start from the West total.","Each of the 60 pupils represents 6°.","The angle is ~24\\times6°=144°~.");
ask("A bigger proportion",trip+"Where does walking have the larger share of all pupils surveyed?",pair,east,"East",
  "Compare the two walking angles or percentages.","Walking accounts for 50% at East and 40% at West.","East has the greater proportion.",["East","West","Equal"]);
ask("A bigger group",trip+"Which school has more walkers in the survey?",pair,east,"West",
  "Check the counts rather than the angles.","East has 18 walkers, while West has 24.","West has six more walkers.",["East","West","Equal"]);
ask("Cycle angle difference",trip+"How many degrees larger is the West cycling sector than the East cycling sector?",pair,[18,12,6,24,24,12,1,0],24,
  "Find both cycle angles from the two totals.","East gives ~12/36\\times360°=120°~. West gives ~24/60\\times360°=144°~.","The difference is 24°.");
ask("All bus users",trip+"What fraction of the combined survey takes the bus?",pair,[18,12,6,24,24,12,2,0],"3/16",
  "Pool the counts and totals first.","There are 18 bus users out of 96 pupils.","Simplifying ~18/96~ gives ~3/16~.");
ask("A combined chart",trip+"If the two schools make one chart, find the bus sector angle in degrees.",pair,[18,12,6,24,24,12,2,0],67.5,
  "The combined bus fraction is ~18/96~.","Multiply the fraction by a full turn.","The angle is ~360°\\times18/96=67.5°~.");
section("Check what the chart supports",reader,10,[14,16,17,18],
  "A pie chart shows relative parts of a whole. Use the printed sample size to recover counts. If a sample size is missing, consider which comparisons still have enough information.",
  ["Two book fairs","A 90° sector represents 12 books out of 48 at one fair. The same 90° represents 20 out of 80 at another. Equal angles show equal proportions."]);
const fairs="Book fair L sells 10 poetry, 20 fiction and 10 travel books. Fair R sells 15 poetry, 10 fiction and 35 travel books. ";
ask("Same fraction",fairs+"Which category occupies the same angle at both fairs?",pair,[10,20,10,15,10,35,0,0],"Poetry",
  "A quarter of each fair’s total is a useful benchmark.","Poetry accounts for ~10/40~ and ~15/60~.","Both are one quarter, so both poetry sectors are 90°.",["Poetry","Fiction","Travel"]);
ask("Change in number",fairs+"How many more travel books are sold at R?",pair,[10,20,10,15,10,35,2,0],25,
  "Read the number of books in each group.","The travel counts are 35 and 10.","The increase is ~35-10=25~ books.");
ask("Changes in share",fairs+"Find the absolute difference in degrees between the fiction angles.",pair,[10,20,10,15,10,35,1,0],120,
  "One pie shows a half and the other a sixth.","The angles are ~180°~ and ~60°~.","The difference is 120°.");
ask("Lost labels","Two pie charts show a category with angles 120° and 90°. Both survey totals are missing. Which comparison can be made with certainty?",pair,[10,10,10,15,25,20,0,0],"The first share is larger",
  "A third can be compared with a quarter without knowing the survey sizes.","A larger fraction can come from a smaller group.","The first share is larger. The actual count could be higher, equal or lower.",["The first count is larger","The first share is larger","The counts are equal"]);
ask("A counterexample","At market L, 12 of 24 sales are fruit. At R, 14 of 42 sales are fruit. Does a larger fruit angle guarantee more fruit sales?",pair,[12,8,4,14,16,12,0,0],"No",
  "Compare the fractions and the counts separately.","L has the bigger angle of 180° compared with 120° at R.","L sells only 12 portions while R sells 14. This disproves the claim.",["Yes","No"]);

section("Recover the total",draw,11,[19,21,22,23],
  "Use the angle and count from a known sector. Divide by the angle to find the count per degree, then multiply by 360 or by another angle. Keep any intermediate fraction exact.",
  ["A quarter and a sixth","A sector of 90° represents 18 people. A full turn represents ~18\\times4=72~ people. A 60° sector is one sixth of this, or 12 people."]);
ask("Scale up a sector","On a pie chart a 72° sector represents 14 orders. Find the total number of orders.",undo,[14,72,360,0],70,
  "Decide how many 72° sectors make a full turn.","Five such angles make 360°.","Five groups of 14 give 70 orders.");
ask("Use the same scale","A 72° sector represents 14 orders. How many orders does a 108° sector represent on the same chart?",undo,[14,72,108,0],21,
  "Compare 108 with 72.","The angle is one and a half times as large.","The count is ~14\\times1.5=21~ orders.");
ask("Remaining orders","Two sectors of 72° and 108° represent 14 and 21 orders respectively. How many orders are in all remaining sectors?",undo,[14,72,180,0],35,
  "Add the known angles.","The two sectors occupy 180° and represent 35 orders.","The rest also occupies half a turn and represents 35 orders.");
ask("A non-unit fraction","A 150° sector represents 35 entries in a competition. Find the total number of entries.",undo,[35,150,360,0],84,
  "Express the known share in twelfths.","The fraction is ~150/360=5/12~. Five parts represent 35 entries, so one part represents seven.","Twelve parts represent 84 entries.");
ask("Test the drawing","A chart has a sector labelled 7 people and exactly 100°. Can this be an exact pie chart for a whole number of people?",undo,[7,100,360,0],"No",
  "Recover the total without rounding.","The stated values imply ~7\\times360/100=25.2~ people.","An exact total cannot be fractional. A rounded angle could be a different matter.",["Yes","No"]);
section("Use the information both ways",reader,10,[24,26,27,28],
  "A difference between two counts corresponds to the difference between their angles on one pie. Use that correspondence to find the scale, then check that the full set is consistent.",
  ["Difference as a key","Two sectors measure 140° and 80°. The larger represents 9 more members. A difference of 60° represents 9 people, so the full 360° represents 54 people."]);
ask("A useful difference","One club sector measures 135° and a second measures 90°. The first contains 12 more members. Find the club membership.",undo,[12,45,360,0],96,
  "Identify the angle corresponding to those 12 members.","The difference is 45°, which is one eighth of a turn.","The membership is ~12\\times8=96~.");
ask("The smaller group","Two sectors of 135° and 90° differ by 12 members. How many members are in the smaller group?",undo,[12,45,90,0],24,
  "The difference of 45° represents 12.","The 90° sector is twice the difference angle.","The smaller group contains 24 members.");
ask("Restore a missing angle","A chart of journeys has three sectors. The first two measure 144° and 126°. Find the third angle in degrees.",undo,[32,144,90,0],90,
  "Complete one full turn.","The first two angles total 270°.","The remaining angle is ~360°-270°=90°~.");
ask("From angle to count","A chart has sectors of 144°, 126° and 90°. The 144° sector represents 32 journeys. How many journeys are in the 126° sector?",undo,[32,144,126,0],28,
  "The ratio of 126 to 144 simplifies to 7 to 8.","Eight equal parts represent 32 journeys, so each part represents 4.","Seven parts represent 28 journeys.");
ask("Check the total twice","A chart of 144°, 126° and 90° has 32 journeys in the first sector and 28 in the second. Find the total number of journeys.",undo,[28,126,360,0],80,
  "Find the total from either known sector and use the other as a check.","From the first, ~32\\times360/144=80~.","The second gives ~28\\times360/126=80~ too.");
section("Exit check",reader,6,[29,30,31],"Check the stated whole and decide whether you need a share, a count or an angle.");
ask("Exit · A known part","In a sports poll, 54° represents 9 swimmers. Find the poll size.",undo,[9,54,360,0],60,
  "Find degrees per person.","Nine people occupy 54°, giving 6° each.","There are ~360/6=60~ people.");
ask("Exit · Which share?","On Monday 20 of 50 visitors cycle. On Tuesday 24 of 80 cycle. Which day has the larger angle for cycling?",pair,[20,20,10,24,36,20,0,0],"Monday",
  "Compare the two fractions as percentages.","Monday gives 40% and Tuesday gives 30%.","The larger angle is on Monday.",["Monday","Tuesday","Equal"]);
ask("Exit · A second sector","A pie chart shows 16 journeys in a 96° sector. Find the number of journeys in a 150° sector.",undo,[16,96,150,0],25,
  "Find the number of degrees per journey.","Each journey occupies ~96/16=6°~.","The second sector represents ~150/6=25~ journeys.");

export const pieCharts8Deck=assemble(lowerLessons[167],groups,cards,{model:pair,seed:east},{
  hook:"One school has the larger walking sector. Could the other school still have more walkers?",
  objective:"Construct and compare pie charts, distinguish relative shares from counts and recover totals from a known sector.",
  success:"I can calculate an angle, compare two different totals fairly and check whether stated exact angles give possible counts.",
  codes:"8Ss.03 · 8Ss.05",
  homework:"Make two three-category polls in which the larger count has the smaller share. Label both totals, draw the charts and justify your comparison using angles and numbers.",
  examples,notes:[
    ["Full turn","The whole represents 360° or 100%."],
    ["Angle","Multiply the fraction of the total by 360°."],
    ["Count","Multiply the total by the angle divided by 360°."],
    ["Recover","Total equals known count times 360 divided by its non-zero angle in degrees."],
    ["Check","A larger share can represent fewer people when totals differ."]
  ]
});
