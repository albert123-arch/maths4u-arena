import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const venn="prob-two-set-venn",survey="sets-two-counts",formal="prob-extended-venn",given="prob-conditional-groups";

section("Read four separate regions",venn,7,[1,2,4],"The rectangle is the whole sample space. Keep the people outside both circles in the denominator. Circle size does not show the number of people.",
  ["One ticket per person","A survey has 6 in A only, 2 in both, 3 in B only and 1 in neither. A random person is in A with probability ~(6+2)/12=2/3~."]);
const studios="A studio takes a random name from its register. The numbers are 9 in art (A) only, 6 in both art and band (B), 5 in band only and 4 in neither. ";
ask("Size of the register",studios+"Give the total number of names, then the probability of art only.",
  "vpPick",[9,6,5,4,0,0],[24,"3/8"],"Include all four regions in the total.",
  "There are ~9+6+5+4=24~ different names.","Only 9 take art without band. Their chance is ~9/24=3/8~.","ordered");
ask("Read the overlap",studios+"Find ~P(A\\cap B)~, the probability that the name belongs to both groups.",
  "peVenn",[9,6,5,4,2],"1/4","Look at the lens shared by the circles.",
  "Six names are in both groups.","The chance is ~6/24=1/4~.");
ask("The entire band",studios+"Give the number in B and the probability of B.",
  "vpPick",[9,6,5,4,6,0],[11,"11/24"],"Band members may also do art.",
  "There are ~5+6=11~ names inside B.","All 24 names can be drawn, so ~P(B)=11/24~.","ordered");
ask("At least one activity",studios+"What is the probability of art or band or both?",
  "vpPick",[9,6,5,4,0,0],"5/6","Count the overlap once.",
  "Add the three inside regions to obtain ~9+6+5=20~.","The chance is ~20/24=5/6~. This also equals ~1-4/24~.");
ask("A complement",studios+"Find ~P(A')~, the chance that the name is outside A.",
  "vpPick",[9,6,5,4,3,0],"3/8","Reverse the selection of A.",
  "Outside A are the 5 doing band only and the 4 in neither.","This gives ~(5+4)/24=3/8~. It agrees with ~1-15/24~.");

section("Construct and test",survey,6,[6,7,8],"The total for A includes the overlap. Start in the middle and subtract it from each group total to find the single-group regions.",
  ["Make a check sum","Of 18 people, 10 ski and 7 skate. Three do both. Only skiing gives 7, only skating gives 4, so ~18-7-3-4=4~ do neither."]);
const market="Of 40 stalls, 23 accept cards (A), 19 accept vouchers (B) and 8 accept both. Pick a stall at random. ";
ask("Complete a market survey",market+"Give the counts in A only, B only and neither, in that order.",
  "vpSurvey",[40,23,19,8,0,0],[15,11,6],"Fill the middle with 8 before subtracting.",
  "The two outer parts of the circles are ~23-8=15~ and ~19-8=11~.","The union has ~15+8+11=34~ stalls, leaving ~40-34=6~.","ordered");
ask("Test a member","A stall accepts a voucher but cannot take a card. Let A mean takes cards and B mean takes vouchers. Select all true descriptions.",
  "vpPick",[15,8,11,6,0,0],"B only|Outside A|In the union","Decide which side of each boundary contains the stall.",
  "The stall is in B but outside A. This is the B-only region.","That region belongs to the union. It is outside the overlap.",["B only","Both","Outside A","In the union"]);
ask("Two payment methods",market+"Find ~P(A\\cap B)~.",
  "peVenn",[15,8,11,6,2],"1/5","Use the shared region, with the whole market as the pool.",
  "Eight stalls take both methods.","Their chance is ~8/40=1/5~.");

section("Distinguish or from exactly one",venn,6,[9,10,11],"Inclusive or allows both. Exactly one excludes the overlap. State the event in ordinary words before choosing regions.",
  ["Test the word or","If 5 people use only a bus, 4 only a train and 3 both, then 12 use either or both. Only 9 use exactly one."]);
ask("At least one payment method",market+"Find the probability that the stall takes a card or a voucher, including both.",
  "vpSurvey",[40,23,19,8,7,0],"17/20","Remove one copy of the overlap from the sum of the group totals.",
  "There are ~23+19-8=34~ stalls in the union.","This gives ~34/40=17/20~.");
