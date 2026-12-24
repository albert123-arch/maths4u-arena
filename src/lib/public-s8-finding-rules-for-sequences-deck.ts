import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-sequences";

section("A fixed part and a growing part",reader,9,[1,2,4,5],"Draw the first three stages. Mark the part added each time. For stage n, multiply the group size by n and add anything that stays fixed.",
  ["A row of displays","Each display has three lights and there are two extra lights on the sign. At stage n there are n displays, so the total is ~3n+2~. Stage 1 already has one display and five lights altogether."]);
ask("A flag of dots","Each stage has n columns of four dots with two extra dots beside the columns. Give the totals at stages 2 and 5.","s8PatternRows",[4,2,2,0,0],[10,22],
  "Mark the two fixed dots.","Two columns and two dots give ~2\\times4+2=10~.","Five columns and the same two dots give ~5\\times4+2=22~.","ordered");
ask("What actually grows?","A display has five tiles in every repeated column. Three tiles form a fixed badge. Give the increase per stage and the total at stage 1.","s8PatternRows",[5,3,1,1,0],[5,8],
  "The badge is counted only once.","An extra column contributes five tiles.","One column and the badge give ~5+3=8~ tiles at stage 1.","ordered");
ask("A tower and a post","Stage 3 uses three groups of six squares and four permanent squares. Give the number of squares that belong to repeated groups and the overall number.","s8PatternRows",[6,4,3,1,1],[18,22],
  "Separate the two colours.","The groups contain ~3\\times6=18~ squares.","Add four to get 22 altogether.","ordered");
ask("Write the rule","There are n groups of two lights and seven fixed lights. Enter the total as an expression in n.","s8PatternRows",[2,7,4,0,0],"2n+7",
  "How many lights are repeated n times?","The repeated groups contribute ~2n~ lights.","The seven fixed lights give the rule ~2n+7~.","expression");
ask("No fixed part","Each new picture adds a column of eight dots. Picture 1 consists of one column. Give the number of dots in picture n.","s8PatternRows",[8,0,4,0,1],"8n",
  "Every dot belongs to a column.","There are n columns of eight.","The total is ~8n~. There are no extra dots.","expression");

section("Work backwards from a picture",reader,10,[6,7,9,11],"Use the first total and the increase to recover the fixed part. Check the expression against a different stage.",
  ["Avoid counting the first group twice","Totals 11, 17 and 23 have change 6. At stage 1, six of the eleven pieces belong to the first repeated group. The remaining five give ~6n+5~."]);
ask("The badge and the block","A family of pictures has 9, 13, 17 and 21 pieces. There is one repeated group per stage plus a fixed part. Give the group size and the fixed count.","s8PatternRows",[4,5,4,1,0],[4,5],
  "Find the difference and remove one group from nine.","~13-9=4~ gives the group size.","The fixed count is ~9-4=5~.","ordered");
ask("A faded first picture","Each stage contains n groups of three dots plus the same extra dots. Stage 6 has 25 dots. Give the extra count and the first total.","s8PatternRows",[3,7,6,0,0],[7,10],
  "How many dots form the six groups?","Six groups use 18 dots, leaving ~25-18=7~ extras.","The first picture has ~3+7=10~ dots.","ordered");
ask("Two later pictures","Each stage adds one identical column. Stage 4 has 31 pieces and stage 7 has 49. Give the increase per stage and the fixed part.","s8PatternRows",[6,7,4,1,0],[6,7],
  "There are three steps from stage 4 to stage 7.","~(49-31)/3=6~ pieces per stage.","Stage 4 has four groups of six, leaving ~31-24=7~ fixed pieces.","ordered");
ask("Choose between two rules","Two students propose ~4n+3~ and ~3n+4~ for the same pattern. Both give seven at stage 1. At stage 3 there are 15 pieces. Which expression fits?","s8PatternRows",[4,3,3,0,0],"4n+3",
  "Check both expressions at stage 3.","~4\\times3+3=15~ but ~3\\times3+4=13~.","Only ~4n+3~ passes both tests.",["4n+3","3n+4","Both rules"]);
