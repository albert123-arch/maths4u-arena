import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-chart-choices";

const compare="lower-0862-s9-compare-and-question",stem="s9PairedLeaves",plot="s9MidpointPlot";
const teams="The left team records 12, 15, 18, 18, 21, 24, 26, 32. The right team records 13, 17, 19, 20, 22, 22, 27, 30. ";
const towns="Journeys in minutes are grouped from 0 to under 10, then 10 to under 20, and so on up to 50. Town A has frequencies 2, 6, 8, 3, 1 and B has 1, 2, 5, 7, 5. ";
section("Build a back-to-back display",reader,14,[1,2,3,4,5],
  "Use the tens digit as the stem and the units digit as a leaf. Include a key. For two groups, write leaves in increasing order outwards from the same central stem. Repeat every repeated observation. Read each side from the smallest stem, starting next to the stem.",
  ["Share a stem","For 22, 24 and 29 on the left and 23, 25 and 25 on the right, the row is 9 4 2 | 2 | 3 5 5. The key 2 | 2 | 3 represents 22 on the left and 23 on the right."]);
ask("Start at the stem","The key 3 | 2 | 4 shows 23 on the left and 24 on the right. In the row 6 4 1 | 2 | 0 2 2 7, which left-hand value is closest to the stem on the page?",stem,[1,0,5,0],21,
  "Start on the left immediately next to the vertical line.","The closest left-hand leaf is 1 and the stem is 2.","They represent 21.");
ask("Build the left side",teams+"Which leaves belong to stem 1 on the left, as printed from left to right?",stem,[1,0,2,0],"8 8 5 2",
  "Collect all values from 10 to 19.","The four values are 12, 15, 18 and 18. Keep both copies of 18.","Write the smallest leaf nearest the stem on the right of this list, giving 8 8 5 2.",["2 5 8 8","8 8 5 2","8 5 2"]);
ask("Read repeated leaves",teams+"Which value occurs twice in the right team?",stem,[1,0,5,0],22,
  "Look for two equal leaves on the same stem.","On the right, stem 2 has leaves 0, 2, 2 and 7.","The repeated score is 22.");
ask("Two middle ranks",teams+"Find the median for the left team.",stem,[1,0,4,0],19.5,
  "There are eight scores. Take the middle pair.","Ranks 4 and 5 are 18 and 21.","Their average is 19.5, even though there is no leaf for 19.5.");
ask("Compare ranges",teams+"How much larger is the range for the left team than the range for the right team?",stem,[1,0,8,0],3,
  "Read the extremes on each side.","The ranges are ~32-12=20~ and ~30-13=17~.","The difference is 3.");

section("From intervals to a frequency polygon",reader,14,[6,7,8,9,10],
  "For a grouped frequency polygon, plot the midpoint of each class against its frequency. Join neighbouring points with straight segments. The vertices record counts for whole intervals. They cannot reveal the exact measurements inside the classes.",
  ["From a bar to a point","For 14 to under 20 minutes with frequency 7, the midpoint is ~ (14+20)/2=17 ~. Plot (17, 7) above the centre of the bar, then connect it to the neighbouring midpoints."]);
ask("Place the first point",towns+"What is the first class midpoint in minutes?",plot,[1,1,1,0,1],5,
  "Average the two boundaries.","The first interval extends from 0 up to 10.","The midpoint is ~ (0+10)/2=5 ~ minutes.");
ask("From a bar to a vertex",towns+"For Town A, enter the coordinates for the 20 to under 30 minute class, midpoint first.",plot,[1,3,3,0,1],[25,8],
  "Use the third class and the third count.","The midpoint is 25 and the frequency is 8.","Plot (25, 8), without moving the point to a class boundary.","ordered");
