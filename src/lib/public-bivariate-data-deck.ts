import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {BivariateModel} from "./public-bivariate-data-tools";

const {groups,cards,examples,section,ask}=lessonCards<BivariateModel>();
const topic="statistics-scatter-diagrams";
const art="For 1 to 8 art sessions attended, the numbers of finished designs are 4, 4, 6, 9, 10, 10, 12 and 15 respectively. ";
const bikes="At hours 1 to 8 after a cycle shop opens, the available bike counts are 19, 15, 13, 13, 9, 9, 7 and 3 respectively. ";
const badge="Players with badges 1 to 8 score 5, 12, 15, 9, 14, 6, 8 and 11 points respectively. ";
const courier="For 1 to 8 parcels, the delivery times are 5, 8, 9, 10, 11, 12, 4 and 17 minutes respectively. ";
const carts="For cart loads of 1 to 8 kg, the stopping distances are 14, 15, 14, 11, 12, 9, 8 and 9 m respectively. ";
const plants="Eight plants have ages 1, 2, 3, 4, 4, 6, 7, 8 weeks and leaf counts 4, 6, 7, 9, 10, 12, 13, 14 in the same order. ";
const kinds=["Positive","Negative","Zero"];
section("Plot pairs and describe patterns",topic,7,[1,6,8],"Keep two measurements from one observation together. Use the horizontal coordinate first and mark a small cross.",
  ["Two measurements per plant","One plant is 3 weeks old with 7 leaves. Another is 4 weeks old with 9 leaves. Plot (3, 7) and (4, 9). Sorting each column separately could assign leaves to the wrong plant."]);
ask("Which measurements belong together?","A student attends 3 art sessions and finishes 6 designs. We want to compare attendance with output. Which entry keeps the pair correctly, with sessions on the horizontal axis?",
  "bvPlot",[1,3,0,0,0],"(3, 6)","Start with x, the horizontal variable.",
  "One person supplies both measurements. Use x = 3 and y = 6.",
  "Mark a cross at (3, 6).",["(6, 3)","(3, 6)","(3, 3)","(6, 6)"]);
ask("Read one row",art+"What ordered pair represents the fourth student? Give sessions then designs.",
  "bvPlot",[1,4,0,0,0],[4,9],"Move across to the fourth session count and look up its matching outcome.",
  "The fourth entry in the list of designs is 9.","The point is (4, 9).","ordered");
ask("How many crosses?",art+"How many separate points should appear, even though some students finished the same number of designs?",
  "bvTrace",[1,8,0],8,"Check whether any two whole pairs are identical.",
  "The x-coordinates are all different.",
  "All eight pairs give separate crosses. Two crosses may lie at the same height.");
ask("A level pair",art+"Which two session counts give exactly 10 finished designs? Enter the smaller first.",
  "bvTrace",[1,8,0],[5,6],"Look along the horizontal level y = 10.",
  "The fifth and sixth design counts are both 10.",
  "The two points are (5, 10) and (6, 10).","ordered");
ask("Vertical spread",art+"What is the range of the numbers of designs?",
  "bvTrace",[1,8,1],11,"Use the largest and smallest y-values.",
  "The highest cross has y = 15. The lowest level is y = 4.",
  "The range is 15 − 4 = 11 designs.");
ask("Rows with equal ages",plants+"List the two leaf counts at age 4 weeks in increasing order.",
  "bvPlot",[6,4,4,7,1],[9,10],"The fourth and fifth pairs have the same horizontal coordinate.",
  "The matching y-values are 9 and 10.",
  "Plot (4, 9) and (4, 10) one above the other.","ordered");
ask("A misplaced cross",plants+"A learner plots the seventh plant at (7, 10). How many squares of one leaf must the cross move upwards?",
  "bvPlot",[6,7,7,10,0],3,"Keep x = 7 fixed.",
  "The seventh record has 13 leaves.","Move up 13 − 10 = 3 units.");
