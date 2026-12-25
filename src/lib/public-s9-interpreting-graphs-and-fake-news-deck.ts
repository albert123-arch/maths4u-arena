import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-chart-choices";

const bars="s9NewsBars",poll="s9NewsPoll",series="s9NewsSeries",mix="s9CarMix",icon="s9PictureScale";
section("Check the headline against the axis",reader,10,[1,2,3,5,7],
  "Look for the units, the baseline, the time period and the original counts. A bar encodes size by its length, so a clipped baseline can exaggerate a ratio. Recover the values before judging the claim. A misleading impression can arise even when all printed numbers are accurate.",
  ["A steep increase?","Orders went from 45 to 50. With an axis starting at 40 the bars are 5 and 10 units high. The second looks twice as tall. The actual change is 5 orders, about 11.1% of the first value."]);
const sales="A shop sold 100 kits in April and 120 in May. A bar chart starts at 90. ";
ask("Read the labels",sales+"By how many kits did sales increase?",bars,[100,120,90,0],20,
  "Use the values printed at the bar tops.","Read 100 and 120 kits.","The difference is ~120-100=20~ kits. Changing the baseline keeps the absolute difference.");
ask("Read the visible heights",sales+"Find the height of the May bar divided by the height of the April bar as drawn.",bars,[100,120,90,0],3,
  "Subtract the baseline from both labels.","The visible lengths represent 10 and 30 kits.","The ratio is ~30/10=3~, which explains a possible false impression of tripled sales.");
ask("Check the claim",sales+"What is the actual percentage increase in sales? Give the number before the percent sign.",bars,[100,120,90,0],20,
  "Use the April count as your denominator.","The change is 20 kits on a base of 100.","The increase is 20%. The May count is 1.2 times the April count.");
ask("Repair the chart",sales+"Reset the baseline to zero and give the new ratio of visible May height to April height.",bars,[100,120,90,0],1.2,
  "Both heights now measure full counts.","The ratio is ~120/100~.","The resulting 1.2 matches the actual sales ratio.");
ask("Edit a headline",sales+"Which replacement provides a precise comparison supported by these data alone?",bars,[100,120,0,0],"May sales rose by 20 kits compared with April",
  "Exclude explanations or predictions that were never measured.","The figures show a gain of 20 kits. There is no information about an advertising campaign or later months.","The statement that names the two months and the increase is supported.",["Sales tripled in one month","Advertising caused a 20% rise","May sales rose by 20 kits compared with April","Sales will rise by 20 kits each month"]);
ask("A perfect pattern","At eight shops, weekly fruit sales in hundreds of items are 1, 2, 3, 4, 5, 6, 7 and 8. Water sales in the same order are 2, 3, 4, 5, 6, 7, 8 and 9. Name the observed association.","s9PointCloud",[1,4,8,0],"Perfect positive",
  "Compare every pair, keeping each shop together.","Water sales in these units are always fruit sales plus 1.","The points lie on an increasing straight line. This is perfect positive linear association.",["Perfect positive","Negative","No association"]);
ask("A third variable","Fruit and water sales rise together across eight shops. Before claiming that fruit purchases cause water sales, which extra measurement would most directly help test whether busier shops simply sell more of both?","s9PointCloud",[1,5,8,0],"Weekly customer count at each shop",
  "Look for a variable that could influence both totals.","A shop with more visitors has more chances to sell either product.","Record traffic for the same weeks. Compare sales per customer before drawing a conclusion about cause.",["Alphabetical shop order","Weekly customer count at each shop","Number of letters in the fruit names","A different colour for each point"]);
section("Compare pictures and polls",reader,13,[8,10,11,13,15,17],
  "A picture enlarged in both directions changes area by the square of its linear factor. For survey results, compare like units. A larger count can be a smaller share if the groups have different sizes.",
  ["Two polls","Seven out of ten is 70%, while twelve out of twenty is 60%. The second group supplies more yes votes. The first has the higher rate. Together the votes give ~19/30~, about 63.3%."]);
