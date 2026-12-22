import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {BivariateModel} from "./public-bivariate-data-tools";

const {groups,cards,examples,section,ask}=lessonCards<BivariateModel>();
const topic="statistics-scatter-diagrams";
const boats="For model boats with sail areas 1 to 8 cm², the recorded distances are 4, 7, 7, 10, 10, 13, 5 and 14 cm respectively. ";
const ice="At minutes 1 to 8, the measured masses of ice remaining in eight separate trials are 17, 15, 15, 11, 9, 10, 6 and 6 g respectively. ";
const maze="On attempts 1 to 8, a player takes 16, 14, 15, 11, 10, 10, 8 and 6 seconds respectively to solve a maze. ";
const spin="Paper spinners have blade lengths 1, 2, 2, 4, 5, 6, 8, 8 cm and flight times 3, 6, 5, 7, 10, 11, 14, 13 seconds in the same order. ";

section("Investigate an unusual value",topic,15,[1,2,3,4,5],"Plot every boat, including the exception. Use the main cloud to fit a straight line and compare a measurement with a prediction.",
  ["Check a launch","For a sail area of 4 cm² a boat travels 10 cm. A proposed line predicts 9 cm. The gap is 1 cm above the line. Try the same comparison at 7 cm². A much larger gap calls for a check of the launch conditions."]);
ask("Protect the measurement",boats+"One run appears unusual. Which action should come first when making the diagram?",
  "bvPlot",[7,7,0,0,1],"Plot every recorded pair","A surprising measurement can still be genuine.",
  "A scatter diagram shows the recorded observations. Keep the unusual value visible.",
  "Plot all eight pairs, then check how the boat was launched.",["Remove the lowest distance","Plot every recorded pair","Replace the unusual measurement with the mean"]);
ask("Mark the unusual boat",boats+"Give the coordinates of the point well below the main trend. Enter area then distance.",
  "bvPlot",[7,7,7,13,1],[7,5],"Look at the boats on either side of the seventh trial.",
  "Distances of 13 and 14 cm surround a much shorter distance of 5 cm.",
  "The unusually low point is (7, 5). The remaining boats show a generally positive association.","ordered");
ask("Test a proposed fit",boats+"Which line best follows the main trend across the full plotted range?",
  "bvFit",[7,10,10,0],"From (0, 3) to (10, 18)","Drag the two ends. Inspect the gaps over both halves of the diagram.",
  "Seven points lie within 1 cm vertically of the line from (0, 3) to (10, 18). The eighth is well below it.",
  "The rising line follows the main cloud. Record and investigate the exception rather than hiding it.",["From (0, 18) to (10, 3)","From (0, 3) to (10, 18)","From (0, 10) to (10, 10)"]);
ask("Predict a launch","For a sail of area x cm² the chosen line predicts a distance of ~3+1.5x~ cm. Estimate the distance for a sail of area 5.5 cm².",
  "bvRead",[7,3,18,0,5.5,0],11.25,"The area lies halfway between 5 and 6.",
  "The line gives 3 + 1.5 × 5.5 = 3 + 8.25.",
  "The estimate is 11.25 cm. A real run need not reach this exact distance.");
ask("Quantify the gap","A boat with a 7 cm² sail moves 5 cm. The proposed line passes through (0, 3) and (10, 18). How far below the line is this recorded distance in cm?",
  "bvRead",[7,3,18,0,7,0],8.5,"Compare the measured and fitted heights at exactly the same area.",
  "The line rises by 15 over 10, giving a fitted distance of 3 + 1.5 × 7 = 13.5 cm.",
  "The observation is 13.5 − 5 = 8.5 cm below the fit.");

section("Challenge a prediction",topic,16,[6,7,8,9,10,11],"Plot the ice trials, check the direction of association and test the limits of a falling line. Question 12 is optional enrichment.",
  ["One step beyond the data","A fitted mass drops from 15 g at minute 2 to 6 g at minute 8. Each extra minute lowers the prediction by 1.5 g. At minute 9 this predicts 4.5 g, but even this small step is outside the measured interval."]);
ask("Ice trials · choose the point",ice+"Which cross should be added for minute 6?",
  "bvPlot",[8,6,0,0,1],"(6, 10)","Keep elapsed time on the horizontal axis.",
  "In the sixth trial the recorded mass is 10 g.",
  "The cross is at (6, 10). A rise from the previous measurement is possible because the trials are separate.",["(10, 6)","(6, 9)","(6, 10)"]);
