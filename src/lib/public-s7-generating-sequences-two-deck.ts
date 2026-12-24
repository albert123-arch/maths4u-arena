import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-sequences";

section("Build the next pattern",reader,12,[1,2,3,4,5,6,7],"Draw each stage and mark only what changes. Count the centre and the ends separately from a group that grows.",
  ["A counter fan","A fan has four arms and one fixed centre counter. Start with one counter on each arm. Each arm grows by one counter per stage. The totals are 5, 9, 13. The centre is counted once, and each jump adds four."]);
ask("Three arms","A pattern has a centre bead and three arms. Each arm has one extra bead at stage 1, two at stage 2 and so on. Give the totals at stages 1, 2 and 3.","s7Rays",[1,3,1,0],[4,7,10],
  "Count the beads away from the centre before adding the centre.","The three arms carry 3, 6 and 9 beads at the first three stages.","Add one fixed bead to each total. This gives 4, 7 and 10.","ordered");
ask("Remove the centre","Remove the centre from a five-arm design. Each arm still contains as many counters as the stage number. Enter totals at stages 2, 3 and 4, then the increase per stage.","s7Rays",[2,5,0,0],[10,15,20,5],
  "There are five equal groups at every stage.","The totals are ~5\\times2=10~, ~5\\times3=15~ and ~5\\times4=20~.","Every arm gains one counter, giving a change of 5.","ordered");
ask("Filling the gap","A pattern with one centre has totals 7, 13, □, 25. Each arm gains one dot per stage. Find the number of arms and the missing total.","s7Rays",[3,6,1,0],[6,19],
  "Use a pair of neighbouring totals.","The jump from 7 to 13 is 6. That gives six arms.","Stage 3 has ~6\\times3+1=19~ dots. Another six gives 25.","ordered");
ask("New dots only","A wheel grows from seven arms of length 3 counters to seven arms of length 4 counters. It keeps one central counter. Enter the old total, the new total and the number added.","s7Rays",[4,7,1,1],[22,29,7],
  "Count a single shared centre in both drawings.","The first drawing uses ~7\\times3+1=22~ counters.","The next has 29. Only seven counters are new.","ordered");
ask("Two designs, same jump","Build two patterns with four arms, one with a centre and one without. Which statements are true for every stage?","s7Rays",[3,4,1,0],"Both add four counters|The centred design always has one extra counter",
  "Change only the centre control. Compare the results at stages 2 and 3.","The totals are 9 and 8 at stage 2, then 13 and 12 at stage 3.","Both designs gain one counter per arm. Their totals always differ by the single centre counter.",["Both add four counters","Both have the same total","The centred design always has one extra counter","Removing the centre reduces the jump"]);
ask("Flag panels","A banner has a fixed pair of end tiles, one at each end. Each middle column contains three tiles. Stage 1 has one middle column. Give the totals at stages 1, 2 and 5.","s7TileMat",[1,3,1,0],[5,8,17],
  "Keep both ends when the middle grows.","One column gives ~3+2=5~ tiles and two give ~6+2=8~.","Five columns contain 15 tiles. Add two ends for 17.","ordered");
ask("Colours at the ends","At stage 4 a mat has four middle columns of five tiles each and three extra tiles at each end. Enter the total, the next total and the number of end tiles at stage 5.","s7TileMat",[4,5,3,0],[26,31,6],
  "Only a middle column is added.","Four columns hold 20. With six extra tiles there are 26.","A fifth column gives 31. The six end tiles have not changed.","ordered");

section("Shared edges",reader,13,[8,9,10,11,12,13,14],"Make rectangular frames in a row. Keep one complete upright between neighbours. Each gap between successive dots is one stick.",
  ["A row of windows","A frame two sticks wide and one stick tall uses six sticks. Another frame shares one upright, so it adds five. Three frames require ~6+5+5=16~ sticks."]);
ask("Joined squares","Draw one, two and three unit squares in a row. Neighbours share an edge. Enter the three stick totals.","s7Panels",[2,1,1,0],[4,7,10],
  "Start with four sticks. The next square uses one old side.","Each extra square needs a top, a bottom and one upright.","The totals are 4, 7 and 10. Counting four per square counts shared edges twice.","ordered");
