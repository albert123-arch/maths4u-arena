import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {ChartsModel} from "./public-charts-tools";

const {groups,cards,examples,section,ask}=lessonCards<ChartsModel>();
const bars="statistics-bar-charts-and-pictograms",pie="statistics-pie-charts";
const survey="Of 40 travellers, 18 take the bus, 14 walk and 8 cycle. ";
const gallery="Morning and afternoon visitor numbers are Mon (12, 8), Tue (8, 16), Wed (20, 12). ";
const loans="Daily loans from Monday to Saturday are 12, 18, 15, 15, 24 and 21. ";

// 1–15 · A square is split into equal strips so its area, not its side, measures the share.
section("Read a pictogram",bars,4,[1,4],"Recover a quantity and use it to compare two rows.",
  ["Break up one symbol","If a square represents 16 donations, each quarter represents 4. Three squares and one quarter represent ~3\\times16+4=52~ donations."]);
ask("A box of seeds","One square represents 12 packets. Row A shows two whole squares and three quarters. How many packets is that?","chartIcons",[12,11,8,5],33,
  "Divide the key into four equal parts.","Two whole squares represent 24. Three of the four strips add ~3\\times3=9~.","There are ~24+9=33~ packets.");
ask("A shorter row","The key is 12 packets per square. B has two full squares and C has one and a quarter. How many more packets are in B?","chartIcons",[12,11,8,5],9,
  "Compare the shaded lengths before using the key.","The difference is three quarters of a square.","Three quarters of 12 is 9 packets.");
ask("The whole nursery","The rows A, B and C contain 11, 8 and 5 quarter-strips respectively. A whole square is worth 12 packets. Find the total.","chartIcons",[12,11,8,5],72,
  "Use the value of one strip.","There are ~11+8+5=24~ strips. Each stands for 3 packets.","Together they represent ~24\\times3=72~ packets.");
ask("Replace a missing key","A torn pictogram shows four and a half squares for 90 trees. Find the number of trees per whole square.","chartIcons",[4,18,9,12],20,
  "Divide the known quantity by the number of symbols.","There are 18 quarters representing 90 trees, so one quarter represents 5.","The key is ~4\\times5=20~ trees per square.");
ask("An empty category","A survey includes an option that nobody chose. Which row accurately shows this count?","chartIcons",[8,12,0,3],"A labelled row with no shading",
  "Distinguish zero from an unrecorded option.","A small shaded piece would still represent a positive count.","Keep the label and show no shading, or write 0.",["A quarter square","A labelled row with no shading","A missing category"]);

section("Choose and draw a key",bars,4,[6,8,10],"Choose a scale that fits and test how accurately it represents all the counts.",
  ["Work backwards","To show 42 bottles with a key of 8 bottles, divide 42 by 8. Draw five complete symbols and shade one quarter of the next."]);
ask("Design the first row","One square stands for 8 books. How many squares, including any part of a square, should you draw for 34 books?","chartIcons",[8,4,12,19],4.25,
  "Find how many whole groups of eight fit.","Four groups of eight use 32 books. The last 2 need ~2/8~ of a square.","Draw ~4\\frac14~ squares. Set A to 17 strips to check.");
ask("Shade only the remainder","For a key of 20 tickets per square, a row represents 75 tickets. How many quarter-strips should you shade in the last square?","chartIcons",[20,12,7,9],3,
  "Take away the contribution of three whole squares.","The remainder is ~75-60=15~. Each strip is worth 5 tickets.","Shade three of the four strips.");
ask("Fit the noticeboard","Show 20, 36 and 44 votes. You may use whole or half squares and have room for six squares per row. Which key works?","chartIcons",[8,10,18,22],"8 votes",
  "Try the longest row first, then check the fractions.","A key of 4 needs eleven squares. With 12, the 44 votes would need thirds. With 16, the 20 votes would need quarters.","A key of 8 gives 2½, 4½ and 5½ squares.",["4 votes","8 votes","12 votes","16 votes"]);
ask("Which quarter is fair?","You want to show half of a square symbol. Which drawing has exactly half the original area?","chartIcons",[8,2,1,4],"Full height and half width",
  "Compare the products of width and height.","Halving both sides gives one quarter of the original area.","Keeping the full height and halving the width gives half the area.",["Half height and half width","Full height and half width","Full square in paler ink"]);