ask("Tokens for bags","Two circular icons represent 10 and 40 donated bags. What is the true second-to-first ratio of counts as a single number?",icon,[10,40,0],4,
  "Use the numbers of bags.","The second count is 40 and the first is 10.","The ratio is ~40/10=4~.");
ask("What the eye sees","A poster represents 10 and 40 bags by circles whose diameters are in the ratio 1 to 4. How many times as large is the area of the second circle?",icon,[10,40,0],16,
  "The radius changes by the same factor as the diameter.","Circle area is proportional to the square of the radius.","The factor is ~4^2=16~. The area magnifies the comparison.");
ask("Fix the symbols","The second bag count is four times the first. To make circular areas proportional to counts, what should the larger diameter divided by the smaller diameter be?",icon,[10,40,1],2,
  "Find a positive factor whose square is four.","We need ~k^2=4~.","A diameter ratio of 2 gives the correct area ratio of 4.");
const library="A library poll records 36 yes votes out of 60 in A and 54 out of 120 in B. ";
ask("Check group A",library+"What percentage of A said yes?",poll,[36,24,54,66,0,0],60,
  "Use only responses from A.","The fraction is ~36/60=3/5~.","Multiply by 100 to obtain 60%.");
ask("Check group B",library+"What percentage of B said yes?",poll,[36,24,54,66,0,0],45,
  "Group B has twice as many respondents.","The fraction is ~54/120=9/20~.","This equals 45%.");
ask("Which count is bigger?",library+"How many more yes votes came from B than from A?",poll,[36,24,54,66,0,0],18,
  "This question asks for votes.","Subtract the counts.","There were ~54-36=18~ extra yes votes from B.");
ask("Which rate is bigger?",library+"By how many percentage points does the share in A exceed the share in B?",poll,[36,24,54,66,1,0],15,
  "Use a percentage for each group.","The two rates are 60% and 45%.","The difference is 15 percentage points in favour of A.");
ask("Pool the votes",library+"Find the combined percentage saying yes.",poll,[36,24,54,66,1,0],50,
  "Add counts above and below the fraction bar separately.","There are 90 yes votes from 180 replies.","The pooled percentage is 50%. The larger group contributes twice as many respondents.");
ask("Audit a shortcut",library+"Someone averages the two group percentages without weights. By how many percentage points does that exceed the pooled percentage?",poll,[36,24,54,66,1,0],2.5,
  "Compare the unweighted average with 90 out of 180.","The simple average of 60% and 45% is 52.5%.","The pooled rate is 50%. The shortcut is 2.5 percentage points too high.");
ask("Specify the denominator",library+"Which caption would improve a chart showing only the two yes percentages?",poll,[36,24,54,66,1,0],"Yes share by group, with 60 replies in A and 120 in B",
  "A percentage alone does not tell us the number of replies.","Showing the group totals lets readers reconstruct the counts.","A caption giving the measure and both sample sizes makes the comparison checkable.",["A wins the entire town","Yes share by group, with 60 replies in A and 120 in B","Both groups had equal influence","All library users were surveyed"]);

section("Run a short travel enquiry","lower-0862-s9-data-collection",12,[18,19,20,21,22,23],
  "In pairs, predict which of two groups has the larger share walking to school. Use one neutral question about the same morning. Trial it with a few volunteers or use the anonymous pilot below. Record only group and yes or other. Enter the counts, draw two displays, compare with your prediction and improve the question after feedback.",
  ["Pilot the wording","Two people disagree about whether walking from a bus stop counts. Replace ‘Did you walk today?’ with ‘Did you travel the entire way to school on foot this morning?’ Record a mixed journey as other. Try the revised wording again."]);
