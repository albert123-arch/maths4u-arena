import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-sorting-tables",collect="lower-0862-s7-collecting-data";

section("Share a full turn",reader,13,[1,2,3,4,6,7],"Find the angle for one response and use it to construct sectors. Check the sum before drawing.",
  ["Plan a circle","A survey has 24 replies. One reply represents ~360\\div24=15~ degrees. A group of seven needs 105°. Draw a radius, measure 105° at the centre with a protractor and mark the next radius. Label the sector and keep the key consistent."]);
ask("Three lunch choices","From 30 votes, A has 15, B has 10 and C has 5. Give the sector angles in degrees for A, B and C.","s7WafflePie",[15,10,5,0,0,0],[180,120,60],
  "Find the number of degrees per vote.","Each vote gives 12°. Multiply by 15, 10 and five.","The angles 180°, 120° and 60° add to 360°.","ordered");
ask("One response","A pie chart displays 45 single responses. How many degrees represent one response?","s7WafflePie",[1,14,30,0,0,0],8,
  "Divide the full turn into 45 equal shares.","A full turn has 360°.","Each share is ~360\\div45=8~ degrees.");
ask("Construct a sector","A club has 18 members. Seven choose cycling. Give the angle for one member and then the angle for cycling, both in degrees. Test your sector using the angle control.","chartTurn",[7,18,90,0],[20,140],
  "Work out one eighteenth of a turn.","Each member represents 20°.","Seven equal steps give 140°. Measure from the first radius.","ordered");
ask("Favourite games","A survey has counts 9, 7 and 4. Give the three angles in degrees in the same order.","s7WafflePie",[9,7,4,1,0,0],[162,126,72],
  "The counts sum to twenty.","One response gives 18°. Multiply each count by 18.","The angles are 162°, 126° and 72°. Check their sum is a full turn.","ordered");
ask("A larger group","A library records 50 loans of which 30 are fiction. Give the fiction percentage and angle in degrees.","s7WafflePie",[30,12,8,0,0,0],[60,216],
  "Reduce thirty out of fifty to a fraction.","Three fifths of 100 is 60.","Three fifths of 360 is 216°. A sector can exceed a semicircle.","ordered");
ask("Two radii already drawn","A circle has three sectors. The first two angles are 135° and 90°. Give the last angle in degrees and its percentage of the circle.","s7WafflePie",[15,10,15,2,0,0],[135,37.5],
  "Find the part left after 225°.","The angle left is 135°.","It fills ~135/360=3/8~ of the circle, or 37.5%.","ordered");
ask("An exact decimal step","In a survey of 80 pupils, 14 choose drama. Give the number of degrees per pupil and the angle for drama.","s7WafflePie",[14,36,30,0,0,0],[4.5,63],
  "Keep the half degree in the first step.","Divide 360 by 80 for 4.5°.","Multiplying by 14 gives exactly 63°. Rounding first would change the sector.","ordered");

section("From the angle back to the count",reader,18,[8,9,10,11,12,14,16,17],"Use the sector as a fraction of the full turn and identify the total from the context.",
  ["Read a sector","A 72° sector represents one fifth of the circle. If 65 people replied, the sector stands for 13 people. The very same angle on a chart of 100 replies would stand for 20 people."]);
ask("A quarter turn","A 90° sector on a chart of 64 books represents how many books?","s7WafflePie",[16,20,28,0,0,0],16,
  "What fraction of a full turn is 90°?","The fraction is one quarter.","A quarter of 64 is 16 books.");
ask("A missing count","A 150° sector shows one type of fruit among 72 pieces. How many pieces does it represent?","s7WafflePie",[30,24,18,0,0,0],30,
  "Find the angle per piece.","The 72 pieces divide the circle into 5° steps.","Divide 150 by five to obtain 30 pieces.");
ask("Compare a pair of sectors","On a chart of 60 pupils, music takes 144° and art takes 96°. Give the music and art counts and their difference.","s7WafflePie",[24,16,20,0,0,0],[24,16,8],
  "One pupil takes six degrees.","Divide both angles by six for 24 and 16.","Music has eight more pupils than art.","ordered");
ask("The unlabelled sector","On a chart of 48 votes, two options have angles 120° and 165°. Give the remaining angle in degrees and the number of votes it represents.","s7WafflePie",[16,22,10,2,0,0],[75,10],
  "Subtract the first two sectors from the full turn.","The remaining angle is ~360-120-165=75~ degrees.","Each vote has 7.5°, giving ten votes.","ordered");