ask("Rounding changes the story","A key represents 16 parcels per square. A pupil draws three whole squares for 43 parcels. By how many parcels is the display too high?","chartIcons",[16,12,10,11],5,
  "Decode the actual drawing.","Three full squares mean 48 parcels.","The overstatement is ~48-43=5~. Change the key or give an exact label.");

section("Keep the data fixed",bars,4,[11,15],"Represent the same travel survey in three ways and identify rounding errors.",
  ["Switch the representation","A sample of 32 includes 12 cyclists. That is three symbols with a key of 4, a bar of height 12 and a sector of ~360^\\circ\\times12/32=135^\\circ~."]);
ask("Draw the travel survey",survey+"Draw the three rows with one symbol for four travellers. Enter the three symbol counts in bus, walk, cycle order.","chartPoll",[18,14,8,1],[4.5,3.5,2],
  "Include a half symbol when two travellers remain.","Divide each of 18, 14 and 8 by 4.","The rows need 4½, 3½ and 2 symbols, ten in all.","ordered");
ask("A common denominator",survey+"What percentage do not travel by bus?","chartPoll",[18,14,8,1],55,
  "Use the walking and cycling rows together.","There are ~14+8=22~ non-bus travellers.","Their share is ~100\\times22/40=55\\%~.");
ask("Use fewer symbols",survey+"The key changes from four travellers to eight. How many whole and fractional symbols are now needed in total?","chartIcons",[8,9,7,4],5,
  "Doubling the key changes the length of every row.","Divide the total number of travellers by eight.","There are five symbols altogether. The individual rows are 2¼, 1¾ and 1.");
ask("Lost precision",survey+"Use one symbol for four travellers. Both half symbols are rounded up to whole symbols. What total would the pictogram now show?","chartIcons",[4,20,16,8],44,
  "Each upward rounding adds two travellers.","The three rows now show five, four and two symbols.","Eleven symbols represent 44 travellers. This is four too many.");
ask("Check before switching",survey+"Switch displays without changing any counts. Which two statements must remain true?","chartPoll",[18,14,8,2],"Bus is largest|Cyclists are one fifth",
  "Rank the counts and compare 8 with 40.","The largest count is 18. Cycling accounts for ~8/40=1/5~ of all responses.","Neither the ranking nor the shares change with the display.",["Bus is largest","Walk is a quarter","Cyclists are one fifth","Bus is a majority"]);

// 16–27
section("Build and turn a bar chart",bars,4,[16,18],"Draw a labelled scale, use equal bar widths and explain what changes when the axes swap.",
  ["Choose an interval","For values of 9, 18 and 27, an axis from 0 to 30 with a step of 3 places all bar ends on gridlines. Leave equal gaps between categories."]);
ask("Plan a scale",gallery+"Draw just the mornings. The vertical axis has six equal intervals from zero. Which is the smallest listed step that fits the highest bar?","chartBars",[1,3,4],"4 visitors",
  "The top mark is six times the step.","The largest morning count is 20. Steps of 2 and 3 only reach 12 and 18.","A step of 4 reaches 24 and leaves room for all three mornings.",["2 visitors","3 visitors","4 visitors","5 visitors"]);
ask("Measure a column",gallery+"A major interval is 1.5 cm and represents four visitors. How tall in cm should Wednesday morning’s bar be?","chartBars",[1,3,4],7.5,
  "Count intervals from zero.","Twenty visitors require five intervals of four.","The height is ~5\\times1.5=7.5~ cm.");
ask("Turn the paper",gallery+"Draw horizontal morning bars on a scale of 8 visitors to 1 cm. Give their lengths in cm in calendar order.","chartBars",[2,1,8],[1.5,1,2.5],
  "Measure horizontally from zero. The order of the days stays fixed.","The morning counts are 12, 8 and 20. Divide each by eight.","The lengths are 1.5, 1 and 2.5 cm.","ordered");
ask("A fair display","A chart compares three separate clubs by membership. Which two design choices help readers compare the lengths accurately?","chartBars",[1,1,4],"Equal bar widths|One common zero",
  "Separate categories can have gaps.","If starting points differ, equal counts can appear unequal. Different widths give area a misleading role.","Keep the bars equally wide and measure each from the same zero.",["Equal bar widths","One common zero","Vary the unit for each club","Give the winner a wider bar"]);