ask("Finish the line",towns+"After plotting the five class points for Town A, what should you do to make the polygon through them?",plot,[1,4,5,0,0],"Join consecutive midpoints with straight segments",
  "Keep the horizontal order of the classes.","Each vertex is already placed above the midpoint of its class.","Join consecutive vertices. A smooth curve or a line through class boundaries would be a different display.",["Join consecutive midpoints with straight segments","Sort the heights before joining","Join the upper class boundaries instead"]);
ask("Compare the peaks",towns+"Enter the midpoints of the modal classes of A and B, in that order.",plot,[1,4,5,1,0],[25,35],
  "Identify the largest count in each group.","A has its maximum of 8 in the third interval. B has 7 in the fourth.","The corresponding midpoints are 25 and 35 minutes.","ordered");
ask("Inspect a claim",towns+"How many more journeys in B than A lasted at least 30 minutes?",plot,[1,5,5,1,0],8,
  "Include both final intervals.","A has ~3+1=4~ such journeys and B has ~7+5=12~.","Town B has 8 more. This compares the recorded samples.");

const tests="Test scores are 41, 43, 44, 46, 47, 50, 51 on the left and 36, 41, 45, 46, 52, 54, 55 on the right. ";
const matches="In eight matches, the left squad scores 10, 12, 12, 14, 17, 21, 25, 25 points and the right squad scores 11, 13, 15, 15, 18, 19, 20, 23. ";
const parcels="Parcel masses in g are grouped from 40 to under 44, then 44 to under 48, with equal class width up to 60. The counts are 2, 7, 9, 5, 1. ";
section("Pick the right comparison",compare,13,[11,12,14,15],
  "When the exact values are available, a stem-and-leaf diagram keeps them visible. For grouped data, report what the intervals support. State the measure you are comparing and give evidence. A comparison of medians may tell a different story from a comparison of ranges.",
  ["Compare performances","One team scores 6, 8, 10 and another scores 5, 8, 14. Both medians are 8. Their ranges are 4 and 9. On the range measure, the first team is more consistent."]);
ask("The middle score",tests+"Enter the two medians, left then right.",stem,[2,0,4,0],[46,46],
  "Each group has seven results.","The fourth observation is the middle one.","Both fourth scores are 46. Equal medians need not mean equal spreads.","ordered");
ask("A difference in spread",tests+"Find the difference between the two ranges.",stem,[2,0,7,0],9,
  "Take the largest minus the smallest on each side.","The ranges are 10 and 19.","Their difference is ~19-10=9~.");
ask("A qualifying score",matches+"How many times did the left squad score at least 20?",stem,[3,0,6,0],3,
  "Count all leaves on the twenties stem.","The qualifying scores are 21, 25 and 25.","Both 25s count. There are three matches.");
ask("The more consistent squad",matches+"Which squad has the smaller range?",stem,[3,0,8,0],"Right",
  "Use the range as the agreed measure of spread.","The left range is 15 and the right range is 12.","The right squad has the smaller range in the recorded matches.",["Left","Right","The ranges are equal"]);
ask("Plot a continuous group",parcels+"Enter the frequency polygon point for the modal class, mass first.",plot,[2,3,5,0,1],[50,9],
  "Check the boundaries of the third class.","The highest count is 9, in the class 48 to under 52.","The midpoint is 50. Plot (50, 9).","ordered");

const split="Class L records 31, 32, 33, 34, 35, 36, 39, 44, 46. Class R records 26, 27, 31, 32, 35, 38, 41, 47, 48. ";
section("When one stem becomes two rows",compare,13,[16,17,18,19,20],
  "Split a long stem into a row for leaves 0–4 and another for leaves 5–9. Use the same split for both groups and show empty rows. The data, number of observations and summaries have not changed. Use the split to see where scores cluster.",
  ["Which row?","On stem 4, the values 40, 42, 44 belong in the lower half and 45, 46, 49 in the upper half. The leaf 5 belongs to the second row only."]);
