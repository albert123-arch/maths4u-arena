import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-probability-models";

const sim="s8MaxTrial",edge="s8SquareEdge";
const start="Spin two independent fair wheels, each numbered 1 to 5 in equal sectors. Record the higher score, counting a tie once. ";

section("Predict the winning score",reader,9,[1,2,3],
  "The maximum of two numbers is the larger value, or their common value in a tie. Predict which maximum you will see most often. Test the claim first on paper and then in the model.",
  ["Four rounds on three-sector wheels","Pairs (2, 3), (2, 2), (1, 2), (3, 1) produce 3, 2, 2, 3. Each round contributes one result. Two maxima of 2 in four trials give a recorded rate of ~1/2~."]);
ask("Score the first rounds",start+"Run 1 begins (1, 3), (3, 2), (2, 3), (4, 2), (2, 3), (5, 5). How many maxima of 3 and how many of 5 are recorded?",sim,[5,6,1,0],[4,1],
  "Write one result under each pair.","The six results are 3, 3, 3, 4, 3, 5.","There are four 3s and one 5. A double 5 contributes only once.","ordered");
ask("Make a prediction",start+"Which score can be the maximum in the largest number of ordered pairs?",edge,[5,5,5,0],"5",
  "Consider a high score with any lower partner.","A maximum of 5 can be produced anywhere along the fifth row or fifth column.","It has nine possible cells. The lower maxima have shorter edges.",["1","3","5","They are all equally likely"]);
ask("A short-run surprise",start+"The first ten rounds give counts 1, 0, 4, 2, 3 for maxima 1 to 5. Give the most common maximum and its experimental probability.",sim,[5,10,1,0],[3,"2/5"],
  "Read the position of the tallest observed bar.","The third bar is tallest, with four hits.","The maximum 3 occurred in ~4/10=2/5~ of the rounds. Short samples need not match the prediction.","ordered");

section("Keep a repeatable record",reader,13,[4,5,6,7],
  "Fix the wheel size, run number and final number of trials. To extend a sample, keep its run number. A new run generates a new sequence. Never add cumulative counts from overlapping samples.",
  ["Avoid counting a trial twice","A score appears eight times after 20 rounds and 18 times after 50 rounds in the same run. The added 30 rounds contain ~18-8=10~ hits. Their rate is ~10/30=1/3~."]);
ask("Build the tally",start+"In a five-by-five grid, how many cells have both scores at most 3, and how many have maximum exactly 3?",edge,[5,5,3,1],[9,5],
  "The inner square belongs to smaller maxima.","Both scores at most 3 give a three-by-three square. It has nine cells.","Take away the four cells at most 2 to leave five cells with maximum 3.","ordered");
ask("Extend to 25",start+"At 25 trials, run 1 has counts 2, 1, 6, 7, 9. Find the fraction with maximum at least 4.",sim,[5,25,1,0],"16/25",
  "Take both of the highest bars.","The counts of 4 and 5 add to ~7+9=16~.","There were 25 trials, so the fraction is ~16/25~.");
ask("Extend to 100",start+"In run 1 the count of 5 rises from 9 at 25 rounds to 36 at 100 rounds. What fraction of the additional rounds gave a 5?",sim,[5,100,1,0],"9/25",
  "Subtract the earlier count and the earlier sample size.","The new block has 27 hits in 75 trials.","Its fraction is ~27/75=9/25~.");
ask("Extend to 500",start+"In run 1 a maximum of 5 occurs 185 times in 500 rounds. The model predicts ~9/25~. Find the observed rate and the absolute gap from the prediction.",sim,[5,500,1,1],["0.37","0.01"],
  "Convert both fractions to decimals.","The observed rate is ~185/500=0.37~. The model predicts ~9/25=0.36~.","The gap is ~0.01~. A single long run can be further from the model than a shorter one.","ordered");

section("Prove the pattern in the grid",reader,15,[8,9,10,11,12],
  "Shade every pair with both scores at most the chosen value. Remove the smaller square where both scores are below it. The remaining edge represents one exact maximum.",
  ["The edge for four","With at least four sectors on both wheels, there are ~4^2=16~ cells with maximum at most 4. Nine have maximum at most 3. This leaves ~16-9=7~ cells with maximum 4."]);
ask("Two ways to count",start+"A pupil counts five pairs in row 5 and five pairs in column 5. Which pair has been counted twice? Give its two scores.",edge,[5,5,5,0],[5,5],
  "Find the intersection of the row and the column.","The pair is in row 5 and column 5.","The common cell ~(5,5)~ must appear just once.","ordered");
ask("Every edge",start+"List the numbers of pairs for maxima 1, 2, 3, 4 and 5 in that order.",edge,[5,5,1,1],[1,3,5,7,9],
  "Each new square adds a row and a column with one shared cell.","The differences of consecutive square numbers are ~1,4-1,9-4,16-9,25-16~.","The counts 1, 3, 5, 7 and 9 sum to 25, so every pair is covered.","ordered");
ask("A probability from an edge",start+"Find the probability of a maximum of 4.",edge,[5,5,4,1],"7/25",
  "Take the difference between two nested squares.","There are ~4^2-3^2=7~ qualifying pairs.","All 25 pairs have equal chance, so the probability is ~7/25~.");
