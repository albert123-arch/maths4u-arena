import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-chart-choices";

const categories="lower-0862-s9-categorical-displays",compare="lower-0862-s9-compare-and-question";
const cloud="s9PointCloud",trip="s9TripGraph",picture="s9PictureScale",line="s9SpringLine",group="s9ResultProfiles",bars="s9ClassWidths";
const direction=["Positive","Negative","No clear linear trend"];
const journey="A rider travels along one straight road. At 0, 20, 40, 70 and 100 minutes the distances from the depot are 0, 6, 6, 12 and 0 km. Join consecutive readings with straight segments. ";
section("Describe a scatter diagram",reader,11,[1,2,3,4,6,7],
  "Plot each pair as one point. Direction tells you whether larger x usually goes with larger or smaller y. Strength tells you how tightly the points cluster around a line. A steep line need not describe a strong relationship. An association alone cannot show cause.",
  ["Two patterns","If three pairs are (2, 9), (4, 7) and (6, 5), they lie on a falling line. Adding (8, 8) weakens the pattern. It does not erase the earlier observations."]);
ask("Keep each pair together","Four observations have x-values 1, 2, 3, 4 and corresponding y-values 1, 7, 5, 2. Enter the coordinates of the third observation, x first.",cloud,[2,3,4,0],[3,5],
  "Read the third entry from each list without sorting.","The third x-value is 3. Its own y-value is 5.","The correct point is (3, 5).","ordered");
ask("Every point in line","For x from 1 to 8, y takes the values 2, 3, 4, 5, 6, 7, 8, 9. What is the direction of the relationship?",cloud,[1,1,8,0],"Positive",
  "Compare the changes from one observation to the next.","Every increase of 1 in x is accompanied by an increase of 1 in y.","The line rises throughout. This is a perfect positive relationship.",direction);
ask("Scatter around a trend","For x from 1 to 8, y is 1, 7, 5, 2, 9, 4, 10, 6. Which description best fits all the pairs?",cloud,[2,5,8,0],"An upward tendency with scatter",
  "Compare the first four values as a group with the last four.","The first half has mean 3.75 and the second half has mean 7.25. There are also several falls.","The general tendency is upwards without a perfect fit.",["A perfect rising line","An upward tendency with scatter","A perfect falling line"]);
ask("Almost a straight line","For x from 1 to 8, y is 10, 8, 9, 6, 5, 4, 3, 1. Describe the direction.",cloud,[3,5,8,0],"Negative",
  "A single rise does not settle the trend.","The values mostly decrease and the points lie close to a falling line.","The association is strongly negative.",direction);
ask("Compare the strength","For x from 1 to 8, set A gives 10, 8, 9, 6, 5, 4, 3, 1 and set B gives 10, 5, 7, 3, 8, 1, 6, 2. Which shows a stronger negative linear pattern?",cloud,[4,5,8,0],"Set A",
  "Compare patterns 3 and 4. Think about a straight line through the middle.","A has small departures from a steady fall. B repeatedly moves well above and below that trend.","Set A has less scatter around the falling line.",["Set A","Set B","Both are perfect"]);
ask("Look beyond the endpoints","For x from 1 to 8, y is 4, 9, 1, 6, 5, 2, 8, 5. Which direction can you identify reliably?",cloud,[5,2,8,0],"No clear linear trend",
  "Look for a tendency through all eight points.","High and low readings occur at both small and large x-values.","The last value exceeding the first is not enough to show a clear linear trend.",direction);
ask("A tempting headline","Across a group of pupils, larger shoe sizes tend to go with longer jumps. Which statement is supported by this observation alone?",cloud,[2,6,8,0],"The sample shows a positive association",
  "Separate the observation from a possible explanation.","Age and height might influence both measurements.","The pattern supports an association. It cannot show that buying larger shoes improves a jump.",["Buying larger shoes improves jumping","The sample shows a positive association","The tallest pupil must jump furthest"]);

section("Read a journey in stages",reader,12,[8,10,12,14,15],
  "Read the axes before interpreting a graph. A distance from a starting point can fall even when the total distance travelled is increasing. On a straight journey segment, speed is the size of the change in distance divided by elapsed time.",
  ["Back along the same road","A walker travels from 8 km away to 3 km away in half an hour. The change in position is −5 km, but 5 km has been walked. The speed is 10 km/h."]);