ask("Find the survey size","A sector of 108° represents 18 people. Give the angle in degrees per person and the total number surveyed.","s7WafflePie",[18,27,15,0,0,0],[6,60],
  "Use the known sector to calibrate the chart.","Divide 108 by 18 for 6° per person.","Dividing the whole turn by six gives 60 people.","ordered");
ask("Rebuild a missing table","A pie chart of 90 journeys has sectors of 80°, 172° and 108°. Give the three frequencies in order.","s7WafflePie",[20,43,27,1,0,0],[20,43,27],
  "Each journey corresponds to four degrees.","Divide 80 and 172 by four for 20 and 43.","The third count is 27. The total is 90 journeys.","ordered");
ask("A doubtful legend","A chart of 36 tickets has a 70° sector. Which count matches this angle?","s7WafflePie",[7,17,12,0,0,0],"7 tickets",
  "One ticket accounts for ten degrees.","Seven equal ten-degree sectors fill 70°.","A count of 70 would even exceed the total.",["2 tickets","7 tickets","10 tickets","70 tickets"]);
ask("A larger circle on the page","A designer redraws a pie chart at twice the radius without changing the data. Which quantity stays unchanged?","s7WafflePie",[18,12,10,0,0,0],"The angle at the centre of each sector",
  "Think of a sector as a fraction of one turn.","A larger radius changes lengths and areas.","Each group's fraction of a turn stays fixed, so its angle stays fixed.",
  ["The radius","The area of each coloured region","The angle at the centre of each sector"]);
ask("Equal angles, unequal counts","Two charts each have a 120° sector. The first chart has 45 votes and the second 75 votes. Give the two sector counts and their difference.","s7WafflePie",[15,15,15,0,0,0],[15,25,10],
  "Use the same fraction of different totals.","A third of 45 is 15. A third of 75 is 25.","The sectors differ by ten votes, even with equal angles.","ordered");
ask("Which club has more?","Chess takes 180° in a club of 28 pupils and 108° in another club of 60. Give the two chess counts in order and the larger count.","s7WafflePie",[18,22,20,0,0,0],[14,18,18],
  "The larger angle does not guarantee a larger count.","The first count is half of 28, or 14. The second is 30% of 60, or 18.","The second club has the larger count of 18.","ordered");

section("Turn cells into sectors",reader,13,[18,19,20,21,22,24],"Read the key, count equal cells and turn each share into an angle.",
  ["A 25-cell waffle","A square grid of 25 equal cells shows 10 cells for cycling. The fraction is ~10/25=2/5~. The percentage is 40% and the matching pie angle is ~360\\times2/5=144~ degrees. A cell only means 1% when there are 100 equal cells."]);
ask("A hundred cells","In a 100-cell waffle, A occupies 40 cells, B takes 35 and C takes the rest. Give the cell count for C, its percentage and its angle in degrees on a pie chart.","s7WafflePie",[40,35,25,2,1,0],[25,25,90],
  "The three groups cover every cell.","Subtract 75 from 100 to find 25 cells, which is 25%.","A quarter turn measures 90°.","ordered");
ask("Scale of the waffle","A waffle has 40 equal cells. What percentage of the whole is one cell?","s7WafflePie",[1,24,15,0,1,0],2.5,
  "Divide the whole percentage equally.","The forty cells together represent 100%.","One cell represents ~100\\div40=2.5~%.");
ask("Rows and singles","A waffle has 60 cells in rows of 10. A fills two complete rows and four more cells. What percentage belongs to A?","s7WafflePie",[24,20,16,0,1,0],40,
  "Find the total number of A cells.","There are 24 A cells out of 60.","The fraction is two fifths or 40%.");
ask("A smaller grid","A 20-cell waffle has 7 striped cells. How many degrees should the corresponding pie sector measure?","s7WafflePie",[8,7,5,1,1,0],126,
  "Each cell represents one twentieth of a turn.","Each of the 20 cells is worth 18°.","The seven cells make a 126° sector.");
ask("Use the key","In a 50-cell waffle each cell stands for 4 people. How many people are represented by 18 plain cells?","s7WafflePie",[21,11,18,2,1,0],72,
  "The key gives the people per cell.","There are 18 groups of four people.","The plain part represents 72 people.");
ask("Count a remainder","A 10 by 10 waffle has 37 solid cells and 28 striped cells. The remaining cells are plain. What fraction of the whole is plain?","s7WafflePie",[37,28,35,2,1,0],"7/20",
  "Find the unmarked count from the full grid.","There are ~100-37-28=35~ plain cells.","Reduce 35 out of 100 by dividing by five to get seven twentieths.");
