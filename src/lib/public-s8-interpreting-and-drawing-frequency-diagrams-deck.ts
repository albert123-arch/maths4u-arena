import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-tables-charts";

const graph="lower-0862-s8-data-graphs",stats="lower-0862-s8-compare-data";
const bars="s8FrequencyBars",group="s8ContinuousBins",dot="s8IntervalDot",pie="s7WafflePie";
const visits=[7,11,5,9,0,0],share=[9,15,12,0,0,0],sample=[1,0,0,0];
section("Choose a display",reader,7,[1,4,7],
  "Frequency is how often a value or group occurs. Look at the labels before interpreting heights. For categories use separate bars. To show fractions of one whole you can use sectors of a circle.",
  ["From a list","Ten choices are A, B, C, B, B, C, A, B, A, B. The frequencies 3, 5 and 2 add to ten. A bar chart compares the counts, while a pie chart shows that B takes half the circle."]);
ask("Four entrances","Entrances A, B, C and D record 7, 11, 5 and 9 arrivals. Which entrance records most arrivals?",bars,visits,"B",
  "Compare the heights, not the positions.","The greatest frequency is 11.","The second bar belongs to B.",["A","B","C","D"]);
ask("Count all arrivals","The four entrance frequencies are A 7, B 11, C 5 and D 9. Each visitor is counted once. Find the number of visitors.",bars,visits,32,
  "Include all four bars.","The first two total 18. The other two total 14.","There are ~18+14=32~ visitors.");
ask("Read a difference","The entrance counts for A to D are 7, 11, 5 and 9. How many more people use B than C?",bars,visits,6,
  "Compare the second bar with the third.","Their frequencies are 11 and 5.","Subtract to find ~11-5=6~ people.");
ask("A share of a whole","A fair has 9 art stalls, 15 food stalls and 12 games stalls. Choose the chart with sectors representing each share of all stalls.",pie,share,"Pie chart",
  "Which diagram represents the total as one full turn?","A full circle represents all 36 stalls.","The pie chart divides that circle into proportional sectors.",["Scatter graph","Time series","Pie chart"]);
ask("Bicycle counts","Bicycle stands A to D hold 9, 4, 6 and 5 bicycles. How many bicycles are at stands A and D together?",bars,[9,4,6,5,0,0],14,
  "Select the first and last bars.","Their heights are 9 and 5.","There are ~9+5=14~ bicycles.");
ask("Complete the counts","Four stands hold 30 bicycles in total. A holds 8, B holds 6 and D holds 9. Find the missing frequency for C.",bars,[8,6,0,9,0,0],7,
  "The empty bar is a placeholder. Raise it to make the correct total.","The known counts total 23.","The third bar must show ~30-23=7~.");
ask("A zero frequency","Stands A, B, C and D hold 6, 0, 9 and 3 bicycles. Which label must still appear despite having no visible bar?",bars,[6,0,9,3,0,0],"B",
  "Look for a measured count of zero.","B was observed and had no bicycles.","Keep B on the axis with height zero.",["A","B","C","D"]);
section("Connect a count to a sector",reader,5,[8,10],
  "Divide each count by the total to find its share. Multiply the share by 360° to find the central angle.",
  ["One tent in five","Four of twenty tents are blue. Their share is ~4/20=1/5~. They need a sector of ~360°/5=72°~."]);
ask("Art stalls","A fair has 9 art, 15 food and 12 games stalls. What fraction of the stalls sell art?",pie,share,"1/4",
  "Add all three stall counts first.","There are 36 stalls.","Art occupies ~9/36=1/4~ of the total.");
ask("Food sector","For 9 art, 15 food and 12 games stalls, find the angle in degrees for food.",pie,[9,15,12,1,0,0],150,
  "Divide 360° by the number of stalls.","One stall corresponds to 10°.","Food therefore takes ~15\\times10°=150°~.");
ask("Games sector","The games sector occupies 120° of a pie representing 36 stalls. How many are games stalls?",pie,[9,15,12,2,0,0],12,
  "Compare 120° with a complete turn.","The fraction is ~120/360=1/3~.","One third of 36 is 12.");
