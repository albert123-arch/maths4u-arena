import {advancedLessons} from "./public-advanced-lessons";
import type {FSChiMergingModel} from "./public-fs-combining-rows-and-columns-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSChiMergingModel>();
const score="fsJoinScores",age="fsJoinAges",both="fsTwoMerges",staff="fsMeaningfulMerge",branch="fsNewRows";
const start=(...v:number[])=>[...v,0];

section("Inspect expected counts across a column",undefined,10,[1,2,4],
  "For an independence test, calculate every expected cell from its row total times its column total divided by the grand total. If any expectation is below five, combine meaningful complete categories. Joining two columns changes the classification for every row. Recalculate the margins, expected counts and degrees of freedom before testing.",
  ["Visitor ratings","At branches A and B, 50 independent visitors each give a low, middle or high rating. The rows are 34, 14, 2 and 26, 18, 6. The high column totals eight, giving two expectations of four. Combine middle and high at both branches. The observed rows become 34, 16 and 26, 24. Each expected row is 30, 20. The grouped test now compares low ratings with all other ratings."]);
ask("Identify the small expectations","A table has branch totals 50 and 50. The low, middle and high column totals are 60, 32 and 8. How many of the six expected counts under independence are below five?",
  score,start(2,0),2,"Each branch receives half of every column total under independence.",
  "The expected counts in either row are 30, 16 and 4.",
  "Only the last expected count is too small in each row. There are two such cells.");
ask("Keep one definition for both branches","A high-rating cell has expected frequency four. The agreed comparison is low against middle or high. What change is needed?",
  score,start(2,0),"Join middle and high in every row","Think about the definition of a column.",
  "Each row must classify observations with the same column definitions.",
  "Combine both rating columns through the full table, including rows whose observed high counts look large.",
  ["Move just the smallest observation","Join middle and high in every row","Delete high ratings","Replace every small count with five"]);
ask("Rebuild the observed column","For low, middle and high ratings the two branch rows are 34, 14, 2 and 26, 18, 6. After joining middle and high, enter the observed counts of the new column for A and B in order.",
  score,start(2,1),[16,24],"Add entries horizontally within their own row.",
  "At A the two rating counts total ~14+2=16~.",
  "At B the matching sum is ~18+6=24~. The full column contains 40 ratings.","ordered");
ask("Calculate a new expected count","After a rating merger, branch A has 50 of the 100 visitors. The middle-or-high column contains 40 visitors. Calculate the expected count for branch A in that column.",
  score,start(2,1),20,"Use the new column total.",
  "Under independence branch A receives half of the 40 visitors.",
  "The expectation is ~50(40)/100=20~.");
ask("Vary the split inside a category","The high counts at A and B change from 2 and 6 to 7 and 1. The corresponding middle counts change from 14 and 18 to 9 and 23. Low counts stay fixed. How much does the grouped statistic change when middle and high form one column?",
  score,start(7,1),0,"Compare the two combined columns.",
  "The new sums are ~9+7=16~ and ~23+1=24~, the same as the original sums.",
  "All grouped observations and expectations are unchanged, so the change in the statistic is zero.");

section("Merge whole rows in an ordered variable",undefined,10,[6,7,9,10],
  "If an ordered age or score band has small expectations, consider a neighbouring band with a clear combined meaning. Join the two rows in every column. A merger changes the row totals but preserves all column totals and the grand total.",
  ["Age and visit time","For ages 10–14, 15–19 and 20 or over, day and evening counts are 6, 2 then 23, 9 then 43, 37. The first row expects 4.8 and 3.2. Combine the two younger age bands to obtain 29, 11 against expectations 24, 16. The other row expects 48, 32. The statistic is ~25(1/24+1/16+1/48+1/32)=125/32~. This exceeds 3.841 on row 1. There is evidence at 5% of association between the revised age groups and visit time."]);
ask("Check the youngest age band","Among 120 visitors, 72 visit by day and 48 in the evening. Eight are in the youngest group. Give that group's expected counts by day and evening in order.",
  age,start(5,0),[4.8,3.2],"Apply the overall time proportions to the group of eight.",
  "The expected day count is ~8(72)/120=4.8~.",
  "The evening expectation is ~8(48)/120=3.2~. Both are below five.","ordered");
ask("Combine both times","The 10–14 age band has six day and two evening visits. The 15–19 band has 23 day and nine evening visits. Enter the observed day and evening counts for ages 10–19 in order.",
  age,start(5,1),[29,11],"Keep day and evening in separate columns.",
  "The combined day count is ~6+23=29~.",
  "The evening count is ~2+9=11~, giving 40 visitors in the merged band.","ordered");