ask("Spot the repeated side","Tom says five joined unit squares use 20 sticks. Mark the shared sides in your drawing. Select the explanation that corrects his count.","s7Panels",[5,1,1,0],"There are four shared sides, so use 16 sticks",
  "How many joins are there between five neighbours in a line?","The five separate squares would need 20 sticks. Joining them creates four shared edges.","Each shared side had been counted twice. Subtract four to get 16.",["Five edges are shared, so use 15 sticks","There are four shared sides, so use 16 sticks","Every square needs four new sticks"]);
ask("Tall windows","A row has three joined panels. Each is one stick wide and two sticks high. Give the total number of vertical sticks, the number of horizontal sticks and the total.","s7Panels",[3,1,2,0],[8,6,14],
  "Count both end uprights as well as the inside ones.","Four uprights of height 2 use 8 sticks. The top and bottom each use 3.","Together the vertical and horizontal lengths use 14 sticks.","ordered");
ask("A wide opening","A panel is three sticks across and two high. Find the first panel total, the increase for each further panel sharing one upright and the total after four panels.","s7Panels",[4,3,2,1],[10,8,34],
  "For the next panel add a top, a bottom and one more upright.","The first panel needs ~3+3+2+2=10~. Every extra panel needs ~3+3+2=8~.","Four panels require ~10+3\\times8=34~ sticks.","ordered");
ask("Work from two totals","A row of panels one stick high uses 15 sticks at stage 2 and 22 at stage 3. Enter the constant increase, the number of sticks along the top of a single panel and the stage 4 total.","s7Panels",[3,3,1,0],[7,3,29],
  "One new upright uses one stick. The rest of the increase is shared equally between top and bottom.","The increase is 7. Subtract the upright, leaving 6 for two equal horizontal runs of 3.","Each panel is three sticks wide. The fourth brings the total to ~22+7=29~.","ordered");
ask("Change the height","Four panels are each two sticks wide. Compare a strip with height 1 and a strip with height 3. Give the two stick totals in that order and their difference.","s7Panels",[4,2,1,0],[21,31,10],
  "The four panels need five uprights.","Both strips use 16 horizontal sticks. Add 5 vertical sticks in the first and 15 in the second.","The totals are 21 and 31. Raising five uprights by two adds ten sticks.","ordered");
ask("Two ways to count","A strip of six joined panels is two sticks across per panel and two sticks high. Count all vertical sticks and all horizontal sticks. Enter the two counts and the total. Check by starting from one panel.","s7Panels",[6,2,2,0],[14,24,38],
  "There is one more upright than the number of panels.","Seven uprights use 14 sticks. Two long rails each use 12, giving 24 horizontal sticks.","There are 38 sticks. The first frame needs 8 and the five additions need 6 each, also giving 38.","ordered");

section("Rebuild a missing drawing",reader,10,[15,16,17,18,19],"Use the number added to infer what a missing picture could look like. Give a reason when the data allow more than one design.",
  ["Count backwards","A mat has five columns of three tiles and two extra tiles at each end. It uses 19 tiles. To recover stage 4, remove just one column of three. Leave both ends in place."]);
ask("Reconstruct a ray pattern","A counter design with a single centre and equal arms has 17 counters at stage 4. Each arm contains four counters besides the centre. Sketch the previous stage. Give the number of arms and the previous total.","s7Rays",[4,4,1,0],[4,13],
  "Remove the shared counter before dividing.","The 16 outer counters form four arms of four.","For stage 3 keep those arms but use three counters on each, making 13 with the centre.","ordered");
ask("Missing column","A tile mat has totals 10, 14, □, 22. Each new middle column is the same size, and both ends have equal fixed counts. Draw stage 3. Give the column height, the number of tiles at each end and the missing total.","s7TileMat",[3,4,3,0],[4,3,18],
  "Find the new column size from consecutive drawings.","The jump is 4, so the first stage has 4 middle tiles. The other 6 are split equally between the ends.","Each end has three tiles. Stage 3 uses ~3\\times4+6=18~ tiles.","ordered");
ask("Finish the row","A sketch shows a strip of panels, each one stick wide and three high. The complete drawing used 23 sticks. How many panels were drawn? Enter that count and the count of upright strips, including both ends.","s7Panels",[2,1,3,0],[4,5],
  "Set aside the three sticks of the very first upright.","Each panel then needs two horizontal sticks and three vertical sticks. The remaining 20 sticks make four groups of five.","There are four panels and five uprights. The total is ~5\\times3+8=23~.","ordered");
