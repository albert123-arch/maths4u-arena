import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-decimals-percentages";

section("Discover the diamond",reader,15,[1,2,3,4,5,6],"Read corners A, B, C, D clockwise from top left. Put the mean of the two neighbouring corners at each edge midpoint. Join these four points to make a diamond.",
  ["Read one edge in both directions","If the top corners are 1.6 and 4.2, the top mean is ~(1.6+4.2)/2=2.9~. If you know 1.6 and the mean 2.9, recover the other corner with ~2(2.9)-1.6=4.2~."]);
ask("Missing square cards","A and B are the top corners. Their mean is 2.4 and A is 1.2. The right edge has mean 4.3. Give B and then the bottom-right corner C.","s8DiamondBack",[24,43,36,17,12,0],[3.6,5],
  "Double each edge mean to recover the corner sum.","The top sum is 4.8, so B is ~4.8-1.2=3.6~.","The right sum is 8.6, so C is ~8.6-3.6=5~.","ordered");
ask("Complete the lower edges","The corners A, B, C, D are 1.2, 3.6, 5 and 2.2. Give the bottom mean and the left mean in that order.","s8Diamond",[12,36,50,22,0,0],[3.6,1.7],
  "The bottom joins C to D. The left joins D to A.","The bottom is ~(5+2.2)/2=3.6~.","The left is ~(2.2+1.2)/2=1.7~.","ordered");
ask("One route to the centre","The top diamond value is 2.4 and the bottom value is 3.6. Average them to find the centre.","s8Diamond",[12,36,50,22,1,0],3,
  "Add the opposite values before halving.","The opposite sum is ~2.4+3.6=6~.","The centre is half of six, giving three.");
ask("Test the other route","The left diamond value is 1.7 and the right is 4.3. What centre do these two values give?","s8Diamond",[12,36,50,22,1,0],3,
  "Check the total before taking its mean.","The sum is ~1.7+4.3=6~.","The centre is three again. Investigate whether this is always true.");
ask("Try different corner cards","A, B, C, D are 0.4, 2.8, 6.2 and 1. A midpoint holds the mean of its two neighbouring corners. Give the top plus bottom and then the left plus right.","s8Diamond",[4,28,62,10,0,0],[5.2,5.2],
  "Compute each edge, including the one joining D and A.","The top and bottom are 1.6 and 3.6. Their sum is 5.2.","The left and right are 0.7 and 4.5. The sum is 5.2 again.","ordered");
ask("Find a missing diamond value","A completed diamond has top 1.6, right 4.5 and bottom 3.6. What is the left value?","s8Diamond",[4,28,62,10,0,0],.7,
  "Use the equality of the two opposite sums.","The top and bottom total 5.2. The right value uses 4.5 of this sum.","Subtract to obtain 0.7 for the left value.");

section("Make and test a conjecture",reader,14,[7,8,9,10,11],"Predict which values will change when one corner moves. Use a negative example and a general argument to justify the rule.",
  ["Change one corner","Increasing A by 0.4 adds 0.2 to the top mean and 0.2 to the left mean. The other two edges stay fixed. Each opposite sum therefore increases by 0.2, and the centre rises by 0.1."]);
ask("Crossing zero","The corner cards A, B, C, D are −1.5, 0.5, 2.5 and −0.5. Give the top mean and the bottom mean.","s8Diamond",[-15,5,25,-5,0,0],[-.5,1],
  "Keep the sign of a negative total when halving.","The top has sum −1 and mean −0.5.","The bottom has sum two and mean one.","ordered");
ask("Which total is halved?","The corners are −1.5, 0.5, 2.5 and −0.5. Give the sum of all four corners and then the centre.","s8Diamond",[-15,5,25,-5,1,0],[1,.25],
  "The centre is the average of the top and bottom means.","The four corners have sum one. The opposite means add to 0.5.","A second halving gives 0.25. The centre is one quarter of the corner sum.","ordered");
