import {advancedLessons} from "./public-advanced-lessons";
import type {S1CentresModel} from "./public-s1-centres-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1CentresModel>();
const balance="s1BalancePoint",order="s1MiddlePair",mode="s1CountModes",density="s1ModalDensity",extreme="s1ExtremeCentre";
const start=(...v:number[])=>[...v,0];


section("Find a balance point",undefined,10,[1,2,4,5],
  "For n observed numbers, the mean ~\\bar x=\\sum x/n~ is the equal share of the total. Keep zeros and repeated readings. At the mean the total distances of the observations below the mean match the total distances above it. Equivalently, ~\\sum(x-\\bar x)=0~.",
  ["A fair share","Four boxes contain 2, 5, 8 and 13 markers. Their total is 28 and the mean is 7. The two smaller boxes need 5 and 2 more. The two larger boxes can supply 1 and 6. Both sides of the balance total 7."]);
ask("Share the workload","Five people process 2, 3, 5, 8 and 12 orders. How many orders would each have processed if the same total had been shared equally?",
  balance,start(6,1,0),6,"Use every count once.",
  "The five counts add to ~2+3+5+8+12=30~.",
  "An equal share is ~30/5=6~ orders. Five shares of six recover the total.");
ask("Include a quiet day","The numbers of new bookings on six days are 0, 4, 7, 7, 9 and 12. Find the mean daily count.",
  balance,start(7,2,0),6.5,"A zero affects the number of days.",
  "The sum is ~0+4+7+7+9+12=39~. There are six days, including the day with no bookings.",
  "The mean is ~39/6=6.5~ bookings per day. An average count may be fractional.");
ask("A signed total","A shop records net changes in stock of ~-6,4,-3,12,3~ units on five days. Find the mean net change per day.",
  balance,start(4,2,0),2,"Keep the signs of increases and decreases.",
  "The positive changes total 19 units and the decreases total 9 units. The net change is ~19-9=10~.",
  "Divide by five days. The mean is an increase of 2 units per day.");
ask("Test a candidate centre","For the readings 2, 3, 5, 8, 12, try 5 as a centre. Give the total distance below 5 and then the total distance above 5.",
  balance,start(5,1,0),[5,10],"Ignore a reading exactly at the trial centre when adding distances.",
  "Below the centre the distances are ~5-2=3~ and ~5-3=2~, with sum 5.",
  "Above it the distances are 3 and 7, with sum 10. The centre must move upwards to balance.","ordered");
ask("Restore the last score","A player averages 9 points over five rounds. The first four scores are 5, 8, 11, 7. Find the fifth score.",
  balance,start(9,3,2),14,"Multiply the mean by the number of rounds.",
  "The required total is ~5(9)=45~ points. The first four scores sum to 31.",
  "The last round contributes ~45-31=14~ points. Check ~(31+14)/5=9~.");

section("Locate a median after ordering",undefined,9,[6,7,9],
  "Order the values from least to greatest. If n is odd, read position ~(n+1)/2~. If n is even, average the observations in positions ~n/2~ and ~n/2+1~. These are ranks in the ordered sample. The original recording order has no effect.",
  ["An even queue","For waits of 12, 3, 9, 4, 4, 20 minutes, the ordered list is 3, 4, 4, 9, 12, 20. The central readings are 4 and 9. Their mean gives a median of 6.5 minutes."]);
ask("Order the five readings","Find the median of 8, 5, 11, 2 and 4 seconds.",
  order,start(4,2,5),5,"The third reading in the written order need not be the middle value.",
  "Order the five times as 2, 4, 5, 8, 11.",
  "Position ~(5+1)/2=3~ gives a median of 5 s.");
ask("Two central ranks","A sensor records 8, 5, 11, 2, 4, 7. Give the smaller middle reading, the larger middle reading and the median, in order.",
  order,start(7,2,6),[5,7,6],"The middle ranks of six values are 3 and 4.",
  "Sorting gives 2, 4, 5, 7, 8, 11. The middle pair is 5, 7.",
  "Average this pair to get ~(5+7)/2=6~. This value need not occur in the list.","ordered");