ask("Same totals, different pictures","Draw a five-arm pattern with one centre and a row of panels two sticks wide and one high. Use the stage number for both the arm length and the panel count. Select the conclusion supported by your drawings and explain it.","s7Panels",[3,2,1,1],"The totals agree at every stage",
  "Compare both the first total and the increase for all later stages.","The centred pattern starts at 6 and grows by 5. The strip starts at 6 and adds two top sticks, two bottom sticks and one upright each time.","Both sequences start at the same value and make the same jump. Different pictures can generate exactly the same list.",["They agree only at stage 1","The arm pattern grows faster","The totals agree at every stage","The strip grows faster"]);
ask("Two missing stages","A growing display uses 17 tiles at stage 3 and 32 tiles at stage 6. Each new column has the same number of tiles. Enter the increase, the stage 4 total and the stage 5 total.","s7TileMat",[3,5,1,0],[5,22,27],
  "Three new columns separate the two drawings.","The 15 extra tiles are spread over three jumps. Each adds 5.","The missing totals are 22 and 27. One more column gives 32.","ordered");

section("Only whole diamonds",reader,7,[20,21,22],"Join equal four-stick diamonds in a single strip, sharing one complete edge at each join. Reserve the first edge before grouping the remaining sticks.",
  ["A limited supply","With 18 sticks keep one for the starting edge. The other 17 make five groups of 3 and leave 2. You can finish five diamonds and need one more stick to finish a sixth."]);
ask("A box of sticks","A strip starts with one four-stick diamond. Each new diamond shares one side. With 29 sticks, enter the greatest number of complete diamonds, the number of sticks used and the number left over.","s7DiamondBudget",[29,0],[9,28,1],
  "After reserving the first edge, divide the remaining sticks into groups of three.","There are 28 sticks after setting one aside. Nine complete groups of three fit.","Use ~1+9\\times3=28~ sticks. This leaves one spare, too few for a tenth diamond.","ordered");
ask("Just enough","Select every supply that can be used up exactly by making one unbroken strip of whole diamonds.","s7DiamondBudget",[25,0],"25|31|40",
  "A complete strip uses one more stick than a multiple of three.","Subtract one from 25, 27, 31 and 40. The results are 24, 26, 30 and 39.","Only 26 fails to split into whole groups of three. Use 25, 31 or 40 sticks.",["25","27","31","40"]);
ask("A claim about the next diamond","There are 44 sticks. A pupil says one more stick will complete another diamond. Test the claim. Enter the maximum number now, the number of spare sticks now and the extra sticks actually needed for one more diamond.","s7DiamondBudget",[44,0],[14,1,2],
  "Check the total used by fourteen complete diamonds.","Fourteen use ~1+14\\times3=43~ sticks, leaving one.","The next diamond needs three sticks altogether. Two more are needed, so the claim fails.","ordered");

section("Predict without drawing every stage",reader,11,[23,24,25,26,27,28],"Check a claim on a small drawing first. Use the repeated part to reach a distant stage and test if a proposed total is possible.",
  ["A twentieth design","A design starts with 9 tiles and gains 4 per stage. It takes 19 jumps from stage 1 to stage 20. The predicted total is ~9+19\\times4=85~. Check your method on stage 2 before using it."]);
ask("A large wheel","A six-arm wheel has one centre and gains one counter on each arm per stage. Which is the total at stage 30? Choose the calculation and justify what is counted once.","s7Rays",[6,6,1,0],"6 × 30 + 1",
  "Picture six sets of thirty with one shared centre.","There are 180 counters on the arms. The central counter is separate and is included just once.","The total is 181. Adding the centre to the length of each arm would count it six times.",["6 × 31","6 × 30 + 1","6 × 29 + 1","30 + 6"]);
ask("Double the stage","A mat has four extra tiles at each end and three tiles per middle column. Sam doubles the stage from 12 to 24 and expects the total to double. Enter the two totals, then how much too large Sam’s prediction is.","s7TileMat",[6,3,4,0],[44,80,8],
  "The eight end tiles do not double.","Twelve columns give ~36+8=44~ tiles. Twenty-four give ~72+8=80~.","Sam predicts ~2\\times44=88~, which includes one extra set of eight end tiles.","ordered");