ask("An incorrect constant","A pattern starts at 12 and grows by five per stage. A learner writes ~5n+12~. What constant should replace 12?","s8PatternRows",[5,7,1,1,0],7,
  "The first stage already includes one group.","The proposed rule gives 17 at stage 1.","The constant must be ~12-5=7~.");
ask("Match two descriptions","Stage n has n bags of seven counters and a fixed set of four. Give the total at stage 5 and the number of extra counters needed to reach stage 9.","s8PatternRows",[7,4,5,0,1],[39,28],
  "How many new bags are needed?","Stage 5 contains ~5\\times7+4=39~ counters.","Four extra bags give 28 more counters. The fixed set stays in place.","ordered");

section("Compare dots, rows and sticks",reader,10,[12,14,15,16,17],"Count what is physically present. A shared stick belongs to two squares but is used only once.",
  ["Build instead of multiplying","Two touching squares in a row use four sticks for the first and three more for the second. A row of n squares needs ~4+3(n-1)=3n+1~ sticks."]);
ask("A dot rectangle","The picture has n columns of three dots. Give its dot count at stages 7 and 12.","s8PatternRows",[3,0,7,0,0],[21,36],
  "Count three horizontal rows of n dots.","Stage 7 has ~3\\times7=21~ dots.","Stage 12 has ~3\\times12=36~ dots.","ordered");
ask("Three more than a rectangle","There are n columns of six tiles with a fixed column of three tiles beside them. Give the total at stage 5 and the increase needed for stage 8.","s8PatternRows",[6,3,5,1,1],[33,18],
  "Keep the three extra tiles unchanged.","~6\\times5+3=33~ tiles.","Three new columns need ~3\\times6=18~ extra tiles.","ordered");
ask("One row of square windows","Draw n touching unit squares in one row. Use one stick for each unit edge, including internal edges. Write the number of sticks in terms of n.","s8FrameCount",[4,1,1],"3n+1",
  "Count the horizontal runs and the upright posts.","The upper and lower runs use ~2n~ sticks. The row has ~n+1~ posts.","~2n+n+1=3n+1~.","expression");
ask("Two rows of frames","A two-row grid has n columns of unit squares. Count each shared edge once. Give the total number of sticks as an expression in n.","s8FrameCount",[4,2,0],"5n+2",
  "Count all three horizontal runs.","The horizontal sticks total ~3n~. Each of ~n+1~ upright lines needs two sticks.","~3n+2(n+1)=5n+2~.","expression");
ask("An extra row","For six columns, give the stick total for one row of unit squares and then for two rows, counting every edge once.","s8FrameCount",[6,1,0],[19,32],
  "Switch the design after counting one row.","One row uses ~3\\times6+1=19~ sticks.","Two rows use ~5\\times6+2=32~ sticks.","ordered");
ask("Measure the increase","Two rows of square panes grow from n to ~n+1~ columns. Give the number of new horizontal sticks and the number of new vertical sticks.","s8FrameCount",[3,2,1],[3,2],
  "The new column shares its left side.","Add one stick along the top, middle and bottom, making three horizontal sticks.","Two vertical sticks close the right side. Five new sticks are needed in all.","ordered");

section("Tiles around a square",reader,10,[18,19,21,22],"Compare the tiles in a border with the unit lengths around a square. Identify what happens at corners.",
  ["Four strips and four corners","An empty 3 by 3 square needs a border one tile wide. The four runs of three tiles use twelve. The four corner tiles give sixteen altogether. Check ~5^2-3^2=16~."]);
ask("A square opening","A single layer of unit tiles surrounds a 5 by 5 opening, including all four corners. Give the number of non-corner tiles in this border and then the total.","s8FrameCount",[5,3,1],[20,24],
  "Every side of the opening needs five neighbours.","Four sides give twenty non-corner tiles.","Add four corners to obtain 24 tiles.","ordered");
