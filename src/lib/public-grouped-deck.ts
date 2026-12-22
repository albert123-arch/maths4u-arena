import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {GroupedModel} from "./public-grouped-tools";

const {groups,cards,examples,section,ask}=lessonCards<GroupedModel>();
const grouped="statistics-grouped-data",main="statistics-averages-and-range";
const ends="grpEnds",products="grpMean",slide="grpSlide",range="grpRange",discrete="grpDiscrete";
const times="The times t in minutes fall in ~0\\le t<10~, ~10\\le t<20~, ~20\\le t<30~ and ~30\\le t<40~ with frequencies 3, 7, 8 and 2 respectively. ";

section("Read a boundary once",grouped,9,[1,2,4],
  "Continuous measurements can take values between whole numbers. Check which endpoint belongs to each class. A reading on a boundary must enter exactly one row.",
  ["A measurement on the line","A reading of 5.0 belongs to ~5\\le x<10~, because equality is allowed at the lower end. It is excluded from ~0\\le x<5~. Its frequency contribution is one."]);
ask("An exact ten","The classes are ~0\\le t<10~, ~10\\le t<20~, ~20\\le t<30~ and ~30\\le t<40~. Into which class does a time of precisely 10 minutes go?",ends,[10,0],"Second class",
  "Look for the sign that allows equality at 10.","The first row ends with a strict inequality. The second starts with an inclusive one.","Exactly 10 is in the second class.",["First class","Second class","Both classes","Neither"]);
ask("Reverse the convention","The first three intervals are ~0<x\\le10~, ~10<x\\le20~ and ~20<x\\le30~. Which readings belong in the second row? Select all that apply.",ends,[20,1],"10.01|19.9|20",
  "The lower end is open and the upper end is closed.","The value must exceed 10 and may equal 20.","10.01, 19.9 and 20 qualify. Neither 10 nor 20.1 qualifies.",["10","10.01","19.9","20","20.1"]);
ask("A gap between classes","A recorder uses ~0\\le x<10~ and ~10<x\\le20~ for data from 0 to 20 inclusive. Which single value cannot be recorded?",ends,[10,0],10,
  "Try the point where the two intervals meet.","The first excludes its upper boundary. The second excludes its lower boundary.","Both exclude 10. One of them must include that endpoint.");
ask("A class representative","A length is recorded in ~20\\le x<30~ centimetres. Which single length in centimetres lies halfway between the class boundaries?",ends,[25,0],25,
  "Use both ends of the interval, regardless of which is included.","The width is 10 cm, so move 5 cm above the lower boundary.","The midpoint is (20 + 30) ÷ 2 = 25 cm.");

section("Extended · estimate the mean",grouped,12,[5,6,8,9],
  "Use each class midpoint as a representative value. Multiply it by the class frequency, add the products and divide by the exact total frequency. The original measurements are hidden, so the mean is an estimate.",
  ["A grouped total","Two measurements lie from 0 up to 10 and three from 10 up to 20. Use midpoints 5 and 15. The estimated total is ~2\\times5+3\\times15=55~. Divide by 5 to estimate the mean as 11."]);
ask("Modal class",times+"Which interval is the modal class?",products,[3,7,8,2,0],"20 ≤ t < 30",
  "A modal class is a group of values.","The greatest frequency is 8. It belongs to the third interval.","The modal class is 20 ≤ t < 30. The table does not identify the most common exact time.",["10 ≤ t < 20","20 ≤ t < 30","30 ≤ t < 40","Exactly 25"]);
ask("A contribution to the total",times+"What is the estimated contribution in minutes from the third class?",products,[3,7,8,2,0],200,
  "Multiply the representative time by the number in that row.","The third interval has midpoint 25 minutes and frequency 8.","Its estimated contribution is 25 × 8 = 200 minutes.");
ask("Estimate all the minutes",times+"Find the estimated total time in minutes.",products,[3,7,8,2,1],390,
  "There are four midpoint products.","The midpoints are 5, 15, 25 and 35. The products are 15, 105, 200 and 70.","The estimated total is 390 minutes.");