ask("Median with repeated data","Find the median of 4, 9, 5, 8, 9, 9, 12, 3.",
  order,start(3,3,8),8.5,"Keep all three copies of 9.",
  "The ordered list is 3, 4, 5, 8, 9, 9, 9, 12.",
  "The fourth and fifth values are 8 and 9, so the median is 8.5.");
ask("An unknown in the middle","The six values in increasing order are ~2,5,x,11,16,18~. Their median is 9. Find x.",
  order,start(7,2,6),7,"Recover the sum of the middle pair.",
  "The middle values are x and 11. Their sum is ~2(9)=18~.",
  "Hence ~x=18-11=7~. The answer lies between 5 and 11 as required.");
ask("An extra value at the top","A list is 2, 4, 5, 7, 8, 11. Add a reading of 13. Give the old median and the new median in order.",
  order,start(13,2,7),[6,7],"Adding a reading changes the number of middle positions.",
  "For six observations use ~(5+7)/2=6~.",
  "After inserting 13 at the end there are seven observations. The fourth entry gives the new median, 7.","ordered");

section("Identify every mode",undefined,9,[11,12,14,15],
  "A mode is a value occurring most often. Here we report all tied modes when their common greatest frequency exceeds one. If every observation occurs once we report no mode. A mode can also describe a category. The number of occurrences is its frequency.",
  ["Two popular sizes","The orders are S, M, S, L, M, XS. S and M each occur twice, while L and XS occur once. The two modes are S and M. The peak frequency is 2."]);
ask("Give both modes","Find all modes of 2, 2, 3, 4, 5, 6, 4. Enter the values in increasing order.",
  mode,start(4,1,1),[2,4],"Count occurrences of distinct values.",
  "The values 2 and 4 each occur twice. The other three values occur once.",
  "The highest frequency is 2, shared by 2 and 4. Report both modal values.","ordered");
ask("A list of single occurrences","The observations are 1, 2, 3, 4, 5, 6, 8. Under the stated convention, which conclusion is correct?",
  mode,start(8,2,1),"There is no mode.","Look for a repeated observation.",
  "Each distinct value has frequency 1. No value occurs twice.",
  "Under this convention the sample has no mode. Zero would be a particular numerical answer and is absent here.",
  ["The mode is 0.","The mode is 1.","There is no mode.","The mode is 4."]);
ask("Break a three-way tie","The current values are 1, 1, 4, 4, 7, 7. Append one value so that 7 becomes the unique mode. What value is required?",
  mode,start(7,3,1),7,"A unique mode must have strictly more occurrences than any other value.",
  "At present the three values each occur twice. One more 7 would raise its frequency to 3.",
  "Adding any other value leaves the frequency of 7 at 2. The required observation is 7.");
ask("Mode and its frequency","In a poll the answers are 2, 2, 3, 4, 5, 6, 5, 5. Give the mode and then its frequency.",
  mode,start(5,1,2),[5,3],"The first answer names a value and the second counts it.",
  "There are three copies of 5, two copies of 2 and one of each remaining value.",
  "The most frequent response is 5. Its frequency is 3.","ordered");
ask("Use a category","Visitors choose a map colour. The choices are blue, green, blue, grey, blue, green. Which measure answers the question of which single colour to stock most heavily?",
  mode,start(2,1,1),"Mode","The entries are names of colours.",
  "Blue occurs three times, green twice and grey once. A numerical average of colour names has no meaning.",
  "Use the mode, blue, to identify the most popular choice in these observations.",
  ["Mean","Median","Mode"]);

section("Compare unequal classes",undefined,10,[16,17,19],
  "In a histogram of grouped continuous data we use the tallest density bar for the modal class. Calculate ~d=f/w~ with frequency f and width w. A wide class may hold more observations but have a lower density. Tied highest densities do not give a unique modal class.",
  ["A crowded interval","A 4-minute class contains 20 visitors and a 10-minute class contains 30. Their densities are 5 and 3 visitors per minute. The first is the modal class. The second contains the larger number of visitors."]);
ask("Find three densities","Classes A, B and C have widths 4, 8 and 8 seconds and frequencies 12, 16 and 12. Give the three frequency densities in order.",
  density,start(8,2,8),[3,2,1.5],"Use the width of the matching bar for each division.",
  "For A, ~12/4=3~. For B, ~16/8=2~.",
  "For C, ~12/8=1.5~. The units are observations per second.","ordered");