section("Remember the data",stats,5,[11,13],
  "One number can describe a centre. Another can describe variation. Decide whether a question asks for a value, a count of values or a measure of spread.",
  ["A waiting list","For 2, 2, 5, 7 minutes the mean is 4, median is 3.5, mode is 2 and range is 5 minutes. The range describes the spread."]);
ask("Typical speed test","The five scores are 6, 3, 5, 8 and 3. Find the arithmetic mean.","s7Describe",sample,5,
  "Total the scores and divide by their number.","The sum is 25.","The mean is ~25/5=5~.");
ask("Middle score","Find the median and mode of 6, 3, 5, 8 and 3 in that order.","s7Describe",sample,[5,3],
  "Order the values, then check how often each appears.","The ordered list is 3, 3, 5, 6, 8.","The middle score is 5 and the most frequent is 3.","ordered");
ask("Spread of scores","A set of five scores is 6, 3, 5, 8 and 3. Find the range.","s7Describe",sample,5,
  "Which two scores are furthest apart?","The highest is 8 and the lowest is 3.","Their difference is ~8-3=5~.");
section("Separate or touching?",reader,7,[14,15,19],
  "A count of visits takes whole-number values. A time can fall anywhere in an interval. For continuous data in equal-width classes, draw touching bars with frequency as height and class boundaries along the axis.",
  ["What a height means","A bar over ~5\\le t<10~ has height 7. It means seven measurements were at least 5 and less than 10. The height is a count, not a measured time."]);
ask("Before grouping","Which variable can take any value within an interval?",bars,[2,5,7,4,2,0],"Waiting time",
  "Think about whether halfway between two whole values makes sense.","A queue can last 4.5 minutes. A count of customers cannot be 4.5.","Waiting time is continuous.",["Entrance name","Number of visitors","Waiting time"]);

ask("How to start","Times are grouped from 0 to 20 minutes into intervals of width 5. Which numbers should mark the boundaries on the time axis?",bars,[3,8,6,3,2,0],"0 then every 5 to 20",
  "Include both outer edges of the four intervals.","Four widths of five cover twenty minutes.","The five boundary marks start at 0 and finish at 20.",["1 to 4 in ones","0 then every 5 to 20","2.5 then every 5 to 17.5"]);
const books=[4,8,6,2,1,0];
ask("No loans","For 0, 1, 2 and 3 books borrowed, the numbers of learners are 4, 8, 6 and 2. How many borrowed no books?",bars,books,4,
  "Start at the category labelled 0.","Read the height above zero.","It shows 4 learners.");
ask("Count the readers","Frequencies for 0, 1, 2 and 3 books borrowed are 4, 8, 6 and 2. How many students borrowed at least two books?",bars,books,8,
  "At least two includes two itself.","Use the bars at 2 and 3.","Their heights sum to ~6+2=8~.");
ask("Count the books","Frequencies for 0, 1, 2 and 3 books borrowed are 4, 8, 6 and 2. How many books were borrowed altogether?",bars,books,26,
  "Multiply each frequency by its corresponding count of books.","Those borrowing zero books contribute none. The remaining groups contribute 8, 12 and 6 books.","The total number of books is 26.");
ask("Choose the spacing","A chart has one bar for each possible count of books, 0, 1, 2 or 3. Which convention makes these individual counts clear?",bars,books,"Leave gaps",
  "Could a student borrow 1.2 complete books?","Only four separate whole-number outcomes are recorded.","Use a separate bar for each count with a gap between bars.",["Join tops with a curve","Leave gaps","Use overlapping bars"]);
section("Draw the bars",graph,8,[20,24,26,28],
  "Label the variable and its unit on the horizontal axis. Label the vertical axis Frequency and use equal steps from zero. For equal adjacent time intervals use rectangles without gaps. Check their heights add to the sample size.",
  ["Read the scale","Two vertical divisions stand for 6 observations. Each division represents 3. A bar of height 12 needs four divisions. The class width is set by the time axis, independently of this scale."]);
const bus=[6,12,9,3,2,0];
ask("Draw a queue chart","The successive 5-minute classes from 0 to 20 minutes have frequencies 6, 12, 9 and 3. Draw the chart. With three observations per vertical division, how many divisions tall is the 10 to under 15 bar?",bars,bus,3,
  "The interval beginning at 10 is third.","Its frequency is 9.","The required height is ~9/3=3~ divisions.");