ask("Choose the study variable","The proposed claim is that a higher proportion of the younger group walks the entire way to school. Which data would let you check it directly?",poll,[8,12,9,21,0,0],"Age group and whole journey on foot, yes or other",
  "Each row needs to tell you the group and whether the journey meets the definition.","Two categorical variables suffice. Record people in both categories of travel, including those who did not walk the whole way.","This provides a numerator and a denominator in each age group.",["Only the ages of walkers","Age group and whole journey on foot, yes or other","The total number of walkers alone","Distance from one selected home"]);
ask("Repair the sample","A pilot asks only pupils entering through the pedestrian gate. Which change would most improve the comparison between the two age groups?",poll,[8,12,9,21,0,0],"Draw randomly from complete lists in each age group",
  "Who could be missing from the sampling frame?","The pedestrian gate may attract walkers. Asking more people there keeps that risk.","Include everyone on each group list in the sampling frame, select at random and record non-response.",["Use a larger sample at that same gate","Ask only the walking club","Draw randomly from complete lists in each age group","Remove people who travelled by car"]);
const travel="In the anonymous pilot, 8 of 20 younger pupils and 9 of 30 older pupils walked the entire way. ";
ask("Fill the table",travel+"Enter the two other-travel counts, younger first. Use the model to show a table and bars.",poll,[8,12,9,21,0,0],[12,21],
  "Treat each group separately.","The younger group has ~20-8=12~ other journeys.","The older group has ~30-9=21~ other journeys. Complete rows allow both counts and proportions.","ordered");
ask("Switch the display",travel+"Change the chart from counts to percentages. Give the two walking percentages, younger first.",poll,[8,12,9,21,0,0],[40,30],
  "A larger walking count can come from a larger group.","The younger share is ~8/20=40\\%~ and the older share is ~9/30=30\\%~.","Percentage bars reverse the ordering of the counts. The larger share is in the younger sample.","ordered");
ask("State the limitation",travel+"Which statement is warranted?",poll,[8,12,9,21,1,0],"The younger pilot group had a higher walking share",
  "Look for a claim limited to the people actually measured.","The younger sample has a rate 10 percentage points higher.","Small pilot groups cannot establish that all younger pupils walk more or explain why the shares differ.",["Every younger pupil walks","Being younger causes walking","The younger pilot group had a higher walking share","More younger pupils walked in the sample"]);
ask("Repeat the enquiry",travel+"In a repeat with 30 older pupils, how many would need to walk for the older share to equal the original younger share? Name one improvement you would make before repeating.",poll,[8,12,9,21,1,0],12,
  "Apply the younger rate to a group of 30.","The required number is ~0.4\\times30=12~.","Repeat on several comparable weekdays with clear wording and a fresh representative sample. Report any change in response rate.");

section("A trend or a selected window?",reader,9,[24,26,27,28,29],
  "A time series records observed values. A forecast adds an assumption. Change the start and end positions before writing a headline. Identify which part of the story depends on the chosen window.",
  ["A reversal","A score moves from 50 to 70 to 63. From first to last it rises by 13, yet it falls by 7 in the final step. Both headlines need dates or positions."]);
const runner="On six trials a runner records 92, 89, 86, 83, 82 and 84 seconds. ";
ask("A projection",runner+"Using just the first four trials, extend their constant change to predict the sixth time in seconds.",series,[1,1,4,0],77,
  "The sixth trial is two steps after the fourth.","The early times fall by 3 s each time. The rule predicts 80 s on trial five.","Repeating the rule predicts 77 s at trial six.");
ask("Measure the forecast error",runner+"The predicted sixth time was 77 s. How many seconds slower was the observed sixth result?",series,[1,1,6,0],7,
  "For a fixed distance a longer time is slower.","The sixth time was 84 s.","It exceeded the forecast by ~84-77=7~ seconds.");