ask("Predict a remaining frequency","The merged table contains 40 younger and 80 older visitors. Of all 120, there are 48 evening visitors. Find the expected older evening count.",
  age,start(5,1),32,"The older row contains two thirds of all people.",
  "The expected evening proportion is ~48/120=0.4~.",
  "The older group's expectation is ~80(0.4)=32~.");
ask("Calculate after an age merger","Grouped day and evening counts are 29, 11 for younger visitors and 43, 37 for older visitors. The expected rows are 24, 16 and 48, 32. Calculate the exact statistic.",
  age,start(5,1),"125/32","All four differences have the same magnitude.",
  "The deviations are 5, −5, −5 and 5. Their squares are 25.",
  "The reciprocal sum is ~1/24+1/16+1/48+1/32=5/32~. The statistic is ~125/32~.");
ask("Avoid the original reference row","Three age rows and two visit-time columns become two rows and two columns after grouping. The statistic is 3.906. The 5% cuts on rows 1 and 2 are 3.841 and 5.991. What follows?",
  age,start(5,1),"Reject independence for the grouped ages at 5%","Use the dimensions that produced the statistic.",
  "The final reference row is ~(2-1)(2-1)=1~.",
  "Since 3.906 exceeds 3.841 there is evidence of association for these grouped ages.",
  ["Do not reject because 3.906 is below 5.991","The survey proves that age causes the visit time","Reject independence for the grouped ages at 5%","Use row 3"]);

section("Check again after the first merger",undefined,11,[11,12,14,15],
  "Sometimes neither a row merger alone nor a column merger alone is enough. Recalculate every expected count after each step. If both variables need grouping, each final intersection contains all original cells that belong to its new row and column.",
  ["Household transport","Rows count bikes and columns count scooters, in categories 0, 1 and at least 2. For 120 households both sets of margins are 8, 52, 60. The first row and column each contain three expectations below five. They share a corner, giving five distinct failures. Join the first two rows. The first column still has two expectations of four. Join the first two columns too. Each final row and column totals 60, giving four expectations of 30."]);
ask("Count distinct failures","A three-by-three table has both sets of margins 8, 52 and 60 with grand total 120. Count the expected cells below five.",
  both,start(4,0),5,"Find the expectations in the first row and first column.",
  "Even their largest expectation is ~8(60)/120=4~. All other cells have expectation at least ~52^2/120~.",
  "The upper left corner was counted twice, so the total is ~3+3-1=5~.");
ask("Check a partial repair","After joining the first two rows, both row totals are 60 and the first column contains eight of the 120 observations. Give the two new expectations in the first column from top to bottom.",
  both,start(4,1),[4,4],"Only the row dimension has changed.",
  "Both rows represent half the sample.",
  "Each expected count is ~60(8)/120=4~. A further change is needed.","ordered");
ask("Combine a corner block","Observed bike-by-scooter counts in the first two rows are 1, 3, 4 and 3, 27, 22. Combine rows 1 and 2 and columns 1 and 2. What count appears at the new upper left?",
  both,start(4,2),34,"The new corner covers four original cells.",
  "The first two cells of the first row total four. The corresponding cells of the second total 30.",
  "Their combined count is ~4+30=34~. The third column remains separate.");
ask("Rebuild both dimensions","The original rows are 1, 3, 4 then 3, 27, 22 then 4, 22, 34. Join the first two rows and first two columns. Give the four entries in order, across the top row then the bottom row.",
  both,start(4,2),[34,26,26,34],"Make the row sums before adding the columns.",
  "The merged upper row before the column change is 4, 30, 26. The lower row is 4, 22, 34.",
  "Join the first two entries in each. The resulting rows are 34, 26 and 26, 34.","ordered");
ask("Update the reference dimensions","For a three-by-three table give the degrees of freedom after joining two rows and then after also joining two columns, in that order. Give the dimension counts even if the first grouping still has small expectations.",
  both,start(4,2),[2,1],"Track the shape at each stage.",
  "The intermediate shape is two by three, giving ~1(2)=2~.",
  "The final shape is two by two, giving ~1(1)=1~. Only a table meeting the frequency condition can be tested.","ordered");

section("Give the new category a clear meaning",undefined,10,[16,17,19],
  "For named categories there may be no natural ordering. Use the question to decide whether a comparison is meaningful. Define the combined category consistently before inspecting test outcomes. The new hypothesis refers to the grouped variables.",
  ["A booking service","New clients book through the website, desk and phone in counts 25, 13, 2. Returning clients give 25, 27, 8. Only the expected count for new phone bookings is below five. The planned comparison is self-service against staff assistance. Join desk with phone in both rows. The observed rows are 25, 15 and 25, 35. Their expectations are 20, 20 and 30, 30."]);