ask("The first stage",journey+"How far from the depot is the rider after 20 minutes, in km?",trip,[20,0],6,
  "Read the value paired with the time.","The first segment goes from (0, 0) to (20, 6).","The second coordinate is 6 km.");
ask("At rest",journey+"How many minutes does the stop last?",trip,[30,0],20,
  "Use the horizontal segment.","The rider remains 6 km away from minute 20 to minute 40.","The stop lasts ~40-20=20~ minutes.");
ask("Between readings",journey+"How far from the depot is the rider at 55 minutes, in km?",trip,[55,0],9,
  "55 is halfway between 40 and 70.","The distance rises from 6 to 12 km at a steady rate.","Halfway through, the reading is 9 km.");
ask("Does a line make sense?","An editor joins the dots on a scatter diagram of shoe size and jump length in the order pupils entered the room. What is the best improvement?",cloud,[2,4,8,0],"Leave the individual points unjoined",
  "Compare a sequence of times with observations about different pupils.","An arbitrary order does not describe a continuous journey between people.","Leave the observations unjoined. A trend line may help if a pattern is visible.",["Sort the y-values separately","Leave the individual points unjoined","Hide the points away from the line"]);
ask("Outward speed",journey+"Find the speed on the first segment in km per hour.",trip,[10,0],18,
  "Convert 20 minutes to a fraction of an hour.","The rider covers 6 km in one third of an hour.","The speed is ~6\\div(1/3)=18~ km/h.");
ask("Speed on the return",journey+"Find the speed on the final segment in km per hour.",trip,[85,0],24,
  "The rider moves 12 km in 30 minutes.","Distance travelled is positive even when the graph slopes down.","Divide 12 by 0.5 hours to get 24 km/h.");
ask("Two kinds of distance",journey+"Enter the distance from the depot and the total distance travelled at 85 minutes, both in km and in that order.",trip,[85,1],[6,18],
  "85 minutes is halfway through the return.","The rider is 6 km from the depot after returning 6 km from the turning point.","The total travelled is ~12+6=18~ km.","ordered");
ask("Include the pause",journey+"Find the mean speed for the whole journey including the stop, in km per hour.",trip,[100,1],14.4,
  "Use the full travel distance, not the final position.","The rider covers 24 km in ~100/60=5/3~ hours.","The mean speed is ~24\\times3/5=14.4~ km/h.");

section("Audit a picture",categories,5,[16,17],
  "An enlarged circular symbol changes in two dimensions. If readers compare areas, scale the area to the count. A pair of bars on a shared scale may make the comparison easier to check.",
  ["A larger disc","Nine times the count needs nine times the area. The radius and diameter should each be multiplied by 3, since ~3^2=9~."]);
ask("A bicycle poster","Two routes record 12 and 24 riders. A poster doubles the diameter of a filled wheel symbol for the second route. How many times as large is the second area?",picture,[12,24,0],4,
  "Area depends on the square of the radius.","Doubling diameter also doubles radius.","The ratio is ~2^2=4~. This exaggerates the count ratio of 2.");
ask("Repair the poster","A smaller route has 10 riders and is shown by a disc of diameter 3 cm. How many centimetres across should the disc for 40 riders be if areas represent counts?",picture,[10,40,1],6,
  "Find the ratio of counts, then its square root.","The required area ratio is 4, so the diameter ratio is 2.","The correct diameter is ~3\\times2=6~ cm.");

const fit="A spring experiment measured loads from 1 to 8 N. A suggested trend line predicts length ~L=2x+2~ cm for a load of x newtons. ";
section("Fit and challenge a prediction",reader,12,[18,20,21,23,25],
  "Draw a line through the middle of a scatter of points, considering distances on both sides. Different sensible lines give slightly different predictions. For a single numerical check, use the specified line. A prediction within the observed range is interpolation. Beyond it, extrapolation depends on the pattern continuing.",
  ["A guide line","A guide line passes through (2, 8) and (6, 14). A change of 4 in x gives a rise of 6. At x = 4 the line predicts 11. The actual point may lie above or below 11."]);