ask("Raise A by a tenth","A is increased by 0.1 while B, C and D stay fixed. Give the increase in the top mean and the increase in the centre.","s8Diamond",[13,36,50,22,0,0],[.05,.025],
  "One of two numbers in the top pair has changed.","The top rises by half of 0.1, or 0.05. The bottom stays fixed.","The centre rises by half of 0.05, or 0.025.","ordered");
ask("Hold the top fixed","Increase A by 0.6 and decrease B by 0.6. Keep C and D unchanged. Select every value guaranteed to stay fixed.","s8Diamond",[18,30,50,22,0,0],"Top|Bottom|Centre",
  "Follow the two changes separately.","The top sum and the bottom sum are unchanged. The right falls by 0.3 while the left rises by 0.3.","The centre and both horizontal edge means stay fixed.",["Top","Right","Bottom","Left","Centre"]);
ask("Why must opposite sums match?","For any four corners A, B, C, D, what is the sum of the top and bottom means?","s8Diamond",[17,26,44,31,1,0],"(A + B + C + D) ÷ 2",
  "Add the two halves before simplifying.","The top and bottom give ~(A+B)/2+(C+D)/2~.","Every corner occurs once with a factor of one half. The left and right use exactly the same four terms.",["A + B + C + D","(A + B + C + D) ÷ 4","(A + B + C + D) ÷ 2"]);

section("Work back around the square",reader,14,[12,13,14,15,16],"Begin with one corner, recover the next three, then use the unused edge as a check. Decide whether a different start can work.",
  ["A return test","For edge means 1, 3, 4, 2 clockwise from the top, start with A equal to 0.6. Then B is 1.4, C is 4.6 and D is 3.4. The final calculation ~2(2)-3.4=0.6~ returns to A."]);
ask("Three recovered corners","The top, right, bottom and left means are 2.5, 3.2, 3.6 and 2.9. Start with A equal to 1.8. Give B, C and D in order.","s8DiamondBack",[25,32,36,29,18,0],[3.2,3.2,4],
  "Double the edge and subtract the known corner each time.","B is ~5-1.8=3.2~ and C is ~6.4-3.2=3.2~.","D is ~7.2-3.2=4~. Check that the left mean is ~5.8/2=2.9~.","ordered");
ask("Change the start","Use the same means 2.5, 3.2, 3.6 and 2.9, starting at the top. Try A equal to 2. Give B and D.","s8DiamondBack",[25,32,36,29,20,0],[3,3.8],
  "Use the two edges that touch A.","The top sum is five, so B is three. The left sum is 5.8, so D is 3.8.","The remaining C is 3.4. The bottom sum is still 7.2.","ordered");
ask("Can a new start rescue it?","The top, right, bottom and left means are 2.5, 3.2, 3.6 and 3.0. Can any starting A make all four correct?","s8DiamondBack",[25,32,36,30,18,0],"No, the opposite sums differ",
  "Check the edge clues before choosing a corner.","The top and bottom total 6.1. The left and right total 6.2.","The two totals must be equal for any choice of A, so this set is impossible.",["Yes, choose A = 0","Yes, choose A = 2.5","No, the opposite sums differ"]);
ask("Repair just one clue","Keep top 2.5, right 3.2 and bottom 3.6. Give the correct left mean and the centre.","s8DiamondBack",[25,32,36,30,20,0],[2.9,3.05],
  "Set equal totals for opposite pairs.","The left mean is ~2.5+3.6-3.2=2.9~.","The centre is half of 6.1, giving 3.05.","ordered");
ask("The final check misses","Top, right, bottom and left means are 1.2, 2.4, 3.7 and 2.3. Start at A equal to 0.6. Give the value reached after four steps and the absolute gap from the start.","s8DiamondBack",[12,24,37,23,6,0],[.2,.4],
  "Rebuild each corner and keep the last return separate from A.","The next corners are ~2.4-0.6=1.8~, ~4.8-1.8=3~ and ~7.4-3=4.4~.","The return is ~4.6-4.4=0.2~, missing 0.6 by 0.4.","ordered");

section("Make two different solutions",reader,11,[17,18,19,20],"Design a new square, hide its corners and test whether the clues determine a unique solution. Explain the alternating change.",
  ["A family of solutions","Add 0.2 to A and C. Subtract 0.2 from B and D. On every edge one increase meets one equal decrease. All four means stay fixed."]);