ask("A boundary leaf",split+"How many leaves are on the left in the 30–34 row?",stem,[4,1,4,0],4,
  "End the row at a leaf of 4.","The values are 31, 32, 33 and 34.","There are four. The score 35 starts the next row.");
ask("The next half",split+"How many leaves are on the right in the 35–39 row?",stem,[4,1,5,0],2,
  "Read the second row for stem 3.","The right-hand values in this half are 35 and 38.","This gives two leaves.");
ask("Check a median claim",split+"A student claims the median in L is greater. Enter the two median scores, L first.",stem,[4,1,5,0],[35,35],
  "Use rank 5 of the nine values on each side.","The fifth entries are 35 on the left and 35 on the right.","The medians are equal. The claim is false.","ordered");
ask("Check a spread claim",split+"How much greater is the range of R than the range of L?",stem,[4,1,9,0],7,
  "The largest leaf on the left is the outermost in its row.","The ranges are ~48-26=22~ in R and ~46-31=15~ in L.","The difference is 7.");
ask("A stronger conclusion",split+"Which statement is supported by the data?",stem,[4,1,5,1],"The samples have equal medians and L has a smaller range",
  "Compare two measures and limit the conclusion to these records.","The median is 35 in both sets. The ranges are 15 and 22.","This supports the statement about the samples. It cannot establish a rule for future classes.",["Everyone in L scores more than everyone in R","The samples have equal medians and L has a smaller range","Splitting the stems doubles the number of scores"]);

section("Exit check",reader,6,[21,22,23],"Decode a leaf, place a class midpoint and challenge an interpretation of a frequency polygon.");
ask("Exit · A left-hand row","In a tens-and-units diagram the row 7 4 2 2 0 | 1 | 1 3 5 5 8 9 represents five scores on the left and six on the right. What is the largest left-hand score in this row?",stem,[3,0,5,0],17,
  "On the left read outwards from the central stem.","The outer leaf 7 is the largest leaf on that side.","Combine the tens digit 1 with the units digit 7 to make 17.");
ask("Exit · Vertex",parcels+"Give the coordinates for the fourth class, midpoint first.",plot,[2,4,4,0,0],[54,5],
  "Find the boundaries of the class after 48 to under 52.","The fourth interval is 52 to under 56 and its frequency is 5.","Its midpoint is 54, so the point is (54, 5).","ordered");
ask("Exit · The exact value",parcels+"A point (50, 9) appears on the polygon. How many parcels must weigh exactly 50 g?",plot,[2,3,5,0,1],"None are guaranteed",
  "Consider nine parcels each weighing 49 g.","All nine would belong to 48 to under 52, giving exactly the same vertex.","The exact count at 50 g is unknown and could be zero.",["Exactly nine","At least one","None are guaranteed"]);

export const stemsPolygons9Deck=assemble(lowerLessons[189],groups,cards,{model:stem,seed:[1,0,3,0]},{
  hook:"Two classes claim the same median. Can a single display reveal how different the scores really are?",
  objective:"Construct ordinary and split back-to-back stem-and-leaf diagrams, plot frequency polygons and compare distributions.",
  success:"I can read leaves on either side of a stem, plot a class at its midpoint and state what the data can and cannot show.",
  codes:"9Ss.03 · 9Ss.05 · 9Ss.04",
  homework:"Make two lists of nine scores with median 42 but different ranges. Draw a split back-to-back display with a key. Then group both lists into tens and draw frequency polygons on common axes. Name one detail lost by grouping.",
  examples,notes:[
    ["Key","A stem represents leading digits. State what one leaf means, including the units."],
    ["Order","Start at the stem and read outwards. Keep repeated values."],
    ["Split rows","Leaves 0–4 and 5–9 occupy separate rows on the same stem."],
    ["Polygon","Plot each class midpoint at its frequency. Join adjacent points in class order."],
    ["Conclusion","Give a typical value, compare spread and limit the claim to the data available."]
  ]
});