ask("Ice trials · read the change",ice+"How many grams less remain at minute 8 than at minute 1?",
  "bvTrace",[8,8,1],11,"Read the first and last measured points, not their fitted values.",
  "The first mass is 17 g and the final one is 6 g.",
  "The decrease between those observations is 17 − 6 = 11 g.");
ask("Ice trials · look across the range",ice+"Which statement about the fit is justified?",
  "bvFit",[8,18,3,0],"A falling line represents the broad trend","A repeated value does not force the whole line to be horizontal.",
  "The early values cluster high and later values cluster low.",
  "The association is negative. A line can describe this even though the observed mass occasionally rises.",["Every point must be on the line","A falling line represents the broad trend","A rise at minute 6 proves positive correlation"]);
ask("Ice trials · read in reverse","Use the model ~y=18-1.5x~ for mass remaining in grams after x minutes. At what time does the fitted mass reach 12 g?",
  "bvRead",[8,18,3,1,12,0],4,"Begin at 12 on the mass axis.",
  "12 = 18 − 1.5x gives 1.5x = 6.",
  "The model reaches 12 g at x = 4 minutes.");
ask("Ice trials · assess the estimate","Mass was measured between 1 and 8 minutes. The fitted line predicts 3 g at minute 10. Which warning applies?",
  "bvRead",[8,18,3,0,10,0],"The estimate extends beyond the measured times","Compare the time with the largest recorded input.",
  "Ten is outside the observed interval, even though the mass is positive.",
  "This is extrapolation. The melting rate may change as the amount remaining decreases.",["Three grams must be the actual mass","The estimate extends beyond the measured times","A positive estimate is always reliable"]);
ask("Ice trials · physical limit","If the straight model ~y=18-1.5x~ were extended, after how many minutes would the predicted mass be zero?",
  "bvRead",[8,18,3,1,0,0],12,"Set y = 0. The answer lies beyond the grid.",
  "Solving 0 = 18 − 1.5x gives x = 18 ÷ 1.5.",
  "The model reaches zero at 12 minutes. This does not prove that the last ice melts at that time.");
ask("Optional · compare two fits","Two groups suggest ~y=18-1.5x~ and ~y=16-x~ for mass in grams after x minutes. Give the time and mass at which their estimates agree, in that order.",
  "bvRead",[8,18,3,0,4,0],[4,12],"Equate the estimates at the same time.",
  "18 − 1.5x = 16 − x gives 2 = 0.5x and hence x = 4.",
  "Both estimates give 12 g at 4 minutes. Agreement at one point does not guarantee accuracy elsewhere.","ordered");

section("Timed investigation · maze trials",topic,12,[13,14,15],"Plot the eight attempts. Fit a line by eye, then compare a claim with the individual times.",
  ["Count the gaps","A falling line predicts 12 s and 10 s on two consecutive attempts. Actual times of 11 s and 11 s give one cross below and one above. Check this kind of balance across the full cloud."]);
ask("Maze · correct the axes",maze+"A learner plots attempt 3 as (15, 3). If attempt number goes on the horizontal axis, how should this point be corrected?",
  "bvPlot",[9,3,0,0,1],"Move it to (3, 15)","The attempt is the first coordinate.",
  "Attempt 3 took 15 seconds.",
  "Place a cross at (3, 15). The reversed entry would put the attempt outside the data range.",["Move it to (3, 15)","Move it to (3, 14)","Keep it at (15, 3)"]);
ask("Maze · fit by eye",maze+"A line slopes down through the cloud but passes through no crosses. Is this alone a reason to reject it?",
  "bvFit",[9,17,4,1],"No, check its direction and balance","A good line can lie between observations.",
  "The pattern is negative. A useful fit should run through the middle and extend across the data.",
  "An exact hit is unnecessary. Compare the positions of points on either side along the length of the line.",["Yes, it must hit both endpoints","No, check its direction and balance","Yes, it must hit at least half the crosses"]);
ask("Maze · test a claim",maze+"Count the occasions when an attempt took strictly longer than the attempt immediately before it.",
  "bvTrace",[9,8,0],1,"Compare each time from the second onwards with its predecessor.",
  "The only increase is 14 s to 15 s. The two 10 s times are equal.",
  "There is one increase despite the overall downward trend.");