ask("Choose a modal class","In a histogram A spans 0 to under 4 s with 12 times, B spans 4 to under 12 s with 16, and C spans 12 to under 20 s with 12. Which is the modal class by density?",
  density,start(8,2,8),"A","Use the greatest height on a density axis.",
  "The densities are 3 for A, 2 for B and 1.5 for C.",
  "A has the greatest density. B contains more observations overall because its interval is wider.",
  ["A","B","C","There is a tie."]);
ask("A tie at the top","Three classes have widths 4, 6, 10 and frequencies 12, 18, 12. Select all classes tied for greatest density.",
  density,start(6,2,10),"A|B","Calculate the height of every bar.",
  "The heights are ~12/4=3~, ~18/6=3~ and ~12/10=1.2~.",
  "A and B share the greatest height. The modal class is not unique.",
  ["A","B","C"]);
ask("First frequency to overtake","A has width 4 and frequency 12. B has width 6. C has width 10 and frequency 12. Find the smallest integer frequency that makes B the unique modal class.",
  density,start(6,2,11),19,"A tie with A is insufficient.",
  "The higher competing density is 3. Require ~f_B/6>3~, so ~f_B>18~.",
  "The first possible count is 19. A count of 18 would only match the height of A.");
ask("Recover a separating width","A density of 3 per second must be matched by a class of frequency 24. Find its width in seconds.",
  density,start(8,3,12),8,"Rearrange the density formula.",
  "The class width satisfies ~24/w=3~.",
  "Multiply by the width and divide by 3 to obtain ~w=8~ seconds.");

section("Choose a centre for a decision",undefined,14,[21,22,24,26],
  "The mean connects the count to a total. The median is useful for a typical reading in the presence of an unusually large or small value. The mode identifies the most common outcome. Ask what the decision needs and give the measure and units that answer it.",
  ["One large order","Five orders contain 3, 4, 4, 5, 34 books. The mean is 10, but the median and mode are both 4. Four books describes a middle order. Ten per order times five gives the stock needed for the whole batch, 50 books."]);
ask("An unusually long stop","Recorded waits are 2, 3, 5, 8 and 42 minutes. Give the mean and the median in minutes, in that order.",
  extreme,start(42,1,5),[12,5],"Use all the waits for the mean and the middle position for the median.",
  "The sum is 60 minutes. Divide by 5 to obtain a mean of 12 minutes.",
  "The ordered list has middle observation 5 minutes. The long final wait pulls the mean above this median.","ordered");
ask("Change a single extreme","In 2, 3, 5, 8, 12 minutes, replace 12 by 42. Give the increases in the mean and the median in that order.",
  extreme,start(42,1,5),[6,0],"Track the change to the total and the position of the third observation.",
  "The sum increases by 30 while the count stays at 5. The mean increases by ~30/5=6~.",
  "The last reading remains the largest. The third entry stays at 5, giving zero change to the median.","ordered");
ask("When a rank changes","In the list 2, 3, 5, 8, 12, replace 12 by 1. Give the new mean and then the new median.",
  extreme,start(1,1,5),[3.8,3],"Reorder the revised list.",
  "The new sum is ~2+3+5+8+1=19~. The mean is ~19/5=3.8~.",
  "The ordered list is 1, 2, 3, 5, 8. Its median is 3. A changed value can affect a median when it moves through the middle.","ordered");
ask("Estimate the total required","A kitchen records a mean portion mass of 185 g and a median of 170 g over 24 portions. What was their total mass in grams?",
  extreme,start(27,3,6),4440,"Choose the summary that retains the total.",
  "The mean is the total divided by the count. Multiply the mean by 24.",
  "The mass is ~185(24)=4440~ g. The median alone would not determine it.");
ask("A typical rent","Most monthly rents in a sample are close together. One penthouse has a much higher rent. Which measure gives the middle rent and is resistant to a further increase in the penthouse rent?",
  extreme,start(48,2,7),"Median","Think about the rank of the penthouse.",
  "Increasing the largest rent does not affect the middle rank or ranks of this sample.",
  "Use the median. The mean responds to the increase, and the mode depends on exact repeats.",
  ["Mean","Median","Mode"]);