ask("Choose the vertical scale","On a graph the marks 8 and 10 on the leaf axis are separated by two equal intervals. Which y-value is one interval above 8?",
  "bvPlot",[6,4,4,8,1],9,"Divide the change in labels by the number of intervals.",
  "Each small interval represents (10 − 8) ÷ 2 = 1 leaf.",
  "One interval above 8 is 9.");

section("Separate a trend from a cause",topic,6,[9,11,12],"Read the whole cloud. A positive or negative trend allows exceptions. A possible explanation still needs evidence.",
  ["A hidden variable","A café may sell more cold drinks on days when the outdoor pool is busy. Both counts can rise with temperature. The scatter diagram alone cannot show that visiting the pool causes people to buy drinks."]);
ask("Art club trend",art+"Describe the correlation.",
  "bvTrace",[1,8,0],"Positive","Compare the levels on the left and the right.",
  "Smaller session counts go with lower outputs. Larger counts generally go with more designs.",
  "This upward trend is positive correlation.",kinds);
ask("Bikes at closing time",bikes+"What type of correlation is visible?",
  "bvTrace",[2,8,0],"Negative","Trace the cloud from left to right.",
  "At later times the number remaining is generally smaller.",
  "A falling trend gives negative correlation, even with repeated counts.",kinds);
ask("A tempting first impression",badge+"The first three scores rise. Which description best fits all eight points?",
  "bvTrace",[3,3,0],"Zero","Increase Rows shown to eight. Look for a consistent straight trend.",
  "Both small and large badge numbers have a mixture of low and high scores.",
  "The full cloud shows zero linear correlation. The first three players were misleading.",kinds);
ask("Art and cause",art+"Which conclusion is justified?",
  "bvTrace",[1,8,0],"Higher attendance is associated with more designs","Ask what was measured and what was controlled.",
  "The pairs show a rising pattern. Motivation or time available could influence both variables.",
  "We can report an association. These observations alone do not establish a cause.",["Each session causes two new designs","Higher attendance is associated with more designs","Attendance determines the exact output"]);
ask("Look at an exception",courier+"What is the best first response to the short time recorded for seven parcels?",
  "bvTrace",[4,8,0],"Check the original record and the route","The point might be accurate even if it is unusual.",
  "At seven parcels the time is 4 minutes, far below the nearby values.",
  "Check the timing and delivery conditions before deciding whether the record is wrong.",["Delete the point immediately","Change the time to 14 minutes","Check the original record and the route"]);
ask("Identify the exception",courier+"Give the coordinates of the unusually low point, parcels first.",
  "bvPlot",[4,7,7,14,1],[7,4],"Match the short delivery time with its own parcel count.",
  "The seventh delivery took 4 minutes.",
  "The unusual point is (7, 4).","ordered");

section("What makes a useful line?",topic,5,[15,16],"Draw one straight line across the full range of x. Look for a balance of points on both sides along the whole line.",
  ["Between two values","A straight line passes through (2, 5) and (6, 11). Halfway between the x-values is 4. Reading halfway between 5 and 11 gives an estimate of 8. The estimate does not have to be an observation."]);
ask("Use a ruler",art+"Which drawing would represent the trend best?",
  "bvFit",[1,2,17,0],"One rising line through the middle","Look at the first cluster and the last cluster together.",
  "A fit should describe all the observations with one straight line and roughly balanced gaps.",
  "A rising line across the cloud is suitable. Joining individual measurements would obscure the overall trend.",["A zigzag through all points","One rising line through the middle","A horizontal line at the maximum"]);
ask("Read between crosses","For the art club, use the suggested line ~y=2+1.5x~. How many designs does it predict at x = 4 sessions?",
  "bvRead",[1,2,17,0,4,0],8,"Go vertically from 4 to the line, then horizontally to the y-axis.",
  "At x = 4 the line gives 2 + 1.5 × 4.",
  "The estimate is 8 designs. The recorded count at x = 4 can be different.");
ask("Keep the pairing intact","The art club records sessions and designs for each student. Before plotting, which preparation preserves the evidence?",
  "bvPlot",[1,2,2,4,0],"Keep each student’s two entries on one row","A point must represent one student.",
  "Sorting sessions and designs separately could match measurements from different students.",
  "Move complete rows together if you need to reorder the data.",["Sort the two columns separately","Keep each student’s two entries on one row","Replace each column with its mean"]);