ask("Choose a defensible classification","A booking study compares self-service with staff assistance. Website bookings are automated. Desk and phone bookings both use staff. Which grouping answers the question?",
  staff,start(5,0),"Join desk and phone in every client group","Use the type of assistance rather than the size of a discrepancy.",
  "Desk and phone bookings share the feature being investigated.",
  "Use the same staff category for new and returning clients and leave the website separate.",
  ["Join website and phone for new clients only","Join desk and phone in every client group","Join the two cells with the largest counts","Delete all phone bookings"]);
ask("Locate the original problem","Forty of 100 clients are new. Ten bookings are by phone. Give the expected number of phone bookings by new clients under independence.",
  staff,start(5,0),4,"Multiply the new-client proportion by all phone bookings.",
  "The new-client proportion is ~40/100~.",
  "The phone expectation is ~10(40/100)=4~, requiring attention.");
ask("Recalculate a staff expectation","There are 40 desk bookings and 10 phone bookings among 100 clients. Of the clients 60 are returning. Find the expected returning-client count in the staff category.",
  staff,start(5,1),30,"Form the column total first.",
  "The new staff-assisted column has ~40+10=50~ bookings.",
  "The expectation is ~60(50)/100=30~.");
ask("Test the grouped service data","The new and returning client rows are 25, 15 and 25, 35. Under independence their expected rows are 20, 20 and 30, 30. Find the statistic.",
  staff,start(5,1),"25/6","Each observed count is five away from expectation.",
  "There are two contributions of ~25/20~ and two of ~25/30~.",
  "Their sum is ~5/2+5/3=25/6~.");
ask("Respect the new question","An independence test finds evidence of association between client status and the choice of website or staff assistance. What remains unanswered by this grouped result?",
  staff,start(5,1),"Whether the desk and phone choices differ by client status within staff bookings","Identify the distinction that was removed.",
  "The grouped test uses only the sum of desk and phone counts within each row.",
  "It cannot isolate how the staff-assisted bookings are split between the two channels.",
  ["Whether the website column was present","Whether staff bookings can be counted","Whether the desk and phone choices differ by client status within staff bookings","Whether the table has two rows"]);

section("Use the final table to report the result",undefined,12,[21,22,24,26],
  "After grouping, verify that all observations remain, every expectation reaches five and the adjusted dimensions leave a positive number of degrees of freedom. Recompute the statistic from the final entries. The old contributions cannot simply be added together to obtain a new contribution.",
  ["First visit or return","At branches A, B and C the first, second and later visit counts are 25, 23, 2 then 15, 29, 6 then 20, 26, 4. Each branch has 50 visitors. Combine second and later visits because all three final-column expectations are four. The new rows are 25, 25 then 15, 35 then 20, 30. Each expected row is 20, 30. The statistic is ~25/6~. On row 2 it is below 5.991, so these data give insufficient evidence of association at 5%."]);
ask("Find the thinnest column","Three branches each survey 50 different visitors. The third-or-later visit column totals 12. Calculate its expected frequency for any one branch under independence.",
  branch,start(5,0),4,"All three branch totals are equal.",
  "Each branch accounts for ~50/150=1/3~ of the sample.",
  "The expected number is ~12/3=4~ at each branch.");
ask("Restore the repeat totals","At branches A, B and C the second and later visit counts are respectively 23 and 2, 29 and 6, 26 and 4. Give the repeat counts in branch order.",
  branch,start(5,1),[25,35,30],"Add within each branch.",
  "The first two sums are ~23+2=25~ and ~29+6=35~.",
  "The last is ~26+4=30~. The combined column total is 90.","ordered");
ask("Check expected margins","The repeat column has total 90 and each of three branches has 50 visitors. Under independence, give one branch's expected first and repeat counts in order.",
  branch,start(5,1),[20,30],"Find the overall proportions of first and repeat visits.",
  "Of 150 visitors, 60 are first-time and 90 repeat.",
  "The expectations for a branch of 50 are ~50(60)/150=20~ and ~50(90)/150=30~.","ordered");
ask("Compare identical statistics","Two grouped tests each give ~25/6~. The first table is two by two and the second is three by two. The 5% critical values for rows 1 and 2 are 3.841 and 5.991. Which test rejects independence?",
  branch,start(5,1),"Only the two-by-two test","The statistics agree but the dimensions differ.",
  "The first table gives row 1 and the second row 2.",
  "The value ~25/6~ lies above 3.841 and below 5.991. Only the first rejects.",
  ["Both tests","Only the three-by-two test","Only the two-by-two test","Neither test"]);