ask("Read a spring measurement","Loads of 1 to 8 N give lengths 5, 5, 8, 11, 11, 14, 15 and 19 cm respectively. What length was measured at 7 N, in cm?",line,[2,2,7,0],15,
  "Keep the observed point separate from the line.","The seventh observation is (7, 15).","The measured length is 15 cm.");
ask("Rise for a given run","A line through the spring data passes through (2, 6) and (6, 14). What is its gradient in cm per newton?",line,[2,2,6,0],2,
  "Work out the change in each coordinate.","The rise is 8 cm over a change of 4 N.","The gradient is ~8/4=2~ cm per newton.");
ask("Use the line",fit+"What length does the line predict at 4.5 N, in cm?",line,[2,2,4.5,0],11,
  "Substitute the load for x.","Twice 4.5 is 9.","Add the intercept 2 to get 11 cm.");
ask("Point or prediction?",fit+"The actual reading at 4 N was 11 cm. By how many centimetres was it above the prediction?",line,[2,2,4,0],1,
  "Find the predicted value first.","At 4 N the line gives ~2\\times4+2=10~ cm.","The reading is ~11-10=1~ cm higher.");
ask("Estimate the load",fit+"Which load in newtons would give a predicted length of 15 cm?",line,[2,2,6.5,0],6.5,
  "This time the length is given.","Solve ~2x+2=15~, so ~2x=13~.","Dividing by 2 gives 6.5 N.");
ask("Which prediction needs most care?",fit+"Which load gives an extrapolation?",line,[2,2,10,0],"10 N",
  "Look at the range of loads used.","Both 2.5 N and 6 N lie between the measured endpoints.","10 N is outside the range. A spring may stop stretching at the same rate.",["2.5 N","6 N","10 N"]);
ask("The headline says double","Two groups of trees have mean lifetimes of 20 and 30 years. A news graphic claims the mean doubled. Find the actual percentage increase, using 20 years as the starting mean.",picture,[20,30,0],50,
  "Compare the increase with the original mean.","The difference is 10 years, which is half of 20.","The increase is 50%. Doubling would require 100%.");
ask("Improve the comparison","Two towns each report the mean lifetime of ten trees. The means differ. Which addition would help a reader judge how typical each mean is?",group,[1,2,4,0],"Show both distributions on a common scale",
  "Look for information about spread and unusual observations.","Two sets of lifetimes may have very different spreads even when the means are close.","A common scale makes the typical values and variation visible together.",["Show both distributions on a common scale","Use a different unit for each town","Only show the larger mean"]);

const scores="For scores 0 through 8 the frequencies in A are 0, 0, 1, 4, 6, 4, 1, 0, 0 and in B are 1, 2, 2, 2, 2, 2, 2, 2, 1. ";
section("Compare distributions fairly",compare,8,[26,28,29,30],
  "Read each frequency at its score. For the range use the smallest and largest scores that actually occur. Describe both a typical value and the variation. A higher peak means more results at one score, not necessarily better performance.",
  ["Same centre, different spread","The scores 1, 4, 7 and the scores 3, 4, 5 both have mean 4. The first range is 6 and the second is 2. The second set is more tightly grouped."]);
ask("The most common score",scores+"Find the modal score in A.",group,[1,2,4,0],4,
  "A frequency is a count, not the score.","The highest frequency is 6.","That count occurs at score 4.");
ask("A band around the centre",scores+"How many members of A score from 3 to 5 inclusive?",group,[1,2,3,0],14,
  "Include both endpoints.","The counts at 3, 4 and 5 are 4, 6 and 4.","Their sum is 14.");
ask("Read the range",scores+"Enter the ranges of A and B, in that order.",group,[1,2,2,0],[4,8],
  "Ignore scores with zero frequency.","A runs from 2 to 6. B runs from 0 to 8.","Subtracting the extremes gives 4 for A and 8 for B.","ordered");