ask("From a total to a mean",times+"Find the estimated mean time in minutes.",products,[3,7,8,2,0],19.5,
  "Do not use the number of classes as the denominator.","The estimated total is 15 + 105 + 200 + 70 = 390. The count is 3 + 7 + 8 + 2 = 20.","The mean estimate is 390 ÷ 20 = 19.5 minutes.");
ask("An exact count",times+"How many observations are known to be at least 10 but strictly below 30 minutes?",products,[3,7,8,2,0],15,
  "The question uses two entire classes.","Both the second and third intervals are included.","7 + 8 = 15 times. This count is exact because no class is split.");

section("Extended · what did grouping hide?",main,10,[10,11,12],
  "Locate a middle observation using cumulative counts. Compare the possible positions of values inside each class with the fixed midpoint estimate.",
  ["A median class","For three consecutive classes with counts 3, 6 and 2 the middle of 11 values is the sixth observation. Positions 4 to 9 lie in the second class. Its exact value is unknown."]);
ask("Find the median class","For ~0\\le t<10~, ~10\\le t<20~ and ~20\\le t<30~ the frequencies are 2, 3 and 1. Which class must contain the median?",slide,[4,12,29],"10 ≤ t < 20",
  "Find both middle positions before choosing an interval.","There are six observations. Positions 3 and 4 are both in the second interval.","Their average must also lie in the second interval. The exact median is unknown.",["0 ≤ t < 10","10 ≤ t < 20","20 ≤ t < 30","Exactly 15"]);
ask("An experiment with hidden times","Times 4, 4, 12, 12, 12, 28 are grouped in consecutive classes of width 10 starting at 0. Give the exact mean and the midpoint estimate, in this order. Use fractions if needed.",slide,[4,12,28],"12,40/3",
  "Calculate once using the readings, then again using midpoints.","The actual total is 72, so the mean is 12. The grouped total estimate is 2 × 5 + 3 × 15 + 25 = 80.","The estimate is 80 ÷ 6 = 40/3. Enter 12 followed by 40/3.","ordered");
ask("Still in the same classes","Change each 12 in 4, 4, 12, 12, 12, 28 to 19. The class boundaries are 0, 10, 20 and 30. By how much does the actual mean increase?",slide,[4,12,28],3.5,
  "Three values change by the same amount.","The total increases by 3 × 7 = 21. The count remains 6.","The mean rises by 21 ÷ 6 = 3.5. The grouped estimate does not change.");

section("Extended · limits on the range",main,10,[13,14],
  "The occupied classes tell you where the smallest and largest values lie. Their exact positions are usually hidden. The difference between the class midpoints gives only a rough indication of the range.",
  ["Two different samples","The extreme observations could be 1 and 39 or 8 and 31. Both pairs have one value in the first interval from 0 up to 10 and one in the last from 30 up to 40. Their ranges are 38 and 23, despite the same extreme classes."]);
ask("A strict bound","The smallest measurement lies in ~0\\le x<10~ and the largest in ~30\\le x<40~. Which statement must hold for the range R?",range,[2,36],"20 < R < 40",
  "Move the extremes close together and then far apart.","The greatest value is at least 30 and the least is strictly below 10, so the difference exceeds 20.","The greatest value is below 40 and the least is at least 0. Thus the range is strictly less than 40.",["R = 30","20 < R < 40","30 ≤ R < 40","R can be 40"]);
ask("A recording rule","The smallest reading lies in ~0\\le x<10~ and the largest in ~30\\le x<40~. Only readings in multiples of 0.1 are recorded. Give the smallest and largest possible recorded ranges in order.",range,[1,38],[20.1,39.9],
  "Use the last permitted tenth below each open endpoint.","The closest extremes are 9.9 and 30.0, giving range 20.1.","The furthest are 0.0 and 39.9, giving range 39.9. These endpoints rely on the recording rule.","ordered");

section("Extended · grouped whole numbers",grouped,13,[15,16,17],
  "Compare a continuous interval with a group of consecutive integers. For an inclusive integer group use the halfway point of its first and last possible scores. The grouped mean is still an estimate.",
  ["Even-sized groups","The integer scores from 6 to 9 inclusive have midpoint 7.5. If four scores lie in that group, the estimated contribution to the total is 30. The midpoint need not be an attainable score."]);