ask("Just one method",market+"Find the probability that exactly one of the two methods is accepted.",
  "vpPick",[15,8,11,6,0,0],"13/20","Leave out the shared eight as well as the outside six.",
  "The two qualifying counts are ~23-8=15~ and ~19-8=11~.","They are disjoint. Their total gives ~26/40=13/20~.");
ask("Neither method",market+"Find the probability that the stall accepts neither of these methods.",
  "peVenn",[15,8,11,6,4],"3/20","Subtract the union from all stalls.",
  "The union has 34 stalls, leaving ~40-34=6~ outside.","The probability is ~6/40=3/20~.");
ask("Two different restrictions",market+"Give the probability of taking vouchers but no cards, then that of taking no cards at all.",
  "vpSurvey",[40,23,19,8,4,0],["11/40","17/40"],"The second event includes the stalls with neither method.",
  "There are ~19-8=11~ voucher-only stalls, giving ~11/40~.","The 6 stalls with neither also take no cards. This gives ~17/40~.","ordered");

section("Recover an overlap",survey,7,[13,15,16],"Use the outside count to find the union. Adding the two circle totals counts the shared region twice. The excess over the union is the overlap.",
  ["Work backwards","There are 50 entries, 7 outside and 29 and 24 in the two sets. The overlap is ~29+24-(50-7)=10~."]);
const film="A club picks one of 60 films at random. Of these, 34 have subtitles (A), 27 have audio description (B) and 9 have neither. ";
ask("Find the double count",film+"Give the number with at least one feature, then the number with both.",
  "vpSurvey",[60,34,27,1,7,0],[51,10],"Change Both until the outside count is 9.",
  "The union contains ~60-9=51~ films.","Adding both group totals gives 61. The excess ~61-51=10~ counts the overlap a second time.","ordered");
ask("One missing feature",film+"Find the probability of subtitles without audio description.",
  "vpSurvey",[60,34,27,10,1,0],"2/5","Find how many subtitled films have both features.",
  "There are ~34+27-51=10~ with both, leaving ~34-10=24~ with subtitles only.","The chance is ~24/60=2/5~.");
ask("At most one feature",film+"Find the probability that the film has at most one feature.",
  "vpPick",[24,10,17,9,2,0],"5/6","At most one includes zero.",
  "The overlap contains 10 of the 60 films. Only these have two features.","The event has probability ~1-10/60=5/6~.");
const kits="Among 45 kits there are 26 with a lamp (A) and 22 with a battery (B). In all, 37 have at least one of these items. Pick one kit at random. ";
ask("Inventory check",kits+"Find the numbers with both items and with neither, in that order.",
  "seCounts",[45,26,22,3],[11,8],"Find the excess over the union and then the shortfall from 45.",
  "The two circle totals add to 48. The shared region has ~48-37=11~ kits.","There are ~45-37=8~ kits outside the circles.","ordered");
ask("Missing a battery",kits+"Find the probability of a lamp but no battery.",
  "vpSurvey",[45,26,22,11,1,0],"1/3","Subtract the overlap from the lamp total.",
  "There are ~26-11=15~ kits with just a lamp.","Their probability is ~15/45=1/3~.");
ask("Explain an impossible survey","A survey of 30 people reports 21 in A and 17 in B. What is the smallest possible number in both groups?",
  "vpSurvey",[30,21,17,12,2,0],8,"The union cannot exceed 30. Reduce Both until the outside region reaches zero.",
  "The sum 38 exceeds the survey size by 8, so at least 8 must occur twice.","With 8 shared there are 13 in A only, 9 in B only and none outside. The minimum is possible.");

section("Recover a missing region",survey,6,[19,20,22],"Use all the information in the rectangle. A probability times the survey size gives the corresponding count when everyone is equally likely.",
  ["Convert a chance to a count","In 32 equally likely entries, an event with probability ~3/8~ contains ~32(3/8)=12~ entries."]);
const boats="One of 48 boats is chosen at random. There are 14 with a sail (A) only, 10 with a motor (B) only and 6 with neither. ";
ask("The missing lens",boats+"Give the number with both and then the total with a sail.",
  "vpPick",[14,0,10,6,2,0],[18,32],"Change Both until the total is 48.",
  "The three known regions contain ~14+10+6=30~ boats. The overlap must contain 18.","Add the sail-only boats to get ~18+14=32~ with a sail.","ordered");