ask("Transfer all groups","A 50-cell waffle shows A 15, B 25 and C 10. Give the three matching sector angles in degrees, A first.","s7WafflePie",[15,25,10,0,1,0],[108,180,72],
  "Find each share of the full turn.","The shares are 30%, 50% and 20%.","Multiply each by 360° for 108°, 180° and 72°. Switch views to check.","ordered");

section("Read what the chart can support",collect,10,[25,26,27,28],"Choose a fair display and explain what information a comparison still needs.",
  ["A key for every diagram","Two waffles both show 30 shaded cells out of 100. One represents 200 pupils and the other 500. They show the same percentage, but the shaded counts are 60 and 150. Include totals when comparing counts."]);
ask("Equal shares","Group P has 12 shaded cells out of 30. Group Q has 18 shaded cells out of 45. Which group has the greater shaded percentage?","s7WafflePie",[12,9,9,0,1,0],"The percentages are equal.",
  "Reduce the two fractions before comparing.","Both reduce to two fifths.","Both represent 40%, even though Q has more shaded cells.",["Group P","Group Q","The percentages are equal."]);
ask("Make a fair display","A survey allows pupils to tick every activity they enjoy. Which step makes a pie chart of pupils' main choices possible?","s7WafflePie",[12,15,13,0,0,0],"Ask for exactly one main choice, including an other option.",
  "Every pupil must belong to exactly one sector.","Multiple ticks can count one pupil in several groups.","A single main choice per pupil gives a complete non-overlapping set.",
  ["Make the circle larger.","Ask for exactly one main choice, including an other option.","Omit all pupils who like two activities."]);
ask("Check a data poster","A poster says that 30 shaded cells in a 50-cell grid represent 30%. What percentage should the poster show?","s7WafflePie",[30,14,6,0,1,0],60,
  "Each cell represents two percentage points.","Thirty out of 50 is three fifths.","Three fifths of the whole is 60%.");
ask("Do we know enough?","In two school pie charts, the cycling sectors measure 90° and 72°. What can you say without knowing either school size?","s7WafflePie",[25,35,40,0,0,0],"The first school has a larger share cycling.",
  "Sector angles tell you about proportions.","The first share is 25%. The second is 20%.","A larger share is certain. The number cycling also depends on the total number of pupils.",
  ["The first school has more cyclists.","The first school has a larger share cycling.","The first school has exactly 18 more cyclists."]);

section("Exit · switch the display",reader,6,[29,30,31],"Link counts, angles and cells without opening the table first.");
ask("Exit · draw a sector","Nine of 40 responses belong to group B. What angle in degrees should its sector have?","s7WafflePie",[19,9,12,1,0,0],81,
  "Divide 360 by the total count.","One response represents 9°.","Nine responses give 81°.");
ask("Exit · read a sector","On a pie chart of 90 visits, a sector measures 136°. How many visits are represented?","s7WafflePie",[34,30,26,0,0,0],34,
  "Find the angle for a single visit.","One visit is worth four degrees.","Divide 136 by four to get 34 visits.");
ask("Exit · a new key","A 25-cell waffle shows 8 striped cells. The whole grid represents 100 pupils. Give the striped pupil count and the matching sector angle in degrees.","s7WafflePie",[10,8,7,1,1,0],[32,115.2],
  "Each cell stands for four pupils.","Eight groups of four give 32 pupils.","A share of 32% of 360° gives 115.2°.","ordered");

export const wafflePieDeck=assemble(lowerLessons[83],groups,cards,{model:"s7WafflePie",seed:[12,8,5,1,1,0]},{
  hook:"A group gets 8 cells on one chart and a sector wider than a right angle on another. Can both be right? Find the total before deciding.",
  objective:"Construct and interpret pie charts and waffle diagrams and compare shares when totals differ.",
  success:"I can turn a frequency into an angle and back, read a waffle key and explain what the total tells me.",
  codes:"7Ss.03 · 7Ss.05",
  homework:"Choose 40 imaginary votes across three categories. Draw a 40-cell waffle and a pie chart with a protractor. Label the totals and key. Double the counts and explain what changes in each picture.",
  examples,notes:[
    ["Whole","Use one category per response. Check that frequencies add to the total."],
    ["Sector","Angle = group count divided by total count, multiplied by 360°."],
    ["Reverse","Multiply the total count by the angle as a fraction of 360°."],
    ["Waffle","Read the key. Divide a group's cells by the number of cells in the whole waffle."],
    ["Compare","Equal angles mean equal shares. Check the totals before comparing counts."]
  ]
});