ask("One exception is enough",runner+"Which pair of consecutive trials disproves the claim that the runner improved on every trial? Enter the trial numbers in time order.",series,[1,5,6,0],[5,6],
  "A lower time represents an improvement.","The times fall down to 82 s on trial five.","The rise from 82 s to 84 s on trials 5 and 6 breaks the pattern.","ordered");
const orders="A workshop receives 80, 94, 100, 120, 105 and 90 orders over six weeks. ";
ask("A positive headline",orders+"Find the percentage increase from week 1 to week 6.",series,[2,1,6,0],12.5,
  "Use the opening week as the base.","The increase is 10 orders.","Divide by 80 and multiply by 100 to obtain 12.5%.");
ask("A negative headline",orders+"Find the percentage decrease from week 4 to week 6. Explain how the two reports can agree.",series,[2,4,6,0],25,
  "The new baseline is 120 orders.","The fall is ~120-90=30~ orders. This is ~30/120=25\\%~.","Orders rose across the full period and fell from the peak. Different starting weeks produce different comparisons.");
ask("Choose a baseline", "A chart shows counts 105 and 90 using a baseline of 75. Find the apparent percentage decrease in bar height and the actual decrease as a fraction of the original count.",bars,[105,90,75,0],[50,"1/7"],
  "Compare 15 with the original bar height and with the original count.","The bar height falls from 30 to 15. This gives an apparent decrease of 50%.","The actual decrease is ~15/105=1/7~. Restore a zero baseline for proportional bar heights.","ordered");

section("Compare like with like","lower-0862-s9-compare-and-question",10,[30,31,33,35,37],
  "Look at the sampling method and the mix of groups before trusting an overall comparison. Different proportions of high-risk and low-risk groups can reverse an ordering. Use the same proportions to test how much of the difference is explained by the mix.",
  ["A weighted rate","Suppose a sample is 70% newer vehicles and 30% older ones. Their respective repair rates are 10% and 40%. The combined rate is ~0.7(10)+0.3(40)=19~ percent. An unweighted average would assume equal numbers."]);
const books="Six books, ordered by page count, have 86, 94, 120, 180, 210 and 270 pages. ";
ask("The first three books",books+"Compare the mean of the first three with the mean of all six. Give both page counts in that order.",series,[3,1,3,0],[100,160],
  "Find the two totals before dividing.","The first three have 300 pages in total. All six have 960.","The means are 100 and 160 pages. Selecting the shortest books understates the mean.","ordered");
ask("What can the books show?",books+"A post claims books have become longer every year. What is the central problem with this claim?",series,[3,1,6,0],"The books were sorted by length, with no publication dates",
  "Check what the horizontal positions mean.","Position means rank by length. There are no years on this axis.","Sorting produces an upward sequence by construction. A time trend requires publication dates and a suitable sample.",["The sample has an even number of entries","The books were sorted by length, with no publication dates","The mean exceeds 100","The shortest book has two digits in its page count"]);
const fleet="Each fleet has 100 cars. Fleet A has 20 newer cars and 80 older cars. Fleet B has 80 newer and 20 older. Repair rates for newer and older cars are 10% and 30% in A, 15% and 35% in B. ";
ask("Fleet A · Count repairs",fleet+"How many cars in A need repairs?",mix,[20,80,0],26,
  "Apply each rate to its own age group.","Two newer cars and 24 older cars need repairs.","Fleet A has ~2+24=26~ repairs.");
ask("Fleet B · Count repairs",fleet+"How many cars in B need repairs?",mix,[20,80,0],19,
  "The newer group is larger in B.","In B the figures are ~0.15(80)=12~ and ~0.35(20)=7~.","The total is 19 cars.");
ask("Compare the totals",fleet+"By how many percentage points does A’s overall rate exceed B’s?",mix,[20,80,0],7,
  "Both fleets contain exactly 100 cars.","The combined figures are 26 repairs in A and 19 in B.","The rates differ by ~26-19=7~ percentage points.");