ask("Motor included",boats+"What is the probability that the boat has a motor?",
  "vpPick",[14,18,10,6,6,0],"7/12","Count both motor regions.",
  "The 18 with both and the 10 with a motor only give 28.","The chance is ~28/48=7/12~.");
ask("Sail or motor but not both",boats+"Find the probability that exactly one is fitted.",
  "peVenn",[14,18,10,6,3],"1/2","Only the two side regions qualify.",
  "The qualifying boats number ~14+10=24~.","This gives ~24/48=1/2~.");
ask("The two extremes",boats+"Find the probability that the boat has both features or neither.",
  "vpPick",[14,18,10,6,0,0],"1/2","Reverse the exactly-one selection.",
  "There are ~18+6=24~ boats in the two required regions.","The probability is ~24/48=1/2~, the complement of exactly one.");

section("Use probability as evidence",venn,6,[23,24,26],"Return to counts when a survey gives probabilities and group totals together. Keep the same denominator until the selection rule changes.",
  ["Check feasibility","For a uniform choice from 20 cards, ~P(A)=0.4~ requires 8 cards. An overlap of 9 would be impossible."]);
const prints="One of 80 prints is chosen at random. There are 44 signed (A) and 35 framed (B). The probability of neither is ~1/5~. ";
ask("Use the probability outside",prints+"Give the number with neither feature, then the number with both.",
  "vpSurvey",[80,44,35,0,8,0],[16,15],"Set the outside count using the probability.",
  "There are ~80/5=16~ with neither. The union contains 64.","The overlap must contain ~44+35-64=15~.","ordered");
ask("Only a signature",prints+"Find the probability of a signed, unframed print.",
  "vpSurvey",[80,44,35,15,1,0],"29/80","Remove the shared 15 from the signed group.",
  "The count is ~44-15=29~.","Each print is equally likely, giving ~29/80~.");
ask("Only a frame",prints+"Find the probability of a framed print without a signature.",
  "vpPick",[29,15,20,16,4,0],"1/4","Use the framed-only region.",
  "The framed-only count is ~35-15=20~.","This gives ~20/80=1/4~.");
ask("A mistaken shortcut",prints+"Which fraction gives the probability of a print with exactly one feature?",
  "vpPick",[29,15,20,16,0,0],"49/80","Include both single-feature regions.",
  "The counts for the two regions are 29 and 20.","Their sum is 49. The union would also include the 15 with both.",["79/80","64/80","49/80","15/80"]);

section("Read a nested event",formal,6,[27,29,30],"A prime means outside that set. For a bracketed expression, decide which regions it includes before taking a complement.",
  ["Translate an intersection","~A\\cap B'~ means inside A and outside B. Choose A only, even if most of A is in the overlap."]);
const music="Pick one of 50 tracks uniformly at random. For acoustic (A) and instrumental (B) the counts are A only 12, both 8, B only 18, neither 12. ";
ask("Check the two totals",music+"Give ~P(A)~ then ~P(B)~.",
  "vpPick",[12,8,18,12,3,0],["2/5","13/25"],"Include 8 in each circle total.",
  "The counts are ~12+8=20~ and ~18+8=26~.","Dividing each by 50 gives ~2/5~ and ~13/25~.","ordered");
ask("One or both labels",music+"Find ~P(A\\cup B)~.",
  "peVenn",[12,8,18,12,1],"19/25","Use the three inside regions.",
  "There are ~12+8+18=38~ tracks with at least one label.","The probability is ~38/50=19/25~.");
ask("Neither label",music+"Find ~P((A\\cup B)')~.",
  "vpPick",[12,8,18,12,7,0],"6/25","Reverse the union.",
  "The only region outside the union has 12 tracks.","This gives ~12/50=6/25~.");
ask("Remove A from B",music+"Find ~P(A'\\cap B)~.",
  "vpPick",[12,8,18,12,0,0],"9/25","Follow both instructions together.",
  "The track must be outside A and inside B. Only B alone qualifies.","That region gives ~18/50=9/25~.");

section("Reverse just one set",formal,5,[31,32],"For a union, include a region whenever it meets either condition. Often just one region has to be excluded.",
  ["Try the opposite","The only way to miss ~A'\\cup B~ is to be inside A and outside B. Exclude A only."]);