section("Separate or stack?",bars,6,[20,22,24],"Construct a pair of bars and recover a missing segment of a stacked bar.",
  ["Find a segment","A stacked bar reaches 55. Its bottom segment ends at 31. The upper segment represents ~55-31=24~, even though its top lies at 55."]);
ask("Two shifts",gallery+"Sketch paired bars with a key. On which day does the afternoon exceed the morning?","chartBars",[3,1,4],"Tuesday",
  "Compare the two bars within each day.","The afternoon minus morning differences are −4, 8 and −8.","Only Tuesday has a positive difference.",["Monday","Tuesday","Wednesday"]);
ask("How busy was Wednesday?",gallery+"By how many visitors did the day’s morning count exceed its afternoon count on Wednesday?","chartBars",[3,3,4],8,
  "Read both Wednesday bars from their common zero.","The two counts are 20 and 12.","There were ~20-12=8~ more morning visitors.");
ask("What does the top mean?","A stacked bar for Tuesday rises to 24. The morning segment ends at 8. How many visitors arrived in the afternoon?","chartBars",[4,2,4],16,
  "Find the length of the upper segment.","The top is the sum of both shifts. The lower segment accounts for 8 visitors.","The afternoon accounts for ~24-8=16~ visitors.");
ask("Build the totals",gallery+"Stack the bars and give the top readings for Mon, Tue and Wed in order.","chartBars",[4,1,8],[20,24,32],
  "Start each afternoon segment at the top of that morning’s bar.","Add within days, giving ~12+8~, ~8+16~ and ~20+12~.","The top readings are 20, 24 and 32 visitors.","ordered");
ask("Share of the day",gallery+"Which day has the greatest fraction of its visitors in the afternoon?","chartBars",[4,2,4],"Tuesday",
  "Compare each upper segment with its own total height.","The afternoon shares are ~8/20~, ~16/24~ and ~12/32~.","Two thirds on Tuesday is greater than two fifths or three eighths.",["Monday","Tuesday","Wednesday"]);

section("Investigate the baseline",bars,4,[25,27],"Contrast a genuine change in counts with a change in the visible lengths.",
  ["Two ratios","Counts of 55 and 60 are in the ratio 11 to 12. Starting at 50 gives visible lengths of 5 and 10. The second now looks twice as long."]);
ask("A dramatic chart","Two counts are 44 and 52. A bar chart begins at 40. How many times as tall as the first visible bar is the second?","chartAxis",[44,52,40],3,
  "Measure each visible length from 40.","The visible lengths are 4 and 12 scale units.","The apparent factor is ~12/4=3~.");
ask("Return to the counts","The count rises from 44 to 52. Find the percentage increase to one decimal place.","chartAxis",[44,52,0],18.2,
  "Divide the change by the original count.","The increase is 8. Use ~100\\times8/44=18.1818\\ldots~.","The percentage increase is 18.2%, much smaller than tripling.");
ask("A moving zero","Change the lower limit of a bar chart from 0 to 40. The bars end at 45 and 60. Which quantity stays the same?","chartAxis",[45,60,40],"Difference in scale units",
  "Subtract the same number from each height.","The difference is ~60-45=15~ or ~20-5=15~. The ratios are ~60/45~ and ~20/5~.","The difference in scale units is unchanged. The apparent ratio changes.",["Ratio of visible heights","Difference in scale units","Height of the first visible bar"]);

// 28–46
section("Turn frequencies into angles",pie,5,[28,31],"Calculate the angles, draw each radius from the centre and check the total turn.",
  ["Use a common factor","In a survey of 45 people, each response represents ~360^\\circ/45=8^\\circ~. A group of 14 people needs a sector of ~112^\\circ~."]);
ask("From bars to a circle",survey+"How many degrees does one response represent?","chartPoll",[18,14,8,3],9,
  "Use one complete turn for the whole sample.","Divide 360° by 40.","Each traveller represents 9°.");
ask("Three sectors",survey+"Enter the sector angles in degrees for bus, walk and cycle in order.","chartPoll",[18,14,8,3],[162,126,72],
  "Work out how many degrees correspond to one traveller.","Multiply 18, 14 and 8 by ~360/40=9~.","The angles are 162°, 126° and 72°. They add to 360°.","ordered");