section("Fit a line and read in both directions",topic,8,[20,21,22],"Place the points, describe the association and draw a line by eye. Follow guides in both directions.",
  ["Read a falling line","Suppose a line runs from (0, 20) to (10, 0). The height falls by 2 for each step to the right. For x = 3 the line gives y = 14. In reverse, y = 14 takes you across to the line and down to x = 3."]);
ask("Cycle hire · plot",bikes+"Which point records hour 6?",
  "bvPlot",[2,6,0,0,1],"(6, 9)","Use time as x. Look up the sixth entry.",
  "The sixth recorded bike count is 9.",
  "The point is (6, 9), level with the point for hour 5.",["(6, 9)","(9, 6)","(6, 7)"]);
ask("Cycle hire · direction",bikes+"What does the pattern suggest about availability over this period?",
  "bvTrace",[2,8,0],"Fewer bikes tend to be available later","Read the vertical variable as bikes available.",
  "The counts generally fall as time increases.",
  "The graph records availability. It cannot tell us exactly how many bikes were returned or replaced.",["No bikes were ever returned","Fewer bikes tend to be available later","Exactly two bikes leave every hour"]);
ask("Cycle hire · choose a line",bikes+"Which pair of points defines a sensible line across this scatter?",
  "bvFit",[2,12,9,0],"(0, 20) and (10, 0)","Try each pair of endpoint heights. Check both ends of the cloud.",
  "The left end should be high and the right end low. A horizontal line or rising line misses this pattern.",
  "The line through (0, 20) and (10, 0) has four crosses above and four below, spread across the range.",["(0, 0) and (10, 20)","(0, 11) and (10, 11)","(0, 20) and (10, 0)"]);
ask("Cycle hire · forward reading","A fitted line for available bikes runs from (0, 20) to (10, 0), with x in hours. Estimate the number available after 5.5 hours.",
  "bvRead",[2,20,0,0,5.5,0],9,"At x = 5 the line gives 10. What happens over half an hour?",
  "The line falls by 2 bikes per hour.",
  "20 − 2 × 5.5 = 9 bikes.");
ask("Cycle hire · reverse reading","Use ~y=20-2x~ for the number y of bikes available after x hours. At what time in hours does this line predict 6 available bikes?",
  "bvRead",[2,20,0,1,6,0],7,"Start at 6 on the y-axis, cross to the line and go down.",
  "Set 6 = 20 − 2x. Then 2x = 14.",
  "The estimate is x = 7 hours. It is a prediction from the line.");
ask("Cycle hire · compare one observation",bikes+"At hour 7 the line estimates 6 bikes. Which statement is true?",
  "bvPlot",[2,7,7,6,1],"One more bike was observed than estimated","Find the seventh recorded number.",
  "The point (7, 7) is one unit above the prediction (7, 6).",
  "The shop actually had one more bike than the line predicted.",["One more bike was observed than estimated","One fewer bike was observed than estimated","The prediction was exact"]);

section("Check a prediction against the data",topic,6,[26,31],"Distinguish a value read from the scatter from one read from a line. Look for balance along the full length of a fit.",
  ["A small difference","If a line gives 12.5 m and the observed stopping distance is 11 m, the line overestimates by 1.5 m. Compare an observation with the point on the line directly above or below it."]);
ask("Halfway through the interval","On a cycle-hire diagram the straight fit passes through (2, 16) and (8, 4). Read the estimated number of bikes at 3.5 hours.",
  "bvRead",[2,20,0,0,3.5,0],13,"Find how far the line falls per hour.",
  "It falls by 12 bikes over 6 hours. The move from 2 to 3.5 hours lowers the estimate by 3.",
  "The line gives 16 − 3 = 13 bikes.");
ask("A small sample",badge+"What is the increase in score from badge 1 to badge 3?",
  "bvTrace",[3,3,1],10,"Use only the requested two observations.",
  "The first score is 5 and the third is 15.",
  "The increase is 15 − 5 = 10 points. It does not describe the full set.");