ask("Group the high scores",start+"What is the probability of a maximum greater than 3?",edge,[5,5,3,1],"16/25",
  "Count the lower square instead.","Nine cells have maximum at most 3.","The other ~25-9=16~ cells give ~16/25~.");
ask("Fair game or close game?",start+"A wins for a maximum of 5 or 2. B wins every other round. Which player has the advantage and by how many pairs?",edge,[5,5,2,1],"B by 1",
  "Combine two separate edges for A.","A has ~9+3=12~ winning pairs. B has ~25-12=13~.","B has one extra pair, a probability advantage of ~1/25~.",["A by 1","B by 1","B by 3","Equal chances"]);

section("Generalise and try to break the rule",reader,17,[13,14,15,16,17],
  "For equal wheels numbered from 1 to n, a maximum k uses k cells in one row and k in one column. The shared corner is one cell. Check which parts of the argument survive unequal wheel sizes.",
  ["Seven sectors","If both wheels run to 7, a maximum of 6 occupies ~6+6-1=11~ pairs. The denominator uses the full grid, so the probability is ~11/49~."]);
ask("Write a general rule","Two independent fair wheels show integers 1 to n. For ~1\\le k\\le n~, which expression counts ordered pairs with maximum k?",edge,[8,8,6,1],"2k − 1",
  "Subtract the smaller square from the larger one.","The number is ~k^2-(k-1)^2~.","Expanding gives ~k^2-(k^2-2k+1)=2k-1~.",["2k","2k − 1","k squared","k + 1"]);
ask("Scale to ten","Two independent fair wheels are numbered 1 to 10. Give the probabilities of maximum 5 and maximum 10, in order.",edge,[10,10,5,1],["9/100","19/100"],
  "Apply the edge rule twice.","The counts are ~2(5)-1=9~ and ~2(10)-1=19~.","The full grid has 100 pairs, so the probabilities are ~9/100~ and ~19/100~.","ordered");
ask("Recover a score","Two identical independent fair eight-sector wheels show 1 to 8. Which maximum has probability ~13/64~?",edge,[8,8,4,1],7,
  "The desired edge contains 13 cells.","Set ~2k-1=13~.","Then ~2k=14~, so the maximum is 7.");
ask("Unequal wheels","One fair wheel shows 1 to 4, the other independently shows 1 to 7. What is the probability of maximum 6?",edge,[4,7,6,1],"1/7",
  "Which wheel can reach 6?","The second wheel must show 6 and all four first scores work.","The probability is ~4/28=1/7~. The square rule no longer applies beyond 4.");
ask("Design a target","One fair wheel shows 1 to 4, the other independently shows 1 to 8. Win if the maximum is at least k. Which integer k gives a fair game?",edge,[4,8,4,1],5,
  "Aim for sixteen winning cells.","If the maximum is at most 4, the lower square has sixteen pairs.","The remaining sixteen have maximum at least 5. This gives exactly half of the grid.");

section("Exit · defend the model",reader,6,[18,19,20],"Count a boundary, estimate a rate and decide which conclusions are supported by the evidence.");
ask("Exit · the top edge","Two independent fair wheels each show 1 to 6. Find the probability of maximum 6.",edge,[6,6,6,1],"11/36",
  "Allow for the common corner.","The sixth row and sixth column contain ~6+6-1=11~ different cells.","There are 36 pairs altogether, giving ~11/36~.");
ask("Exit · a longer record","For two independent fair wheels numbered 1 to 8, a maximum of 8 occurs 117 times in 500 rounds. Give the observed rate and the theoretical probability in order.",sim,[8,500,1,1],["117/500","15/64"],
  "Use the record first, then the complete grid.","The observed fraction is ~117/500~.","There are ~8+8-1=15~ top pairs out of 64, giving ~15/64~.","ordered");
ask("Exit · explain a zero","A ten-round experiment on equal five-sector wheels never records maximum 2. What probability does the fair independent model still assign to maximum 2?",edge,[5,5,2,0],"3/25",
  "Find the pairs even if none appeared.","The possible pairs are ~(1,2),(2,1),(2,2)~.","Each has chance ~1/25~, so the model probability remains ~3/25~.");

export const highFives8Deck=assemble(lowerLessons[150],groups,cards,{model:sim,seed:[5,10,1,0]},{
  hook:"You can choose one winning score before two wheels spin. The higher result counts. Which number would you choose?",
  objective:"Investigate the distribution of a maximum, compare a simulation with a complete grid and prove a rule for its edges.",
  success:"I can count a tie once, explain the sequence of odd numbers and check where my rule stops working.",
  codes:"8Sp.02 · 8Sp.03 · 8Sp.04 · TWM.02 · TWM.03 · TWM.04",
  homework:"Choose two equal wheels with a new number of sectors. Predict the distribution of the maximum. Compare three fresh runs with 100 trials each, describing the variation. Change one wheel and explain exactly which rows or columns are lost.",
  examples,notes:[
    ["Maximum","Take the higher of the two scores. Count a tie as one result."],
    ["Cumulative count","If both wheels reach k, the count at most k is ~k^2~."],
    ["Edge count","For two wheels reaching k, ~k^2-(k-1)^2=2k-1~."],
    ["Probability","Divide by the number of equally likely ordered pairs."],
    ["Experiment","Fix the number of trials. Use fresh runs to investigate variability."]
  ]
});