ask("A tournament vote","Three designs receive 9, 8 and 7 votes. Calculate the angle in degrees for the design with seven votes.","chartPie",[9,8,7],105,
  "Calculate the total before finding the share.","There are 24 votes. Each represents ~360^\\circ/24=15^\\circ~.","Seven votes give ~7\\times15^\\circ=105^\\circ~.");
ask("Set your protractor","Five of twelve entries are poems. Make the sector for poems, starting at the solid radius. What angle in degrees do you draw?","chartTurn",[5,12,90,30],150,
  "One twelfth of a turn is 30°.","Align zero with the given radius. Count five intervals of 30° clockwise and mark the point.","Draw a new radius through the mark at ~5\\times30^\\circ=150^\\circ~. Label the sector.");
ask("Cross the half-turn","Seven out of twelve plots grow flowers. Turn the ray clockwise to show flowers. What reflex angle in degrees is required?","chartTurn",[7,12,180,0],210,
  "A share greater than half needs more than 180°.","Seven twelfths of 360° is 210°. You can mark 150° in the opposite direction.","Use the larger sector of 210° and label it flowers.");
ask("The final radius","Two sectors of a three-category chart measure 135° and 120°. Find the angle of the remaining sector in degrees.","chartPie",[9,8,7],105,
  "Check that all three sectors fill a circle.","The first two use ~135^\\circ+120^\\circ=255^\\circ~.","The remaining angle is ~360^\\circ-255^\\circ=105^\\circ~.");

section("Recover the frequency",pie,6,[34,37,40],"Read a sector as part of a turn and use the correct total in the reverse calculation.",
  ["Read an angle backwards","A 54° sector in a chart of 80 responses accounts for ~54/360=3/20~ of the sample, or ~80\\times3/20=12~ responses."]);
ask("A small sector","A 72° sector represents supporters of a proposal. What percentage chose that proposal?","chartTurn",[8,40,72,0],20,
  "Find the fraction of one complete turn.","The share is ~72/360=1/5~.","One fifth of 100% is 20%.");
ask("Count the returners","There are 96 members. A 135° sector shows those who renewed early. How many renewed early?","chartPie",[36,32,28],36,
  "Simplify the fraction of the circle.","The sector covers ~135/360=3/8~ of the full turn.","There are ~96\\times3/8=36~ early renewals.");
ask("Beyond a right angle","A 108° sector contains 27 responses. How many responses were recorded altogether?","chartPie",[27,40,23],90,
  "Find the number of degrees for one response.","Each response represents ~108^\\circ/27=4^\\circ~.","The full turn represents ~360/4=90~ responses.");
ask("Work from a difference","Two groups in a survey of 120 people have sectors of 144° and 99°. How many more people are in the larger of those two groups?","chartPie",[48,33,39],15,
  "The difference of the angles represents the difference of the counts.","The angle gap is 45°, which is one eighth of a turn.","One eighth of 120 is 15 people.");
ask("An unknown category","A sector accounts for 35% of 80 orders. The other categories contain 22 and 30 orders. Find the angle in degrees for the first sector.","chartPie",[28,22,30],126,
  "You can calculate from the percentage directly.","The share is 0.35. As a check, ~80-22-30=28~ also gives ~28/80=0.35~.","The angle is ~0.35\\times360^\\circ=126^\\circ~.");
ask("Scale a ratio","A, B and C win votes in the ratio 2 to 3 to 7. What is the angle in degrees for B?","chartPie",[2,3,7],90,
  "Combine the ratio parts.","There are twelve parts. B gets three out of the twelve.","The angle is ~3/12\\times360^\\circ=90^\\circ~.");
ask("Is the count possible?","A chart of 30 pupils has a sector labelled exactly 50°. Each pupil votes once. Can the label be exact?","chartTurn",[4,30,50,0],"No",
  "Find the angle per pupil.","Each vote adds 12°. An exact 50° sector would require ~50/12~ votes.","The count must be whole, so 50° cannot be exact.",["Yes","No","Only if the radius is longer"]);

section("Rounding and unequal samples",pie,5,[42,44],"Compare samples using their own totals and separate drawing accuracy from calculation accuracy.",
  ["Keep the exact share","With a frequency of 4 from 29, use ~4/29~ throughout. The angle ~49.655\\ldots^\\circ~ can be drawn at 50° without changing the original data."]);