ask("All four means equal","All four edge means are 2.1. Start with A equal to 0.8. Give B, C and D in order.","s8DiamondBack",[21,21,21,21,8,0],[3.4,.8,3.4],
  "Every adjacent pair must total 4.2.","The next card is ~4.2-0.8=3.4~. Subtract 3.4 from 4.2 for C.","The square alternates between 0.8 and 3.4, ending with D equal to 3.4.","ordered");
ask("A different square with the same edges","Starting at A, the corners are 1, 3, 4, 2. Raise A and C by 0.3 while keeping all four means fixed. Give the new B and D.","s8Diamond",[10,30,40,20,1,0],[2.7,1.7],
  "The sum along each edge must stay fixed.","Each neighbour of an increased corner must decrease by 0.3.","B becomes 2.7 and D becomes 1.7. Each pair still has the original sum.","ordered");
ask("Choose an extra clue","Four consistent edge means are known. Which extra number guarantees one unique set of corner values?","s8DiamondBack",[20,35,30,15,10,0],"The value of A",
  "Try varying A while retaining the edge means.","The centre and the corner sum follow from the edges, so neither fixes the starting value.","Specifying A lets you recover each next corner in a single way.",["The centre","The sum of all four corners","The value of A"]);
ask("Design for a centre","The centre must be 2.75. A, B and C are 1.4, 2.6 and 3.8. Give the required D and the left edge mean.","s8Diamond",[14,26,38,20,0,0],[3.2,2.3],
  "The total of the corners must be four times the centre.","The target sum is 11. The given three total 7.8, so D is 3.2.","The left mean is ~(3.2+1.4)/2=2.3~.","ordered");

section("Exit · predict, reverse and verify",reader,6,[21,22,23],"Justify a centre value, reconstruct two corners and explain a change to an edge.");
ask("Exit · centre with negatives","The corner values are −2.2, 1.6, 4.8 and 0.6. Find the centre.","s8Diamond",[-22,16,48,6,0,0],1.2,
  "All four corners contribute equally.","The corner sum is 4.8.","Divide by four for a centre of 1.2.");
ask("Exit · reverse two edges","A is 1.3, the top mean is 2.7 and the right mean is 3.1. Give B and C.","s8DiamondBack",[27,31,23,19,13,0],[4.1,2.1],
  "Start at A and use the top then the right edge.","The top sum gives ~B=5.4-1.3=4.1~.","The right sum gives ~C=6.2-4.1=2.1~.","ordered");
ask("Exit · an edge change","All corners stay fixed except C, which rises by 0.8. Give the increase in the right edge mean and in the centre.","s8Diamond",[10,20,30,40,0,0],[.4,.2],
  "The right edge uses two corners and the centre uses four.","The right mean increases by half of 0.8, giving 0.4.","The centre increases by a quarter of 0.8, giving 0.2.","ordered");

export const diamondDecimalsDeck=assemble(lowerLessons[109],groups,cards,{model:"s8Diamond",seed:[12,36,50,22,0,0]},{
  hook:"Four numbers sit at the corners of a square. Will the two routes across the inner diamond always give the same centre?",
  objective:"Use grouped decimal calculations to construct midpoint values, recover missing numbers and explain which clues make a solution possible.",
  success:"I can justify the opposite-sum rule, detect inconsistent clues and build two different squares with the same inner diamond.",
  codes:"8Nf.04",
  homework:"Choose four signed corner values in tenths and compute the edge means. Swap only the means with a partner. Find two solutions, then add one extra clue that fixes the corners. Explain why it works.",
  examples,notes:[
    ["Edges","The number at an edge midpoint is the sum of its two corners divided by two."],
    ["Reverse","Double the edge mean and subtract the known corner."],
    ["Opposites","Each pair of opposite edges has a sum equal to half the corner total."],
    ["Centre","Average either opposite pair, or divide the corner total by four."],
    ["Alternation","Increase one opposite pair of corners and decrease the other by the same amount to preserve every edge."]
  ]
});