ask("Add the other players",badge+"Why is a strong upward line through the first three points misleading?",
  "bvTrace",[3,8,1],"The full group shows no consistent upward pattern","Compare the first three points with all eight.",
  "For example, badge 3 scores 15 but badge 6 scores just 6.",
  "Using only the first three points ignores much of the evidence.",["Every data set must have a falling line","The full group shows no consistent upward pattern","The first three points must be errors"]);
ask("Cart tests · minimum",carts+"What is the shortest recorded distance in metres?",
  "bvTrace",[5,8,0],8,"Find the lowest cross.",
  "The lowest point is (7, 8).",
  "The distance is the second coordinate, 8 m.");
ask("Cart tests · repeat level",carts+"For which two loads in kg is the distance 9 m? Enter the smaller load first.",
  "bvTrace",[5,8,0],[6,8],"Read across at y = 9, then down to each load.",
  "Two points share the level 9 m.",
  "Their loads are 6 kg and 8 kg.","ordered");
ask("Cart tests · change",carts+"By how many metres does the measured distance decrease between 2 kg and 7 kg?",
  "bvTrace",[5,8,0],7,"Use the actual points at 2 and 7.",
  "The distances are 15 m and 8 m.",
  "The decrease is 15 − 8 = 7 m.");
ask("Cart tests · count",carts+"For how many runs is the measured distance strictly below 12 m?",
  "bvTrace",[5,8,0],4,"Exclude points exactly on the level 12.",
  "The distances 11, 9, 8 and 9 m are below 12 m.",
  "These occurred at four different loads.");
ask("Cart tests · balance",carts+"For the suggested line ~y=16-x~, count the crosses above it, then below it.",
  "bvFit",[5,16,6,0],[4,4],"Compare each measured distance with 16 minus its load.",
  "The measurements are above the line at 2, 3, 5 and 8 kg.",
  "They are below at 1, 4, 6 and 7 kg. There are four on each side.","ordered");

section("Test predictions against observations",topic,6,[34,36,38],"Question an unusual point. Keep the units and identify when the available evidence is too weak for a useful estimate.",
  ["A delayed delivery","A model estimates 13 minutes for a run that took 18 minutes. The point is 5 minutes above the fit. Check for a delay, a change of route or a recording error. Keep the measurement while investigating."]);
ask("Courier · axes",courier+"To estimate time from parcel count, which axes make the reading most direct?",
  "bvPlot",[4,6,6,12,1],"Parcels on x, minutes on y","Start from the variable you already know.",
  "The input is a parcel count. The response is a time.",
  "Put parcels on the horizontal axis and minutes on the vertical axis.",["Parcels on x, minutes on y","Minutes on both axes","Parcels on both axes"]);
ask("Courier · pattern",courier+"What description best accounts for the cloud?",
  "bvTrace",[4,8,0],"Generally rising with one unusually low time","Compare the point for seven parcels with its neighbours.",
  "Most times rise from 5 to 17 minutes as the count rises.",
  "The point (7, 4) is much lower than the main rising group.",["All points lie on one line","Generally rising with one unusually low time","Steadily falling throughout"]);
ask("Courier · fit",courier+"A straight line follows most points but misses the seven-parcel observation by a large distance. What should the analyst do?",
  "bvFit",[4,4,19,1],"Report the unusual point and check its context","One exception need not set the whole direction.",
  "A single low point can pull the line away from most observations.",
  "Show the point, record the uncertainty and check its circumstances. A forced bend is not a straight line of best fit.",["Bend the line to reach that point","Hide the unusual point","Report the unusual point and check its context"]);
ask("Courier · discrepancy","For a seven-parcel trip a fitted line gives ~y=4+1.5x~ minutes, with x the parcel count. The actual trip took 4 minutes. By how many minutes does the line overestimate the time?",
  "bvRead",[4,4,19,0,7,0],10.5,"Read the line at x = 7 and compare with 4.",
  "The fitted value is 4 + 1.5 × 7 = 14.5 minutes.",
  "The overestimate is 14.5 − 4 = 10.5 minutes.");