ask("Use the fraction first","Two of seven trees are birches. Find the angle for birches to the nearest degree.","chartTurn",[4,14,100,0],103,
  "Use the unrounded fraction.","The required angle is ~360^\\circ\\times2/7=102.857\\ldots^\\circ~.","Draw 103° to the nearest degree. Four out of fourteen gives the same share in the lab.");
ask("Check the rounded total","A chart has counts of 1, 1 and 9. Round each angle independently to the nearest degree, then add them. What total in degrees do you obtain?","chartPie",[1,1,9],361,
  "Use 11 as the total for each sector.","The angles round from ~32.727\\ldots^\\circ~, ~32.727\\ldots^\\circ~ and ~294.545\\ldots^\\circ~ to 33°, 33° and 295°.","The sum is 361°. Use unrounded shares for calculations and close the last sector at the first radius.");
ask("Does size matter?","Sample A has 40 people, 60% in favour. Sample B has 120 people, 30% in favour. Enter the two numbers in favour, A then B.","chartShares",[40,60,120,30],[24,36],
  "Use a different total for each chart.","Calculate ~0.60\\times40~ and ~0.30\\times120~.","The counts are 24 and 36. The smaller percentage represents more people.","ordered");
ask("Same sector, different count","In each of two surveys a 90° sector represents walkers. The samples contain 80 and 200 people. How many more walkers are in the second sample?","chartShares",[80,25,200,25],30,
  "Each sector represents one quarter of its sample.","One quarter of 80 is 20. One quarter of 200 is 50.","The second sample includes ~50-20=30~ more walkers.");
ask("Combine two surveys","One group has 25% of 80 responses in favour. Another has 50% of 120 responses in favour. What percentage of the combined responses are in favour?","chartShares",[80,25,120,50],40,
  "Add counts before dividing by the combined total.","The groups contribute 20 and 60 responses in favour. The total sample size is 200.","The combined share is ~100\\times80/200=40\\%~. The groups have different sizes.");
ask("Match the count","A has 100 participants and a 30% share for cycling. B has 60 participants. What percentage must cycle in B to match A’s count?","chartShares",[100,30,60,30],50,
  "Find A’s number of cyclists first.","A has ~100\\times0.30=30~ cyclists. B needs 30 cyclists out of 60.","Set B to 50% to make the counts equal.");

// 47–66
section("Read a time series",bars,4,[47,51],"Plot readings in time order. Distinguish the overall change from the changes between observations.",
  ["Count the intervals","A value rises from 30 on Monday to 42 on Thursday. There are three daily intervals. The mean change is ~12/3=4~ per day, even if it fell on Tuesday."]);
ask("Plot the loans",loans+"Plot the six points with equally spaced days. Which day has the highest number of loans?","chartTime",[1,6,0],"Friday",
  "Label the vertical axis in loans and measure each height from zero.","The greatest reading is 24. It is the fifth observation.","The fifth day is Friday. Join consecutive points to see the sequence.",["Tuesday","Thursday","Friday","Saturday"]);
ask("A level segment",loans+"Which consecutive pair of days gives a horizontal segment?","chartTime",[3,4,1],"Wednesday and Thursday",
  "Look for two equal adjacent values.","The third and fourth readings are both 15.","The segment from Wednesday to Thursday is horizontal.",["Tuesday and Wednesday","Wednesday and Thursday","Friday and Saturday"]);
ask("Largest rise",loans+"What is the largest increase from one day to the next?","chartTime",[4,5,1],9,
  "Subtract the earlier value in each pair.","The successive changes are +6, −3, 0, +9 and −3.","The largest increase is 9 loans between Thursday and Friday.");
ask("Signed change",loans+"What is the signed change from Tuesday to Thursday?","chartTime",[2,4,1],-3,
  "Use the later reading minus the earlier one.","Tuesday has 18 loans and Thursday has 15.","The change is ~15-18=-3~ loans.");
ask("Average daily change",loans+"Find the mean change per day from Monday to Saturday.","chartTime",[1,6,1],1.8,
  "How many gaps are there between six points?","There are five daily intervals. The overall change is ~21-12=9~.","The mean change per day is ~9/5=1.8~ loans.");
ask("Total activity",loans+"How many loans were made over all six days?","chartTime",[1,6,0],105,
  "The points are daily counts, not a running total.","The first three readings sum to 45. The last three sum to 60.","The six days account for ~45+60=105~ loans.");