ask("Outside A or inside B",music+"Find ~P(A'\\cup B)~.",
  "vpPick",[12,8,18,12,0,0],"19/25","The region A only fails both conditions.",
  "Include the overlap, B only and neither. Their counts are 8, 18 and 12.","The chance is ~38/50=19/25~. The selected tracks differ from the union of A and B.");
ask("Complement of both",music+"Find the probability that a track does not have both labels together.",
  "vpPick",[12,8,18,12,2,0],"21/25","Keep the tracks with one label as well as those with none.",
  "Only the 8 in the intersection fail this test.","The complement gives ~1-8/50=21/25~.");

section("Change the selection pool",given,6,[33,34],"Extended. Given information limits the possible results. Cross out regions outside the allowed pool. Divide the successes still possible by the size of this pool.",
  ["Choose only cyclists","Of 40 visitors, 16 cycle and 6 both cycle and run. A randomly chosen cyclist runs with probability ~6/16=3/8~. The other visitors cannot be chosen."]);
ask("A track from B",music+"The track is known to be instrumental. Find the probability it is acoustic.",
  "vpPick",[12,8,18,12,3,2],"4/13","Use In B as the pool and A as the desired event.",
  "There are ~18+8=26~ instrumental tracks. Only 8 of them are acoustic.","The new probability is ~8/26=4/13~.");
ask("A track outside A",music+"Given that the track is not acoustic, find the probability that it is instrumental.",
  "vpPick",[12,8,18,12,6,4],"3/5","Outside A there are two eligible regions.",
  "The pool now contains ~18+12=30~ tracks. The overlap cannot be drawn.","There are 18 instrumental tracks left, so the chance is ~18/30=3/5~.");

section("Exit check",given,5,[35,36,37],"Identify the four regions, decide who can be chosen and compare the favourable count with that pool.");
const sport="Of 36 players, 19 practise archery (A), 15 play basketball (B) and 7 do both. A player is chosen at random. ";
ask("Exit · the outside count",sport+"How many play neither of these sports?",
  "vpSurvey",[36,19,15,7,0,0],9,"Count the union first.",
  "The number playing at least one is ~19+15-7=27~.","Subtract from 36 to leave 9.");
ask("Exit · just one sport",sport+"What is the probability of exactly one of these sports?",
  "vpSurvey",[36,19,15,7,0,0],"5/9","Subtract 7 from each group.",
  "The two side regions have counts 12 and 8.","There are 20 successes in 36, giving ~5/9~.");
ask("Exit · within a circle",sport+"Given that the player plays basketball, find the chance that the player also practises archery.",
  "vpPick",[12,7,8,9,0,0],"7/15","Use the 15 basketball players as your pool.",
  "Of those 15 players, the 7 in both groups practise archery.","The probability is ~7/15~.");

export const vennProbabilityDeck=assemble(course[132],groups,cards,{model:"vpPick",seed:[12,8,18,12,3,0]},{
  hook:"Can two events have the same probability even if they include different people? Try replacing one region with another of equal size.",
  objective:"Reconstruct two-set surveys, translate events into regions and calculate probabilities with a clearly defined selection pool.",
  success:"I can check that the four counts sum to the survey size, explain an inclusive or, and justify the denominator I use.",
  codes:"C8.3 / E8.3 · C8.1 / E8.1 · C1.2 / E1.2 · E8.4",
  homework:"Invent a survey of 48 people with 24 in A and 18 in B. Make two valid diagrams with different overlaps. Compare the probabilities of exactly one group and of A given B.",
  examples,notes:[
    ["Core and Extended","Fill the intersection before finding the two single-group regions. Count everyone in the rectangle once."],
    ["Audit the numbers","The overlap cannot exceed either group. All four region counts must be non-negative whole numbers."],
    ["Inclusive or","~n(A\\cup B)=n(A)+n(B)-n(A\\cap B)~. Subtract another overlap for exactly one."],
    ["Read the brackets","~(A\\cup B)'~ means neither. ~(A\\cap B)'~ means at most one. These usually give different probabilities."],
    ["Extended selection","Given B, only B is available. For a uniform choice and a non-empty B, the probability of A given B is ~n(A\\cap B)/n(B)~."],
    ["Experiment","Keep the four counts fixed. Choose A, then compare Everyone with In B. Explain why the numerator as well as the denominator may change."]
  ]
});