ask("A missing bar","A queue survey of 30 people uses successive 5-minute classes from 0 to 20 minutes. The first, third and fourth frequencies are 6, 9 and 3. Find the missing height.",bars,[6,0,9,3,2,0],12,
  "Adjust the second bar to match the sample size.","The visible frequencies sum to 18.","The missing frequency is ~30-18=12~.");
ask("Locate the modal class","In successive 5-minute classes from 0 to 20 minutes the frequencies are 6, 12, 9 and 3. Give the lower and upper boundaries of the modal class, in minutes.",bars,bus,[5,10],
  "Choose the bar with the greatest frequency.","The frequency 12 belongs to the second interval.","The boundaries are 5 and 10 minutes.","ordered");
ask("Late arrivals","A time chart has frequencies 6, 12, 9 and 3 for 5-minute classes starting at 0. Each class includes its lower end only. How many times are at least 10 minutes?",bars,bus,12,
  "Start at the boundary 10 and include all the bars to its right.","The last two frequencies are 9 and 3.","There are 12 such times.");
ask("Before ten","Of 30 queue times, the first two 5-minute intervals starting at 0 contain 6 and 12 times. Each class includes its lower end only. What percentage waited less than 10 minutes?",bars,bus,60,
  "Include the whole first and second classes.","Eighteen out of thirty times are under 10 minutes.","Multiply ~18/30~ by 100 to obtain 60 per cent.");
ask("A claim about a single value","The bar over ~5\\le t<10~ has frequency 12. Can we conclude that exactly twelve people waited for seven minutes?",bars,bus,"No",
  "Think about what was lost by grouping.","Each of the twelve times could lie anywhere in the interval.","The exact number at seven minutes cannot be recovered.",["Yes","No"]);
const list="Times in minutes are 5, 3, 7.5, 9, 12, 10, 19.5, 5.5, 6, 4, 8, 14, 18, 10, 1, 15, 17, 9.5, 11, 13. ";
const one=[1,0,0,0];
ask("Start a tally",list+"Count the values in ~0\\le t<5~.",group,one,3,
  "Exclude the value exactly equal to 5.","The readings below five are 3, 4 and 1.","There are three readings.");
ask("Continue the tally",list+"Count the values in ~5\\le t<10~.",group,one,7,
  "Include the reading 5 and stop just before 10.","In increasing order the readings are 5, 5.5, 6, 7.5, 8, 9 and 9.5.","There are seven readings.");
ask("Finish the table",list+"Give the counts for ~10\\le t<15~ and ~15\\le t<20~, in that order.",group,one,[6,4],
  "Check both occurrences of ten and assign 15 carefully.","The first group has 10, 10, 11, 12, 13 and 14. The second has 15, 17, 18 and 19.5.","The frequencies are 6 and 4.","ordered");
section("Investigate the class width",graph,6,[29,31],
  "Wider groups can conceal a peak. Keep the sample fixed, change the width and redraw. Compare bars within each diagram only when the widths are equal.",
  ["Combine adjacent classes","If the frequencies for 0 to under 5 and 5 to under 10 are 4 and 7, combining them gives frequency 11. Every observation still belongs to one class."]);
ask("One wider class",list+"How many times are in ~0\\le t<10~?",group,[1,1,0,0],10,
  "Combine the first two groups of width five.","Their frequencies are 3 and 7.","The new count is 10.");
ask("Equal halves?",list+"What fraction of these times are at least 10 minutes?",group,[1,1,0,0],"1/2",
  "Compare the second wide class with the total.","There are 10 times in the second wide class.","The fraction is ~10/20=1/2~.");
ask("Narrower intervals",list+"Group with boundaries 0, 4, 8, 12, 16, 20 and include lower boundaries. Which class has greatest frequency?",group,[1,2,0,0],"8 ≤ t < 12",
  "Recount from the raw data because the cuts are new.","The five counts are 2, 5, 6, 4 and 3.","The third interval has the greatest count of 6.",["4 ≤ t < 8","8 ≤ t < 12","12 ≤ t < 16"]);