ask("Young plants · ties",plants+"How should the two four-week observations appear?",
  "bvPlot",[6,5,4,10,1],"Two crosses on the same vertical","The ages match but the counts differ.",
  "The recorded points are (4, 9) and (4, 10).",
  "Keep both crosses at x = 4. Their heights are different.",["One cross at their mean","Two crosses on the same vertical","Two crosses on the same horizontal"]);
ask("Young plants · interpretation",plants+"Which statement fits this sample?",
  "bvTrace",[6,8,0],"Older plants tend to have more leaves","Check the ages as you read the cloud.",
  "The earlier ages tend to have smaller leaf counts.",
  "The upward trend supports a tendency. The two four-week plants show that age does not fix the count.",["Every plant grows exactly two leaves per week","Age alone determines leaf count","Older plants tend to have more leaves"]);
ask("Young plants · a missing age",plants+"What can be read directly at five weeks?",
  "bvPlot",[6,6,5,11,1],"No five-week observation was recorded","Look for x = 5 in the original records.",
  "The two age-4 observations are followed by one at age 6.",
  "There is no age-5 observation. A line could supply an estimate, which should be labelled as such.",["Exactly eleven leaves","No five-week observation was recorded","The plant has no leaves"]);

section("Inside and outside the data range",topic,7,[41,42,46],"Compare predictions from a line with measured data. Predictions well outside the observed range require extra caution.",
  ["A prediction too far","A bike line that drops by two bikes per hour from 20 predicts −4 bikes after 12 hours. A count cannot be negative. A short period of decreasing availability cannot justify extending that line indefinitely."]);
ask("Time series or scatter?","Eight different students each report their sessions attended and designs finished. How should these pairs be shown to compare the two measurements?",
  "bvPlot",[1,8,8,15,1],"One cross for each student","There is no time sequence connecting the students.",
  "Each student contributes one pair.",
  "Use separate crosses so the cloud is visible without implying a path through the students.",["Join the points in register order","One cross for each student","One bar for the class total"]);
ask("Count higher outputs",art+"How many students finished at least ten designs?",
  "bvTrace",[1,8,0],4,"Include points on the boundary.",
  "The qualifying counts are 10, 10, 12 and 15.",
  "Four students finished at least ten designs.");
ask("Count is not enough",art+"The horizontal line y = 9.5 leaves four crosses on each side. What makes it a poor fit?",
  "bvFit",[1,9.5,9.5,1],"All early points are below it and all late points above","Look at the two ends separately.",
  "At x = 1 to 4 all counts are below 9.5. At x = 5 to 8 all exceed 9.5.",
  "The equal totals conceal a missed upward trend. Tilt the line to follow the cloud.",["It misses all eight crosses","All early points are below it and all late points above","Every fit must be horizontal"]);
ask("Estimate attendance","Use the art club line ~y=2+1.5x~ where y is designs and x is sessions. How many sessions does it suggest for 11 designs?",
  "bvRead",[1,2,17,1,11,0],6,"Start from the vertical axis.",
  "Set 11 = 2 + 1.5x. Subtract 2 to obtain 9 = 1.5x.",
  "The line suggests x = 6 sessions.");
ask("Return to the recorded pair",art+"Give the point for the student who attended 7 sessions, x first.",
  "bvPlot",[1,7,0,0,0],[7,12],"Read the seventh count from the records.",
  "The actual output at x = 7 was 12 designs.",
  "The plotted point is (7, 12).","ordered");
ask("Highest observed input",art+"What is the greatest observed x-coordinate?",
  "bvTrace",[1,8,1],8,"Read the horizontal limit of the data, not the limit of the graph paper.",
  "The rightmost observation is (8, 15).",
  "Its input value is 8 sessions.");
ask("Choose a safer prediction","An art club fits a rising line to students attending between 1 and 8 sessions. Which prediction is supported by the observed range?",
  "bvFit",[1,2,17,0],"Output at 5 sessions","Check which proposed input lies between the observed endpoints.",
  "Five lies between 1 and 8. Both 14 and 30 are beyond the data.",
  "The prediction at 5 is an interpolation. The distant values require extrapolation.",["Output at 30 sessions","Output at 5 sessions","Output at 14 sessions"]);