ask("Same mean?",scores+"Which statement is justified?",group,[1,2,4,0],"Equal means, greater spread in B",
  "Pair scores equally far from 4.","Both frequency lists are symmetric about 4, so both means are 4.","B extends farther in each direction. Its range is greater.",["Greater mean in A","Equal means, greater spread in B","Equal means and equal ranges"]);
ask("Slide the whole group","The mean in A is 4 and its range is 4. Group C is made by adding 2 to every score in A. Enter the mean and then the range for C.",group,[1,3,6,0],[6,4],
  "Compare a change of location with a change of spread.","Adding 2 to every score increases the mean to 6.","Both extremes rise by 2, so their difference stays 4.","ordered");

const waits="A queue study records 8 waits from 0 to under 2 minutes, 12 from 2 to under 4 and 16 from 4 to under 8. ";
section("What does the area show?",compare,6,[31,32,33],
  "For intervals of unequal width compare the average count per unit of width. If the bar area must represent frequency, its height is frequency divided by class width. Grouped data do not specify the exact locations inside each class.",
  ["An interval three units wide","A class from 5 to under 8 has 15 observations. A bar of width 3 needs height 5 so that its area is 15."]);
ask("Width before height",waits+"How many minutes wide is the last class?",bars,[16,0,3],4,
  "Use its boundaries.","The class starts at 4 and finishes just before 8.","The width is ~8-4=4~ minutes.");
ask("Concentration",waits+"Which interval has the greatest average count per minute of width?",bars,[16,1,2],"2 to under 4",
  "Divide each count by its interval width.","From left to right the average counts per minute are 4, 6 and 4.","The middle interval is the most concentrated.",["0 to under 2","2 to under 4","4 to under 8"]);
ask("Make the heights equal","A class from 2 to under 4 minutes contains 12 waits. How many waits must the class from 4 to under 8 contain for the count per minute to be the same?",bars,[16,1,3],24,
  "The first class spans 2 minutes and the second spans 4.","The target height is ~12/2=6~ observations per minute of width.","The last class needs ~4\\times6=24~ observations.");

section("Exit check",reader,6,[34,35,36],"Identify an association, distinguish speed from direction and critique a prediction.");
ask("Exit · A pattern","At x-values 1 through 8, readings are 10, 5, 7, 3, 8, 1, 6 and 2. Which direction describes the overall association?",cloud,[4,3,8,0],"Negative",
  "Look at the cloud rather than the first two points only.","Lower readings occur more often towards the right.","There is a negative association with scatter.",direction);
ask("Exit · Return journey",journey+"How many kilometres from the depot is the rider after 90 minutes?",trip,[90,0],4,
  "Find how much of the return time is left.","At minute 90 there are 10 of the 30 return minutes left.","One third of 12 km is 4 km.");
ask("Exit · Predict and qualify",fit+"At 9 N, give the predicted length in cm. Then explain aloud why it could be unreliable.",line,[2,2,9,0],20,
  "Substitute 9 and check the observed interval.","The model predicts ~2\\times9+2=20~ cm.","This is an extrapolation. The measurements do not show whether the pattern continues beyond 8 N.");

export const interpretResults9Deck=assemble(lowerLessons[188],groups,cards,{model:cloud,seed:[2,2,3,0]},{
  hook:"A poster makes one route look four times as busy as another. What could you check before accepting the picture?",
  objective:"Describe scatter and journeys, use a trend line, compare distributions and improve misleading representations.",
  success:"I can justify an inference with data, state where a prediction becomes uncertain and repair a misleading chart.",
  codes:"9Ss.03 · 9Ss.05 · 9Ss.04",
  homework:"Create two sets of eight scores with the same mean and different ranges. Display them on one set of axes. Give an accurate headline and a tempting but misleading alternative, then explain how the graph helps you choose.",
  examples,notes:[
    ["Scatter","Direction and strength are different. A pattern can suggest a question about cause but does not establish cause."],
    ["Journey","Distance from a depot may fall. Total distance travelled cannot fall."],
    ["Trend line","Fit the general pattern. Predictions outside the observed range require extra care."],
    ["Distributions","Compare a typical value and a measure of spread on a common scale."],
    ["Class widths","For areas to show counts, use height = frequency ÷ width."]
  ]
});