ask("What is preserved?",list+"Which quantity must remain unchanged when a different set of equal classes covers all the values once?",group,one,"Total frequency",
  "Check what happens if two neighbouring bars are combined.","A peak and its position can change when boundaries change.","Every time still contributes exactly one to the total.",["Number of bars","Total frequency","Height of the tallest bar"]);

section("Place each boundary value",graph,8,[33,36,39],
  "An inequality tells you whether a boundary belongs to its class. In ~5\\le t<10~, 5 is included and 10 is excluded. Use one clear rule to avoid a gap or a double count.",
  ["Two correct conventions","A time of 10 belongs to ~10\\le t<15~ when lower boundaries are included. It belongs to ~5<t\\le10~ when upper boundaries are included. Read the symbols every time."]);
const convention="Four classes have boundaries 0, 5, 10, 15 and 20 minutes. Number them 1 to 4 in increasing order. ";
function locate(title:string,t:number,upper:number,n:number,explain:string){
  ask(title,convention+"Include only the "+(upper?"upper":"lower")+" endpoint of each class. Which class number contains "+t+" minutes?",dot,[t,upper,0],n,
    "Look for a filled point if the reading is exactly on an endpoint.",
    explain,"The correct class is number "+n+".");
}
locate("At the first boundary",5,0,2,"Five starts the second class and is excluded from the first.");
locate("Just short of ten",9.9,0,2,"This time is at least five and still below ten.");
locate("Exactly ten",10,0,3,"Ten belongs to the class beginning at ten.");
locate("Reverse the rule",10,1,2,"Now ten is included at the right-hand end of the second class.");
locate("The far endpoint",20,1,4,"Twenty is the included upper end of the last class.");
ask("Beyond the chart","The classes are ~0\\le t<5~, ~5\\le t<10~, ~10\\le t<15~ and ~15\\le t<20~. Which reading is outside these four?",dot,[20,0,0],"20",
  "Check the final inequality.","The final class stops strictly before 20.","The reading 20 needs a further class.",["0","5","15","20"]);
ask("Spot an overlap","A table uses ~5\\le t\\le10~ and ~10\\le t<15~ as neighbouring groups. Which time in minutes is counted twice?",dot,[10,0,0],10,
  "Look for a number that satisfies both conditions.","The first class includes its upper end and the next includes its lower end.","The shared included value is 10.");
ask("Missing readings","A table uses ~0<t<5~ and ~5<t<10~. For the list 2, 5, 5, 5.1, 8, how many readings are missed?",dot,[5,1,0],2,
  "Look at the two open ends at 5.","Neither interval includes the value 5.","Both copies of 5 are missed, so the count is 2.");
section("Compare groups fairly",graph,8,[41,43,47,48],
  "Count all observations before comparing groups. If sample sizes differ, compare the proportions meeting the same condition. Use the same boundaries in each display.",
  ["Different sized groups","In a sample of 12, three waited under five minutes. In a sample of 20, four did. Compare ~3/12=25\\%~ with ~4/20=20\\%~. The smaller count is the larger proportion."]);
const second="The second sample is 8, 10, 15, 10.5, 7, 14.5, 3, 12, 14, 4, 9.5, 5, 8.5, 17, 2.5, 16 minutes. ";
const two=[2,0,0,0];
ask("Another sample",second+"How many readings are at least 5 but below 10?",group,two,5,
  "Include 5 itself.","The readings are 5, 7, 8, 8.5 and 9.5.","The frequency is 5.");
ask("Two equal bars",second+"Group from 0 in widths of five including lower boundaries. Which classes tie as modal classes?",group,two,"5 ≤ t < 10|10 ≤ t < 15",
  "The maximum frequency may occur more than once.","The counts are 3, 5, 5 and 3.","Both middle classes have the largest count.",["0 ≤ t < 5","5 ≤ t < 10","10 ≤ t < 15","15 ≤ t < 20"]);
ask("Change the included end",second+"Find the frequency of ~5<t\\le10~.",group,[2,0,1,0],5,
  "Swap the boundary convention in the model.","The 5 leaves the group and the 10 joins it.","The frequency stays 5 even though the members change.");