ask("Two midpoint rules","Find the midpoint of the whole numbers 0 to 4 inclusive, then the midpoint of the continuous interval ~0\\le x<5~. Give both in order.",discrete,[2,4,3,1,0],[2,2.5],
  "Use the stated ends of each group.","The first and last allowed integers are 0 and 4, giving midpoint 2.","The continuous boundaries are 0 and 5, giving midpoint 2.5.","ordered");
ask("A quiz in bands","Integer scores 0–4, 5–9, 10–14 and 15–19 have frequencies 2, 4, 3 and 1. Estimate the mean score using class midpoints.",discrete,[2,4,3,1,0],8.5,
  "Each class includes both integer endpoints.","The midpoints are 2, 7, 12 and 17. The estimated total is 4 + 28 + 36 + 17 = 85.","There are 10 pupils. The estimated mean is 85 ÷ 10 = 8.5.");
ask("Secure conclusions","Integer score bands 0–4, 5–9, 10–14 and 15–19 have frequencies 2, 4, 3 and 1. Select every conclusion guaranteed by this table.",discrete,[2,4,3,1,1],"The modal class is 5–9|Exactly four pupils scored at least 10",
  "Separate exact counts from claims about individual scores.","The highest frequency is 4 for 5–9. The last two groups contain 3 + 1 = 4 pupils.","The precise mode and exact mean depend on hidden individual values. Neither 7 nor 8.5 is guaranteed.",["The modal class is 5–9","The mode is 7","Exactly four pupils scored at least 10","The exact mean is 8.5"]);

section("Exit · know what is exact",grouped,6,[18,19,20],
  "Identify the boundary rule, calculate one estimate and state which information would be needed for an exact answer.");
ask("Exit · a class boundary","A recorder uses ~0\\le x<10~, ~10\\le x<20~, ~20\\le x<30~ and ~30\\le x<40~. What is the midpoint of the class containing 30?",ends,[30,0],35,
  "Identify the interval first.","30 belongs to the last class because its lower endpoint is included.","The midpoint is (30 + 40) ÷ 2 = 35.");
ask("Exit · an estimated mean","For successive intervals of width 10 from 0 up to 40 the frequencies are 1, 3, 4, 2. Find the midpoint estimate of the mean.",products,[1,3,4,2,0],22,
  "Check the total frequency.","The product sum is 5 + 45 + 100 + 70 = 220. The frequency total is 10.","The estimated mean is 220 ÷ 10 = 22.");
ask("Exit · a hidden range","The first and last occupied classes are ~0\\le t<10~ and ~30\\le t<40~. What extra information determines the exact range?",range,[4,32],"The actual minimum and maximum",
  "Recall the two quantities subtracted to find the range.","Different extreme observations can lie in the same two classes.","Knowing both exact extreme values allows you to subtract the minimum from the maximum.",["The total frequency","The two class midpoints","The actual minimum and maximum"]);

export const groupedDeck=assemble(course[62],groups,cards,{model:slide,seed:[5,15,25]},{
  hook:"Can six measurements change while their frequency table stays exactly the same? Try moving the middle group and watch the actual mean.",
  objective:"Classify continuous readings and, for Extended, use midpoints to estimate a grouped mean and identify the modal class.",
  success:"I can explain how class boundaries work, distinguish exact counts from estimates and justify why the original range may be unknown.",
  codes:"C9.1 / E9.1 · E9.3",
  homework:"Choose four adjacent intervals and a non-zero frequency for each. Write two different lists with those frequencies. Compare the exact means and ranges with one midpoint estimate. Repeat with whole-number bands.",
  examples,
  notes:[
    ["Class membership","At a shared boundary one interval must include the boundary and the other must exclude it. Read the inequality symbols carefully."],
    ["Midpoints","Take the mean of the two boundaries. For an inclusive integer band use its two extreme scores."],
    ["Estimated mean","Multiply every midpoint m by its frequency f. Use ~\\sum fm/\\sum f~. The count is exact but the sum of midpoint products is an estimate."],
    ["Modal class","Find the class with the greatest frequency. The most common individual value is usually unknown."],
    ["Range","The first and last occupied intervals restrict the extremes. To calculate the exact range you need the actual lowest and highest readings."]
  ]
});