ask("Look inside each group",fleet+"Which fleet has the lower repair rate for newer cars and also for older cars?",mix,[20,80,1],"Fleet A",
  "Compare rates for the same age first.","Among newer cars, 10% is lower than 15%. Among older cars, 30% is lower than 35%.","Fleet A has the lower rate within both age groups. Its overall rate is higher because it has many more older cars.",["Fleet A","Fleet B","Equal in both","A for newer and B for older"]);
ask("Use a common mix",fleet+"Apply each fleet’s age-specific rates to a common mix of half newer and half older cars. Give the two expected repair percentages, A first.",mix,[50,50,0],[20,25],
  "Equal weighting is appropriate for this new comparison.","The A rate becomes ~(10+30)/2=20~ percent.","For B it becomes ~(15+35)/2=25~ percent. With the same age split, A has the lower rate.","ordered");
ask("Test another matched pair",fleet+"If both fleets instead have 20% newer cars, what is the difference in percentage points, B minus A? Predict whether a different common split changes this difference.",mix,[20,20,0],5,
  "Compare the two within-age differences.","A gives 26%. B gives ~0.2(15)+0.8(35)=31~ percent.","The gap is 5 percentage points. Both within-age gaps are 5, so any common weighting gives the same difference.");

section("Exit check",reader,6,[38,39,40],
  "Question the scale, find the right denominator and replace a guarantee with a claim supported by the observations.");
ask("Exit · Restore the scale","Two bars represent 60 and 75 visits. The axis begins at 55. Find the second-to-first ratio of visible heights and then the ratio of actual counts.",bars,[60,75,55,0],[4,1.25],
  "Visible heights start at the baseline.","The heights are 5 and 20. Their ratio is 4.","The actual count ratio is ~75/60=1.25~.","ordered");
ask("Exit · Weight by replies","In a trial, 9 of 12 people in A and 15 of 28 in B choose a new design. What percentage choose it across the entire sample?",poll,[9,3,15,13,0,0],60,
  "Add people before converting to a percentage.","There are 24 supporters among 40 respondents.","The pooled share is ~24/40=60\\%~.");
ask("Exit · A fair summary","Weekly orders are 80, 94, 100, 120, 105 and 90. Which statement is supported without a forecast or a claim about cause?",series,[2,1,6,0],"Orders peaked in week 4 and ended above week 1",
  "Locate the largest observation and compare the endpoints.","The maximum is 120 in week 4. The last value is 90 and the first is 80.","The rise to a peak and the final comparison are observed. Neither identifies a cause or guarantees the next value.",["Orders must fall again","A new advert caused the peak","Orders peaked in week 4 and ended above week 1","Orders rose every week"]);

export const graphNews9Deck=assemble(lowerLessons[201],groups,cards,{model:bars,seed:[100,120,90,0]},{
  hook:"The same sales figures appear under two headlines. One says sales tripled and one reports a 20% rise. Can you explain where each came from?",
  objective:"Interpret graphs and survey evidence, challenge misleading comparisons and improve a display or a statistical claim.",
  success:"I can check the baseline, denominator and selection, report a limitation and compare groups with a shared age mix.",
  codes:"9Ss.05 · 9Ss.01 · 9Ss.02 · 9Ss.04",
  homework:"Use the anonymous travel pilot or repeat it with two voluntary groups. Produce a frequency table and a percentage chart with clear labels and sample sizes. Write a supported headline, a limitation and one change for a fairer follow-up. Ask a partner to challenge your conclusion and revise it.",
  examples,notes:[
    ["Scale","Bar lengths compare values fairly when the scale begins at zero."],
    ["Area","If symbol area encodes count, a factor of four in count needs a factor of two in diameter."],
    ["Sample size","Pool counts before calculating a combined proportion."],
    ["Selection","Check who or what is missing. Compare like groups and like time periods."],
    ["Evidence","Separate observed patterns, possible explanations and forecasts."]
  ]
});