ask("Count the falls",loans+"How many daily intervals show a decrease?","chartTime",[1,6,1],2,
  "Count downward segments from left to right.","The readings fall from 18 to 15, then later from 24 to 21.","There are two falls. The flat interval is not a decrease.");

section("Select a display",bars,5,[54,57],"Decide which feature a reader must compare before choosing a chart.",
  ["Choose for a purpose","To compare numbers in May and June across clubs, pair the two bars for each club. To show each club’s contribution to one overall total, use one pie chart."]);
ask("A reading diary","You have the number of books borrowed each day for six days. Which chart most clearly shows the changes over successive days?","chartTime",[1,6,1],"Time series",
  "Preserve the order and spacing of the days.","A sector shows a share. A diagram with days along one axis makes change easy to trace.","Use a time series with the days in order.",["Pie chart","Time series","Single pictogram symbol"]);
ask("An exact comparison","A teacher wants to compare morning and afternoon attendance side by side for each day. Which display provides a common baseline for both sessions?","chartBars",[3,2,4],"Paired bars",
  "Focus on the starting point for each session.","In a stack the second session starts at a different height each day.","Paired bars allow both sets of heights to be read from zero.",["Stacked bars","Paired bars","One pie chart"]);
ask("All of the budget","Three mutually exclusive costs make up the entire budget. Which display shows their shares as parts of one whole turn?","chartPie",[50,35,15],"Pie chart",
  "Each payment belongs to exactly one category.","The three amounts can be expressed as fractions summing to one.","A pie chart gives a full turn for all costs together.",["Pie chart","Time series","Paired bars"]);
ask("Totals and parts","A museum wants each bar’s height to give total daily attendance, with the two sessions visible within it. What should it use?","chartBars",[4,1,4],"Stacked bars",
  "Each session should contribute to the same bar.","Placing the second session above the first makes the combined height the total.","Use stacked bars and give a key for the two sessions.",["Paired bars","Stacked bars","Three unrelated symbols"]);
ask("The display for a young audience","A school wants one repeated picture to show each group of four donated tins. Which chart directly matches that request?","chartIcons",[4,8,12,16],"Pictogram",
  "Identify what carries the scale.","The number of pictures, together with a key, gives each count.","Use a pictogram and state the value of one complete picture.",["Line graph","Pie chart","Pictogram"]);
ask("When a pie is ambiguous","Pupils tick every sport they play. Some tick more than one. Can the percentages of all pupils who play each sport always be used as the sectors of one pie?","chartPie",[40,35,50],"No",
  "A pupil may contribute to more than one category.","The percentages can add to more than 100%. For instance, 40%, 35% and 50% sum to 125%.","Use separate bars for the percentages. A pie of all ticks would answer a different question.",["Yes","No"]);
ask("Inspect the scales","Two separate bar charts each show 16 visitors. On one chart 1 cm represents 4 people and on the other 1 cm represents 8. Which chart has the longer bar?","chartBars",[2,3,8],"4 per cm",
  "Divide the count by each scale.","A count of 16 needs 4 cm on the first and 2 cm on the second.","For any positive count the first bar is twice as long.",["4 per cm","8 per cm","They must match"]);

section("Test what the evidence supports",bars,4,[61,65],"Use values and units to challenge an unjustified trend, forecast or comparison.",
  ["Separate change from cause","A count rose from 20 to 26 on the day a poster appeared. The increase is six. The two readings alone cannot identify the reason."]);
ask("Is it always rising?",loans+"A headline says loans rose every day. Which two pairs of readings each contradict the claim?","chartTime",[1,6,1],"18 then 15|24 then 21",
  "A single fall is enough to disprove the headline.","Tuesday to Wednesday gives a fall of three. Friday to Saturday gives another fall of three.","Both 18 then 15 and 24 then 21 contradict daily increases.",["12 then 18","18 then 15","15 then 24","24 then 21"]);
ask("Sunday’s forecast",loans+"Can you deduce the exact Sunday count from the six points?","chartTime",[5,6,1],"No",
  "A measured count and a prediction are different.","The data end on Saturday. The last two points fall by three.","Extending that fall would give one prediction, but no Sunday count is guaranteed.",["Yes, exactly 18","Yes, exactly 21","No"]);