ask("Beyond the last point","For observations covering 1 to 8 sessions, a line is ~y=2+1.5x~. What value does the line give at 10 sessions? Enter the unrounded value, even though the prediction is less reliable.",
  "bvRead",[1,2,17,0,10,0],17,"Substitute 10 and compare it with the observed range.",
  "The arithmetic gives 2 + 1.5 × 10.",
  "The line predicts 17 designs. The data stop at 8 sessions, so this is extrapolation.");
ask("Check the upper end",art+"The fitted line predicts 14 designs for 8 sessions. By how many designs does this underestimate the observation?",
  "bvTrace",[1,8,1],1,"Compare the final recorded output with 14.",
  "The actual output was 15 designs.",
  "The line falls short by 15 − 14 = 1 design.");

section("Review the evidence",topic,5,[48,52,54],"Use an ordered pair to check a reading. For a line, distinguish counts above, below and exactly on it.",
  ["What if no cross is on the line?","A line can pass between all eight crosses and still represent their trend. Compare vertical gaps on the left, in the middle and on the right. A line drawn through just the first and last observations can miss the middle."]);
ask("Carts · direction",carts+"Which correlation best describes this test?",
  "bvTrace",[5,8,0],"Negative","Look at the distances for low and high loads.",
  "In this test the higher loads generally have shorter recorded distances.",
  "This is a negative association, with some variation between trials.",kinds);
ask("Carts · span of inputs",carts+"Find the range of loads in kg.",
  "bvTrace",[5,8,1],7,"Use the horizontal coordinates of the endpoints.",
  "Loads run from 1 kg to 8 kg.",
  "The range is 8 − 1 = 7 kg.");
ask("Carts · mean distance",carts+"Calculate the mean of the eight recorded distances in m.",
  "bvTrace",[5,8,0],11.5,"Use the observations rather than a line.",
  "The total distance is 14 + 15 + 14 + 11 + 12 + 9 + 8 + 9 = 92 m.",
  "The mean is 92 ÷ 8 = 11.5 m.");
ask("Carts · lower observations",carts+"How many distances are below their mean of 11.5 m?",
  "bvTrace",[5,8,0],4,"Imagine a horizontal line at 11.5.",
  "The distances 11, 9, 8 and 9 m are below the mean.",
  "The count is 4.");
ask("Carts · points on the line",carts+"How many observations lie exactly on ~y=16-x~?",
  "bvFit",[5,16,6,0],0,"Calculate the predicted value at each load.",
  "The fitted distances are 15, 14, 13, 12, 11, 10, 9 and 8 m.",
  "Every observation differs from its fitted value by 1 m. None lies on the line.");
ask("Carts · read down","Use the suggested line ~y=16-x~ for distance y in metres and load x in kg. What load corresponds to 10.5 m?",
  "bvRead",[5,16,6,1,10.5,0],5.5,"Start halfway between 10 and 11 on the vertical axis.",
  "10.5 = 16 − x.",
  "The estimated load is 16 − 10.5 = 5.5 kg.");
ask("Carts · read across","A load of 3.5 kg is tested. What distance in metres is predicted by the cart line through (0, 16) and (10, 6)?",
  "bvRead",[5,16,6,0,3.5,0],12.5,"The distance decreases by one metre for each extra kilogram in this model.",
  "The line has equation y = 16 − x.",
  "At 3.5 kg the estimate is 16 − 3.5 = 12.5 m.");

section("Audit a claim",topic,5,[56,58],"Use the labels, the size of the sample and the range of inputs to decide what a graph can tell you.",
  ["A flat relationship","A horizontal fit gives the same predicted output at every input. If you know only that output, it cannot single out one input. Try matching both endpoint heights in the lab."]);
ask("Check an entry",badge+"Which badge belongs to the player with a score of 6?",
  "bvPlot",[3,6,0,6,1],6,"Find 6 in the scores column and read its partner.",
  "The sixth score is 6.",
  "The point is (6, 6). The two numbers happen to coincide.");