ask("Compare counts","Group A has 3 of 20 times under 5 minutes. Group B has 3 of 16. Which has the larger percentage below 5?",bars,[3,17,3,13,0,0],"Group B",
  "Treat the four bars as below and at or above the cut for each group in turn.","The same numerator is divided by a smaller total in B.","~3/16>3/20~, so group B has the larger percentage.",["Group A","Group B","Equal"]);
ask("Two samples combined","Of 20 people in the morning, 10 waited under ten minutes. Of 16 in the afternoon, 8 waited under ten minutes. What percentage of all 36 waited under ten minutes?",bars,[10,10,8,8,0,0],50,
  "Combine the target counts and the two totals.","There were 18 short waits out of 36.","Half of all waits were short, or 50 per cent.");
ask("Draw a third chart","A new sample has counts 3, 8, 7 and 6 in consecutive equal classes beginning at 0 and ending at 20 minutes. Use lower-inclusive intervals. Draw the chart. What is its sample size?",group,[3,0,0,0],24,
  "Mark boundaries every five minutes and count each observation once.","The heights add to ~3+8+7+6~.","The sample size is 24.");
ask("Does a taller bar prove a larger share?","A third group has 8 of 24 times in ~5\\le t<10~. The first group has 7 of 20. Which has the larger proportion in that interval?",group,[3,0,0,0],"First group",
  "Compare fractions using a common denominator.","The third group gives ~8/24=20/60~. The first gives ~7/20=21/60~.","The first group has the larger share.",["First group","Third group","Equal"]);
ask("A limit of grouped data","Equal classes starting at 0 have width 5 minutes and frequencies 3, 8, 7 and 6. Include lower boundaries. Without the raw data, what is the greatest possible number of readings strictly below 12 minutes?",group,[3,0,0,0],18,
  "Which whole groups are below 12 and which straddles 12?","Eleven readings are below 10. All seven in the next class could be between 10 and 12.","The largest possible total is ~11+7=18~.");
section("Exit check",graph,6,[49,50,51],"Mark open and closed boundaries, reconstruct a bar and justify one comparison.");
ask("Exit · Boundary","Which class contains 15 minutes when every class includes its lower end only?",dot,[15,0,0],"15 ≤ t < 20",
  "Look for a class that starts at 15.","The class ending at 15 excludes that value.","Use the class from 15 up to but not including 20.",["5 ≤ t < 10","10 ≤ t < 15","15 ≤ t < 20"]);
ask("Exit · Missing frequency","A frequency diagram for 37 measurements has four equal classes. Their heights are 6, 9, an unknown frequency and 12. Find the unknown frequency.",bars,[6,9,0,12,2,0],10,
  "The four heights must add to 37.","The three known bars total 27.","The missing height is ~37-27=10~.");
ask("Exit · A fair comparison","In one sample, 5 of 20 people waited at least 15 minutes. In another, 6 of 30 did. How many percentage points larger is the first share?",bars,[5,15,6,24,0,0],5,
  "Convert each proportion into a percentage before subtracting.","The first share is 25% and the second 20%.","The difference is 5 percentage points.");

export const frequencyDiagrams8Deck=assemble(lowerLessons[164],groups,cards,{model:group,seed:[1,0,0,0]},{
  hook:"Two waiting times are exactly ten minutes. How can you change their bar without changing any of the recorded times?",
  objective:"Choose, draw and interpret equal-width frequency diagrams and compare grouped measurements using consistent boundaries.",
  success:"I can distinguish a count from a measurement, assign a boundary value exactly once and compare groups of different sizes.",
  codes:"8Ss.03 · 8Ss.04 · 8Ss.05",
  homework:"Use the first sample of twenty waiting times. Draw two equal-width frequency diagrams of widths 4 and 5 minutes. Explain which makes the ten-minute threshold easier to investigate and why.",
  examples,notes:[
    ["Frequency","A bar height counts observations in a particular class."],
    ["Labels","Show the variable, its unit, the boundaries and the frequency scale."],
    ["Boundaries","~a\\le t<b~ includes a and excludes b."],
    ["Check","The frequencies must total the sample size."],
    ["Comparison","Divide a count by its own sample size before comparing shares."]
  ]
});