ask("A rule for the frame","A border one tile thick completely surrounds an n by n opening. Enter the number of border tiles in terms of n.","s8FrameCount",[4,3,1],"4n+4",
  "Count four equal strips before inserting the corners.","There are ~4n~ tiles beside the sides of the opening.","The corner tiles add four, giving ~4n+4~.","expression");
ask("An independent check","A framed square has a 7 by 7 opening and a border one tile wide. Give the outer side length in tile units and the number of border tiles.","s8FrameCount",[7,3,0],[9,32],
  "The frame increases the side length at both ends.","The outer square has side ~7+2=9~.","Subtract the opening. ~9^2-7^2=81-49=32~ tiles.","ordered");
ask("Count the fence instead","For an empty 8 by 8 square give its perimeter in unit lengths, then the number of unit tiles in a complete border one tile thick outside it.","s8FrameCount",[8,4,1],[32,36],
  "Switch between a fence and a border.","The perimeter is ~4\\times8=32~ unit lengths.","The outside border needs 32 side tiles and four extra corner tiles, or 36.","ordered");
ask("Different sizes, one change","An opening grows from n by n to ~n+3~ by ~n+3~. Give the increase in perimeter in unit lengths and the increase in tile count for a one-tile border.","s8FrameCount",[6,3,1],[12,12],
  "Each side increases by three units.","The perimeter increases by ~4\\times3=12~.","The border has four extra corners in both cases. Only the four strips change, giving twelve extra tiles.","ordered");

section("Design a distant pattern",reader,8,[23,24,25],"Translate the description to an expression before evaluating a distant stage. Test your own construction against a second position.",
  ["A recipe for stage 100","For ~5n+2~, arrange five tiles in every column and set aside two marker tiles. Stage 100 has ~5\\times100+2=502~ tiles. The layout justifies the rule at every stage."]);
ask("An exhibition wall","A one-tile border surrounds a 75 by 75 square opening. How many tiles are needed for the border?","s8FrameCount",[7,3,1],304,
  "Check a small model before calculating the large one.","There are four groups of 75 and four corners.","~4\\times75+4=304~ tiles.");
ask("A fence budget","A row of n touching square panels needs ~3n+1~ sticks including shared dividers. Give the stick count for 40 panels and the maximum number of panels possible with 200 sticks.","s8FrameCount",[9,1,1],[121,66],
  "Begin with one upright stick. Each panel takes three more.","For 40 panels use ~3\\times40+1=121~ sticks.","After the first stick, 199 remain. They give 66 groups of three with one spare. A row of 67 would require 202.","ordered");
ask("Build to a formula","Use the dots model to build a pattern for ~7n+5~. Give the total in the eleventh picture.","s8PatternRows",[2,2,2,0,0],82,
  "Choose seven pieces per column and five fixed pieces.","Stage 11 has 77 dots in columns.","The five fixed dots bring the total to 82.");
ask("Build to a target","Use n equal columns and four extra squares. Picture 9 must contain 58 squares. Write the rule in n.","s8PatternRows",[3,4,9,1,1],"6n+4",
  "Remove the four extra squares before sharing.","~(58-4)/9=6~ squares per column.","Each picture therefore has ~6n+4~ squares.","expression");

section("Uncover skipped positions",reader,8,[27,29,30],"Read the position labels carefully. When positions skip, divide the difference in totals by the number of single-stage changes.",
  ["Look beyond adjacent boxes","Stage 5 has 32 pieces and stage 9 has 52. The change is 20 over four steps, so each new stage adds five. The fixed count is ~32-5\\times5=7~."]);