ask("A line between days",loans+"Does the midpoint of the segment between Monday and Tuesday show a measured half-day count?","chartTime",[1,2,1],"No",
  "Check the time period for each point.","Each point represents a full day of borrowing. No half-day measurement is given.","The line helps the eye follow changes. Its midpoint is not a recorded half-day count.",["Yes","No"]);
ask("Did the poster work?",loans+"A poster appeared on Friday. Which statement is supported by the data alone?","chartTime",[4,5,1],"Friday had 9 more loans than Thursday",
  "Separate a measured difference from a cause.","Friday has 24 loans compared with 15 on Thursday. Other circumstances may also have changed.","The increase of nine is recorded. The cause has not been established.",["Friday had 9 more loans than Thursday","The poster caused all of the rise","Every poster adds 9 loans"]);
ask("A larger sector","Charts A and B show 40% and 30% in favour. Sample sizes are not given. Which comparison follows without further information?","chartShares",[100,40,200,30],"A has a higher proportion",
  "Try equal totals and then double the second total.","For 100 each, the counts are 40 and 30. For 100 and 200, the counts are 40 and 60.","The ranking of the proportions is fixed. The ranking of the counts depends on the totals.",["A has more people in favour","A has a higher proportion","B has more people in favour"]);
ask("An honest caption","A chart starting at 40 makes the second bar look three times as tall as the first for counts of 45 and 55. What is the actual increase in the count?","chartAxis",[45,55,40],10,
  "Read the endpoint values before comparing heights.","The visible lengths are 5 and 15. The actual counts are 45 and 55.","The increase is ~55-45=10~ responses. The count has not tripled.");

section("Exit check",pie,5,[67,68,69],"Recover a fractional symbol, a stacked segment and a sector angle independently.");
ask("Exit · Partial symbols","One square represents 24 passes. A row contains three full squares and one quarter. How many passes does it show?","chartIcons",[24,13,6,9],78,
  "Find the value of a quarter first.","A quarter is worth 6. Three whole squares represent 72.","The row represents ~72+6=78~ passes.");
ask("Exit · Split a bar","A stacked bar for Wednesday ends at 32 visitors. Its morning segment ends at 20. Find the afternoon count.","chartBars",[4,3,8],12,
  "Measure the upper segment by subtraction.","The total includes both the morning and afternoon.","The afternoon count is ~32-20=12~.");
ask("Exit · Make the sector","Eleven of 60 residents prefer the new design. What is the angle in degrees for this group in a pie chart?","chartTurn",[11,60,0,0],66,
  "Use the share of all residents.","Each resident represents ~360^\\circ/60=6^\\circ~.","Eleven residents need a sector of ~11\\times6^\\circ=66^\\circ~.");

export const chartsDeck=assemble(course[23],groups,cards,{model:"chartAxis",seed:[44,52,40]},{
  hook:"Can one group appear three times as tall in a bar chart while its actual count is less than twice as large? Test it by moving the bottom of the scale.",
  objective:"Draw and interpret pictograms, single, paired and stacked bar charts and pie charts. Read changes over time and decide which claims the data support.",
  success:"I can choose a scale, convert between counts and angles, recover a segment, and use two readings or a counterexample to check a claim.",
  codes:"C9.4 / E9.4 · C9.2 / E9.2",
  homework:"Collect one travel choice from each of twenty people. Use the same data for a pictogram, a bar chart and a labelled pie chart. Give the keys, units and angle calculations. Write one true comparison and one claim the survey cannot establish.",
  examples,
  notes:[
    ["Pictogram","Give a key. Use identical symbols and shade a matching fraction of the area for any partial symbol. Check the decoded total."],
    ["Bars","Use labelled axes, an even scale and equally wide bars separated by gaps. Start at zero to compare lengths fairly. Include a key for multiple series."],
    ["Stacked bars","The top is the total. The difference between two successive boundaries is the size of the segment."],
    ["Pie chart","Multiply each frequency by 360° and divide by the total. Mark each angle from the previous radius at the centre. Check a complete turn, then label the sectors."],
    ["Reverse a sector","Multiply the fraction of the full turn by that chart’s total. Use unrounded shares when available. Rounded drawings can give only estimates."],
    ["Time series","Order the periods and space equal time intervals equally. Subtract the earlier reading from the later reading. Divide by the number of intervals for a mean rate of change."],
    ["Interpretation","Compare like units, baselines and sample sizes. An observed trend does not prove a cause or guarantee an outcome."]
  ]
});