ask("Can this total occur?","A row of joined square panels uses one stick per side. A builder wants exactly 101 sticks in a completed strip. Give the nearest achievable total below 101 and the nearest above. Explain why 101 is missed.","s7Panels",[4,1,1,0],[100,103],
  "Subtract the initial upright. Every panel then adds three sticks.","The remaining 100 sticks do not make whole groups of three. The adjacent multiples are 99 and 102.","Put the upright back. The neighbouring totals are 100 and 103.","ordered");
ask("A long fence","Each panel is three sticks wide and four high. A strip has 25 panels sharing uprights. Enter the number of upright strips, the total number of vertical sticks and the total number of sticks of both directions.","s7Panels",[5,3,4,1],[26,104,254],
  "Check two panels first. How many uprights support two panels?","There are 26 uprights with four sticks each, so 104 vertical sticks.","Top and bottom need ~2\\times3\\times25=150~ more sticks. The total is 254.","ordered");
ask("Find a distant design","A display grows by six counters each time. It has one centre and six arms with a single counter each at stage 1. At which stage will it contain 301 counters? Give the stage, then the total at the previous stage.","s7Rays",[4,6,1,0],[50,295],
  "Set the centre aside before sharing among the arms.","The 300 counters besides the centre make six groups of 50. Stage 50 has that many on each arm.","One earlier stage needs six fewer counters, giving 295.","ordered");
ask("When do they meet?","Mat A has three tiles per column and five extra tiles at each end. Mat B has five tiles per column and one extra at each end. Find the first stage where their totals agree. Enter that stage and the shared total.","s7TileMat",[1,3,5,0],[4,22],
  "Compare the eight extra end tiles of A with B’s gain of two per column.","Each column lets B catch up by 2. Four columns compensate for the eight extra end tiles of A.","At stage 4 the totals are ~4\\times3+10=22~ and ~4\\times5+2=22~. The gap was positive at all earlier stages.","ordered");

section("Independent check",reader,7,[29,30,31],"Mark the repeated part on each sketch. Estimate your answer and then use a counting rule.");
ask("Exit · central bead","A pattern has eight arms of equal length, one fixed bead in the centre and one bead per arm at stage 1. Each arm gains one bead per stage. Enter the increase per stage and the total number of beads at stage 11.","s7Rays",[5,8,1,0],[8,89],
  "Lengthen every arm by one bead at each new stage.","There are eight arms, so the increase is 8.","Stage 11 uses ~8\\times11+1=89~ beads.","ordered");
ask("Exit · diamond supply","Use 60 sticks for a strip of diamonds, each sharing one side with the previous one. Enter the greatest number of whole diamonds and the number of unused sticks.","s7DiamondBudget",[60,0],[19,2],
  "Keep one starting edge apart.","After setting aside one stick, 59 remain. Nineteen groups of three use 57 of these.","The strip of 19 uses 58 sticks, leaving 2.","ordered");
ask("Exit · a shared upright","Each panel in a row is four sticks wide and three high. Find the total for the first panel, the increase when a panel is attached and the total for eight panels.","s7Panels",[4,4,3,0],[14,11,91],
  "Count one fewer upright for each panel after the first.","A single panel needs ~2(4+3)=14~ sticks. An extra panel needs ~4+4+3=11~.","There are seven more panels after the first, so ~14+7\\times11=91~ sticks.","ordered");

export const generatingSequencesTwoDeck=assemble(lowerLessons[45],groups,cards,{model:"s7Panels",seed:[3,2,2,0]},{
  hook:"A row of five separate square frames needs twenty sticks. How many can you save if neighbours share one side?",
  objective:"Generate sequences from spatial patterns, describe what changes at each step and use that structure to test distant predictions.",
  success:"I can separate fixed and repeated parts, reconstruct a missing stage and explain why some totals are impossible.",
  codes:"7As.01 · TWM.01 · TWM.03",
  homework:"Invent two different drawings with a first total of 7 and an increase of 4. Sketch stages 1, 2 and 3. Predict the stage 20 total, decide whether 100 is possible and explain your conclusion to someone who has not seen the drawings.",
  examples,notes:[
    ["Growth","Mark the new parts in a different colour. Check that the same number is added at every step."],
    ["Fixed parts","A shared centre is counted once. Keep the end tiles fixed when adding middle columns."],
    ["Frames","Count every shared edge once. A strip of panels has one more upright than panels."],
    ["Stage number","Moving from stage 1 to stage 20 takes 19 jumps. Start with the full first drawing."],
    ["Whole stages","Remove the fixed count before grouping the repeated parts. A remainder can rule out an exact total."]
  ]
});