ask("Count intervals","Stage 8 has 46 dots and stage 20 has 106. The pattern has a constant increase. Give the number of steps and the increase per stage.","s8MaskTerms",[5,6,8,3,0],[12,5],
  "There are more stage changes than gaps on the display.","The stage numbers differ by ~20-8=12~.","The dot count rises by ~106-46=60~. Each step adds ~60/12=5~.","ordered");
ask("The fixed part","Stage 10 has 73 tiles and stage 30 has 213 tiles. Assuming a constant increase, give the added group size and the fixed part.","s8MaskTerms",[7,3,10,5,0],[7,3],
  "Count all twenty increases.","The added group has ~140/20=7~ tiles.","At stage ten, ~73-10\\times7=3~ tiles are fixed.","ordered");
ask("Two predictions","A tile pattern has four columns of n tiles and six extra tiles. Give the totals for stages 18 and 52.","s8PatternRows",[4,6,4,1,1],[78,214],
  "Turn the array on paper. Four columns of n have as many tiles as n columns of four.","The expression is ~4n+6~. For 18 this gives ~72+6=78~.","For 52 this gives ~208+6=214~.","ordered");
ask("Covered cards","A constant-step pattern shows 99 at stage 15 and 195 at stage 31. The covered cards are stages 19, 23 and 27. Give their values in order.","s8MaskTerms",[6,9,15,4,0],[123,147,171],
  "Each gap on the screen spans four stages.","There are sixteen single steps. Each adds ~96/16=6~, so the displayed cards rise by 24.","Starting at 99 gives 123, 147 and 171 before 195.","ordered");

section("Exit · justify your rule",reader,5,[31,32,33],"Find a fixed part, count shared boundaries and test an unseen stage.");
ask("Exit · a badge and columns","At stage 1 there are 13 dots. A new column of eight dots appears at each step, with one column already present at stage 1. Write the rule in n.","s8PatternRows",[8,5,1,0,0],"8n+5",
  "Remove the first column from the first total.","~13-8=5~ dots stay fixed.","The rule is ~8n+5~.","expression");
ask("Exit · two rows of squares","How many unit sticks are needed to build a grid of two rows and 14 columns of unit squares, counting each stick once?","s8FrameCount",[6,2,0],72,
  "Count three horizontal runs and fifteen vertical posts.","Three runs of fourteen give 42 sticks.","Fifteen posts of two add 30 sticks. The total is 72.");
ask("Exit · find a hidden stage","A pattern grows at a constant rate. Stage 12 has 49 pieces and stage 24 has 85. Give the increase per stage and the value at stage 18.","s8MaskTerms",[3,13,12,3,0],[3,67],
  "Find the midpoint between the visible stages.","The increase per stage is ~(85-49)/12=3~.","Stage 18 lies six steps from stage 12. Its total is ~49+6\\times3=67~.","ordered");

export const spatialRules8Deck=assemble(lowerLessons[130],groups,cards,{model:"s8PatternRows",seed:[3,2,2,0,0]},{
  hook:"A picture starts with five dots and grows by three each time. Which part of the first picture should stay fixed? Build it before you write a rule.",
  objective:"Describe a growing picture using a term-to-term rule and an algebraic nth term. Use fixed pieces, shared edges and skipped positions to justify a generalisation.",
  success:"I can explain each part of a rule from a picture, predict a distant term and recover a hidden value from two positions.",
  codes:"8As.01 · 8As.02",
  homework:"Draw two different patterns that both have 13 pieces at stage 2. Give the nth term of each and show where each part of the rule appears. Find the stage 25 totals and explain the difference.",
  examples,notes:[
    ["Repeated groups","n groups of a pieces plus b fixed pieces give ~an+b~."],
    ["First stage","For a linear sequence the first term is ~a+b~. The fixed part is the first term minus the step."],
    ["Shared edges","Build one column at a time. Count only the sticks newly required."],
    ["Hidden stages","Divide the total change by the position gap to find the change per stage."],
    ["Justify","Two checks can catch errors. Explain the pattern at arbitrary n using its structure."]
  ]
});