ask("Recalculate a joined contribution","Before grouping a branch has observed counts 23 and 2 against expected counts 26 and 4. Find the single contribution after these columns are joined.",
  branch,start(5,1),"5/6","Square the combined discrepancy.",
  "The merged observed count is 25 and the expected count is 30.",
  "The new contribution is ~(25-30)^2/30=5/6~.");
ask("Reject an outcome-driven rule","Several mergers could be defended for a survey. The analyst tries all of them and keeps only the one that produces rejection. Why is this strategy unreliable?",
  branch,start(6,1),"The chosen analysis depends on which result looks significant","Consider whether the test was planned in advance.",
  "The procedure selects an outcome after looking at several test statistics.",
  "The quoted significance level for one planned table no longer describes this selection procedure.",
  ["Merging is always forbidden","The chosen analysis depends on which result looks significant","No table may have three rows","A larger test statistic proves the chosen grouping is best"]);
ask("Avoid collapsing a whole variable","A table with two rows and three columns has small expected counts. A proposal combines the only two rows into one. How many degrees of freedom would remain for independence?",
  both,start(3,1),0,"Apply the product rule to the proposed shape.",
  "The table would have one row and three columns.",
  "The product ~(1-1)(3-1)=0~. No contrast of row groups remains, so this proposal cannot support the intended test.");

section("Exit check · a complete repair",undefined,7,[28,29,30],
  "Show which categories were joined, identify the new margins and verify every new expectation. The final result should name the revised variables and avoid conclusions about distinctions lost in the merger.",
  ["Checking the household table","After both mergers the two rows are 34, 26 and 26, 34. Each expected count is 30. The statistic is ~4(16/30)=32/15~. This is below the 5% critical value 3.841 on row 1. There is insufficient evidence of association for the revised bike and scooter groups."]);
ask("Exit · group repeat visits","Counts for first, second and later visits are 26, 22, 2 at A, 14, 30, 6 at B and 20, 26, 4 at C. Combine the last two columns. Give the three repeat frequencies in order.",
  branch,start(6,1),[24,36,30],"Keep the first column separate.",
  "The first two combined counts are ~22+2=24~ and ~30+6=36~.",
  "The final count is ~26+4=30~. The column total is 90.","ordered");
ask("Exit · find the statistic","The grouped rows are 26, 24 then 14, 36 then 20, 30. Each expected row is 20, 30. Calculate the statistic.",
  branch,start(6,1),6,"The third row makes no contribution.",
  "Four cells have differences of magnitude six.",
  "Add ~2(36/20+36/30)=2(1.8+1.2)=6~.");
ask("Exit · report a close result","The grouped three-by-two table for branch and first or repeat visit gives a statistic of exactly 6. The 5% upper value on row 2 is 5.991. What is the decision?",
  branch,start(6,1),"There is evidence of association between branch and first or repeat status","Compare before rounding the critical value.",
  "The final dimensions give two degrees of freedom. Six is just above 5.991.",
  "Reject independence at 5%. The grouped test does not distinguish a second visit from a later one.",
  ["Do not reject because both values round to six","There is evidence of association between branch and first or repeat status","The branch causes a second visit","The original three-by-three row must be used"]);

export const fsChiMergingDeck=assemble(advancedLessons.find(l=>l.id==="fsChiMerging")!,groups,cards,{model:score,seed:start(2,0)},{
  hook:"One branch has only two high ratings and the other has six. Why might both cells need the same repair?",
  objective:"Combine complete rows and columns, preserve every observation and test the association between the resulting categories.",
  success:"I can justify a grouping, recompute the expected table, check it again and state exactly what the new test answers.",
  codes:"9231 Further Probability & Statistics · 4.3 Chi-squared tests · Combining categories in a table",
  homework:"A travel survey records 0, 1 or at least 2 transfers. Morning counts are 28, 19, 3 and afternoon counts are 22, 23, 5. Check the original expectations. Join the columns for travellers who transfer and calculate the revised statistic. Use the upper 5% value 3.841 on row 1 and interpret the result for time and transfer status.",
  examples,notes:[
    ["Trigger","Inspect expected cells before making a decision about grouping."],
    ["Meaning","Use a common category definition throughout the table."],
    ["Margins","Check the grand total and rebuild every affected expected count."],
    ["Dimensions","Use the row and column counts after all changes."],
    ["Interpretation","Explain only the association that the grouped table can test."]
  ]
});