ask("Check two claims","A numerical sample has five distinct observations. Increase its largest observation by 15. Select every statement that must hold.",
  extreme,start(27,1,5),"The mean increases by 3.|The median is unchanged.|There is still no mode.","Check the sum, ranks and repeats separately.",
  "The total increases by 15. Dividing by five gives an increase of 3 in the mean. The third rank stays fixed.",
  "The largest observation remains distinct, so no value repeats. The range increases by 15.",
  ["The mean increases by 3.","The median is unchanged.","There is still no mode.","The range is unchanged."]);
ask("Can the mean be a reading?","Five integer observations have sum 43. Which statement is forced?",
  extreme,start(25,1,5),"The mean cannot be one of these observations.","Test whether the mean is an integer.",
  "The mean is ~43/5=8.6~. Every observed value is an integer.",
  "So the mean cannot occur in this list. The median is the third ordered observation and must be an integer.",
  ["The median is 8.6.","The mean cannot be one of these observations.","The mode must be 9."]);

section("Exit check",undefined,8,[28,29,30],
  "Reconstruct totals when they matter. Check the ordered list before reading ranks or frequencies. State whether the question asks about a typical value, a repeated value or the concentration of a class.",
  ["One hidden value","The list 5, 8, 8, x, 21 has mean 11. The total is 55 and the known terms sum to 42, so x is 13. Its median and mode are both 8."]);
ask("Three summaries together","A machine records 11, 3, 6, 4, 3, 15. Give the mean, median and mode in that order.",
  order,start(3,3,6),[7,5,3],"Sort the values and check the total separately.",
  "The sum is 42, so the mean is 7. In order the readings are 3, 3, 4, 6, 11, 15.",
  "The median is ~(4+6)/2=5~ and only 3 occurs twice. Report 7, 5, 3.","ordered");
ask("Two missing entries","The ordered list ~3,5,x,11,y,18~ has median 10 and mean 10. Find x and then y.",
  order,start(9,2,6),[9,14],"The median fixes x before the total is needed.",
  "The middle pair sums to 20, giving ~x=20-11=9~. The six observations total 60.",
  "The other five entries sum to 46, so ~y=14~. The values 9 and 14 fit the given positions.","ordered");
ask("Two different winners","Three delivery-time classes have widths 4, 8, 8 minutes and frequencies 12, 20, 12. Give the frequency of the modal class by density and then the largest class frequency.",
  density,start(8,3,8),[12,20],"Find the tallest bar, then read the frequency belonging to that bar.",
  "The respective densities are ~12/4=3~, ~20/8=2.5~ and ~12/8=1.5~.",
  "The first class has the highest density and holds 12 deliveries. The second has the greatest count, 20.","ordered");

export const s1CentresDeck=assemble(advancedLessons.find(l=>l.id==="s1Centres")!,groups,cards,{model:balance,seed:start(5,1,0)},{
  hook:"If a single order gets much larger, which centre should guide stock planning and which describes a typical order?",
  objective:"Calculate the mean, median and all modes, recognise a modal class and select the right summary for a decision.",
  success:"I can use totals, ranks and frequencies correctly and explain the effect of changing one observation.",
  codes:"9709 S1 · 5.1 Representation of data · Measures of central tendency",
  homework:"Find the mean, median and modes of 4, 4, 6, 9, 9, 10, 14 minutes. Replace 14 with 42 and compare the changes. If an eighth time makes the revised mean 12 minutes, recover that time and check the total.",
  examples,notes:[
    ["Mean","Divide the total by the number of observations. The signed deviations about this value sum to zero."],
    ["Median","Order the observations first and use the middle value or the average of the middle pair."],
    ["Mode","Give every tied most frequent value when the peak frequency exceeds one. Here all single occurrences mean no mode."],
    ["Modal class","Compare frequency densities for unequal widths. State any tie."],
    ["Choice","Use the mean for totals, consider the median for a typical value with extremes and use the mode for the most common category."]
  ]
});