section("Timed investigation · paper spinners",topic,12,[16,17,18],"Use repeated measurements to judge the spread around a rising line. State the limits of any claim.",
  ["Repeat a test","Two spinners have the same blade length and fly for 5 and 6 seconds. Both observations must be plotted. Their average of 5.5 s is a useful summary, but replacing the two points with it would conceal the spread."]);
ask("Spinners · complete the diagram",spin+"The last observation is missing from the graph. Which cross should be added?",
  "bvPlot",[10,8,0,0,1],"(8, 13)","Check that another observation at x = 8 does not get overwritten.",
  "The last spinner has an 8 cm blade and stays up for 13 seconds.",
  "Add (8, 13). Keep the other point (8, 14) one unit above it.",["(8, 13)","(13, 8)","(8, 13.5)"]);
ask("Spinners · avoid a false conclusion",spin+"A rising line fits the pattern. What could these trials support?",
  "bvFit",[10,2,17,0],"Longer blades tend to go with longer flights","The measurements did not isolate every feature of the spinners.",
  "The upward trend suggests positive correlation. Blade length alone does not explain every time.",
  "Report the tendency and consider other variables such as mass, release height and folds.",["The longest blade always wins","Longer blades tend to go with longer flights","Changing the blade is the only possible cause"]);
ask("Spinners · compare the repeats",spin+"Calculate the increase in the mean flight time from 2 cm blades to 8 cm blades, in seconds.",
  "bvTrace",[10,8,0],8,"Calculate each mean from the repeated observations before subtracting.",
  "At 2 cm the mean is (6 + 5) ÷ 2 = 5.5 s. At 8 cm the mean is (14 + 13) ÷ 2 = 13.5 s.",
  "The mean increases by 13.5 − 5.5 = 8 seconds.");

section("Independent check",topic,5,[19,20,21],"Give a prediction, explain its reliability and interpret a negative trend.");
ask("Exit · estimate a flight","A fitted spinner line passes through (0, 2) and (10, 17). Use it to estimate the time in seconds for a blade 5 cm long.",
  "bvRead",[10,2,17,0,5,0],9.5,"The required blade length is midway between the two inputs.",
  "The corresponding time on a straight line is midway between 2 and 17.",
  "The estimate is (2 + 17) ÷ 2 = 9.5 seconds.");
ask("Exit · reliability","Data are available for blade lengths from 1 to 8 cm. Which estimate uses interpolation?",
  "bvRead",[10,2,17,0,4.5,0],"Flight time for 4.5 cm","An interpolation lies inside the measured input range.",
  "4.5 lies between 1 and 8. The other proposed lengths fall outside the interval.",
  "The 4.5 cm prediction uses interpolation. It is still only an estimate.",["Flight time for 0.5 cm","Flight time for 4.5 cm","Flight time for 9 cm"]);
ask("Exit · faster or slower?",maze+"How many attempts took at most 10 seconds?",
  "bvTrace",[9,8,0],4,"Include observations exactly at 10 seconds.",
  "The qualifying times are 10, 10, 8 and 6 seconds.",
  "Four attempts meet the condition.");

export const scatterReviewDeck=assemble(course[93],groups,cards,{model:"bvFit",seed:[7,8,8,0]},{
  hook:"One boat travels much less than expected. How can you show its result honestly and still describe the main trend?",
  objective:"Complete scatter diagrams, assess a straight fit by eye and explain the limits of a prediction.",
  success:"I can keep a surprising point, check readings against the data and justify a warning about extrapolation.",
  codes:"C9.5 / E9.5 · interpretation, fitting by eye and estimation",
  homework:"Use the maze times to draw a scatter diagram on paper. Draw your own fit and estimate the time at attempt 6. Compare this with the measurement. Explain why it would be risky to extend your line to attempt 20.",
  examples,notes:[
    ["Draw","Plot small crosses. Label variables and units. Keep repeated x-values with their own y-values, and mark a surprising point before investigating it."],
    ["Fit","Draw a single straight line by eye across the data. Look at the direction, the middle of the cloud and the balance at both ends. The line need not touch a point."],
    ["Read","Follow an input coordinate to the line and read the other axis. For self-checks use the line specified. Different sensible hand-drawn lines may give slightly different estimates."],
    ["Check","Interpolation stays inside the data range. Extrapolation assumes the trend continues. Check whether a prediction is physically possible and avoid treating association as proof of cause."],
    ["Optional enrichment","Question 12 in the full route compares two estimated lines. It is outside the timed review."]
  ]
});