ask("Can the badge predict the score?",badge+"What would you report about using a badge number to predict the next player’s score?",
  "bvTrace",[3,8,0],"There is no useful straight trend here","A badge labels a player. Check whether high and low scores are separated.",
  "The cloud has no clear upward or downward pattern.",
  "A badge number alone gives little reason to expect a high or a low score.",["Higher badge numbers guarantee higher scores","There is no useful straight trend here","The next player must score 11"]);
ask("Check a central estimate","A horizontal reference line for game scores is drawn at the mean, y = 10. What value does it give for badge 4?",
  "bvRead",[3,10,10,0,4,0],10,"A horizontal line has the same height everywhere.",
  "At x = 4 the line is still at y = 10.",
  "It gives 10 points. This is a group estimate and need not equal the individual score.");
ask("An apparent duplicate","A four-week plant with 9 leaves is recorded in row 4. Another plant has exactly the same measurements. Their crosses coincide. How should you handle the records?",
  "bvPlot",[6,4,4,9,0],"Keep both records and note the overlap","The same coordinates can arise from different observations.",
  "Both pairs are (4, 9), so one cross covers the other.",
  "Keep both observations. A note or a frequency label can show the overlap.",["Discard the second plant","Move a cross to a different age","Keep both records and note the overlap"]);

section("Independent check",topic,5,[59,60,61],"Plot, interpret and make one prediction from a given line.");
ask("Exit · pair",plants+"Give the ordered pair for the final plant, age first.",
  "bvPlot",[6,8,0,0,0],[8,14],"Match the last entry of each list.",
  "The final plant is 8 weeks old with 14 leaves.",
  "Use x = 8 and y = 14, giving (8, 14).","ordered");
ask("Exit · evidence",bikes+"What is supported by this sample?",
  "bvTrace",[2,8,0],"Later times tend to have fewer available bikes","Look for a broad pattern without assuming it continues forever.",
  "The cloud slopes down from left to right.",
  "The data show an association during the sampled hours. They give no guarantee for another day.",["The shop always runs out after ten hours","Later times tend to have fewer available bikes","Later times must cause a loss of exactly two bikes per hour"]);
ask("Exit · reverse prediction","A line for designs y against sessions x passes through (2, 5) and (8, 14). Estimate the number of sessions for 9.5 designs on this line.",
  "bvRead",[1,2,17,1,9.5,0],5,"The target value lies halfway between 5 and 14.",
  "Halfway between the two heights corresponds to halfway between the inputs.",
  "The estimate is (2 + 8) ÷ 2 = 5 sessions.");

export const bivariateDeck=assemble(course[92],groups,cards,{model:"bvTrace",seed:[3,3,0]},{
  hook:"The first three players score more as their badge numbers increase. What happens when you reveal the next five?",
  objective:"Plot paired observations, describe correlation, draw a line of best fit by eye and use it to estimate in both directions.",
  success:"I can keep pairs intact, justify a trend using the full cloud and explain why a prediction might be unreliable.",
  codes:"C9.5 / E9.5 · scatter diagrams, correlation and a straight line of best fit",
  homework:"Choose two measurable quantities such as the length and width of ten leaves. Predict the association. Collect ten pairs with units, plot crosses, describe the trend and draw a line by eye if suitable. Give one estimate within the measured range and explain a limitation.",
  examples,notes:[
    ["Pairs","One cross represents two values from one observation. Use labelled axes with units and even scales. Keep repeated observations, including any that overlap."],
    ["Correlation","A positive trend rises from left to right. A negative trend falls. Zero correlation describes no straight-line trend. A small sample can mislead, and correlation alone does not establish a cause."],
    ["Line of best fit","Use a ruler to draw one straight line by eye across the full data range. Look for a roughly even spread either side along its length. It may pass through no observations."],
    ["Reading a line","To estimate y, go up from x to the line and across to the vertical axis. Reverse the directions to estimate x from y. The questions give a particular line when an exact reading is required."],
    ["Reliability","Interpolation uses the observed range. Extrapolation goes beyond it, where the trend may change. Check unusual observations before drawing conclusions. The lab uses illustrative data."]
  ]
});
