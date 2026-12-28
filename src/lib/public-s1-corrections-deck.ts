import {advancedLessons} from "./public-advanced-lessons";
import type {S1CorrectionsModel} from "./public-s1-corrections-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1CorrectionsModel>();
const replace="s1ReplaceEntry",edit="s1CountEdit",reverse="s1MissingEntry",pair="s1PairConstraint",cap="s1VarianceCap";
const start=(...v:number[])=>[...v,0];


section("Correct one entry",undefined,9,[1,3,5],
  "Keep a count n, a sum ~S=\\sum x~ and a square-sum ~T=\\sum x^2~. Replacing an incorrect reading a by b leaves n alone. The new totals are ~S-a+b~ and ~T-a^2+b^2~. Use population variance ~T/n-(S/n)^2~ with the updated totals.",
  ["One wrong digit","A list of five scores has sum 35 and square-sum 295. A 9 should be 4. The corrected sum is ~35-9+4=30~ and the square-sum is ~295-81+16=230~. The new mean is 6 and the variance is ~230/5-36=10~."]);
ask("Repair the last entry","The log shows 2, 4, 6, 8. The final 8 should be 12. Give the corrected sum and square-sum, in order.",
  replace,start(12,1,4),[24,200],"Remove the square of 8 and insert the square of 12.",
  "The recorded totals are ~S=20~ and ~T=4+16+36+64=120~.",
  "The new totals are ~20-8+12=24~ and ~120-64+144=200~. Only one record changes.","ordered");
ask("Recompute both statistics","Four readings originally had sum 20 and square-sum 120. A reading of 8 is corrected to 12. Give the new mean and variance in order.",
  replace,start(12,1,4),[6,14],"Update the moments before calculating the variance.",
  "The new totals are ~20+4=24~ and ~120+144-64=200~. The count remains 4.",
  "The mean is ~24/4=6~. The variance is ~200/4-6^2=14~.","ordered");
ask("Separate two squares","A reading falls from 7 to 3 after a correction. Find the signed change in the square-sum, using new minus old.",
  replace,start(3,2,3),-40,"Factor the difference of squares.",
  "The old contribution was 49 and the new one is 9.",
  "The change is ~9-49=-40~. Equivalently, ~(3-7)(3+7)=-40~. Squaring the change of −4 would give 16.");
ask("A change of sign","Ten temperature readings have mean 2 and variance 9. One recorded temperature of 5 should have been −5. Find the corrected variance.",
  replace,start(0,2,2),12,"The squared value is unchanged but the sum decreases.",
  "The sum is ~10(2)=20~ and the square-sum is ~10(9+4)=130~. The correction reduces the sum by 10 and leaves 130 unchanged.",
  "The corrected mean is 1. The variance is ~130/10-1^2=12~.");
ask("What stays fixed?","A list of at least two real numbers has one entry replaced by a different value. Which statements must hold? Select all that apply.",
  replace,start(6,3,1),"The count is unchanged.|The mean changes.","A replacement changes one contribution to the sum.",
  "There is still one entry in the edited position. The sum changes by a non-zero amount, so the mean changes.",
  "Replacing 3 by −3 leaves the square-sum fixed. Replacing 1 by 3 in the pair 1, 2 leaves the variance fixed. Neither statistic has to change.",
  ["The count is unchanged.","The mean changes.","The square-sum changes.","The variance changes."]);

section("Add or remove a record",undefined,10,[6,7,8,10],
  "Appending x adds ~1,x,x^2~ to the three totals. Deleting x subtracts the same amounts. If a reading appears twice in error, remove just the surplus copy. A reading equal to the existing mean contributes no new squared deviation, but the denominator changes.",
  ["A duplicate trip","The journey times 4, 6, 6, 10 include a repeated log of one trip. Delete one 6. The sum falls from 26 to 20, the square-sum from 188 to 152 and the count from 4 to 3. The corrected mean is ~20/3~ minutes."]);
ask("Append a central value","Start with 2, 4, 6, 8. Append 5. Find the mean and variance of the five observations, in order.",
  edit,start(5,1,0),[5,4],"The old mean is 5 and the added deviation is zero.",
  "The old squared deviations sum to ~9+1+1+9=20~. The new mean is ~25/5=5~.",
  "The extra deviation contributes zero. The population variance is now ~20/5=4~, down from 5.","ordered");
ask("Delete one duplicate","The list 1, 5, 7, 7, 7 contains one surplus copy of 7. Find the corrected count and square-sum in order.",
  edit,start(7,2,1),[4,124],"Two copies of 7 are genuine.",
  "The recorded square-sum is ~1+25+3(49)=173~.",
  "Delete one copy. The count is 4 and the square-sum is ~173-49=124~.","ordered");
ask("A record from another run","Five measurements have sum 48 and square-sum 552. One value of 16 belongs to another experiment. Give the mean and variance of the remaining measurements, in order.",
  edit,start(16,3,1),[8,10],"Subtract 16 from the sum and 256 from the square-sum.",
  "The remaining four observations have ~S=48-16=32~ and ~T=552-256=296~.",
  "The mean is 8. The variance is ~296/4-8^2=74-64=10~.","ordered");
ask("A zero still counts","Four readings have mean 5 and variance 6. Append one zero. Find the new variance.",
  edit,start(0,2,0),8.8,"The totals are unchanged. Both denominators change.",
  "Initially ~S=4(5)=20~ and ~T=4(6+25)=124~. The new count is five.",
  "The mean becomes ~20/5=4~. The variance is ~124/5-16=8.8~.");
ask("Reverse the deletion","After a faulty extra 8 has been deleted, the four genuine observations have mean 5 and variance 5. Find the original five-record sum and square-sum in order.",
  edit,start(8,1,1),[28,184],"Undo the deletion by adding the reading back.",
  "The four valid records have sum ~4(5)=20~ and square-sum ~4(5+25)=120~.",
  "Restoring the extra reading gives ~20+8=28~ and ~120+64=184~.","ordered");

section("Recover a missing reading",undefined,10,[11,12,13,15],
  "A mean determines a total only when the count is known. Specify whether a value was missing, entered wrongly or included twice. Use a second condition as an independent check. Keep the sign when solving with a square-sum.",
  ["The excluded reading","Six readings average 11. Five of them average 12. The missing value is ~6(11)-5(12)=6~. Its contribution to the square-sum must be 36. A claimed difference of 30 in the two square-sums would contradict the means."]);
ask("Meet the target mean","A fifth reading joins 2, 4, 6 and 8. The new mean is 6. What is the fifth reading?",
  reverse,start(10,1,30),10,"Use a total of five times the required mean.",
  "The required sum is ~5(6)=30~. The four known readings total 20.",
  "The extra reading is ~30-20=10~. Check that ~30/5=6~.");
ask("A deleted value","Before a deletion, five readings had mean 7.6. Afterwards four remained with mean 8. Find the deleted value.",
  reverse,start(6,3,38),6,"Subtract the surviving total from the earlier total.",
  "The earlier sum is ~5(7.6)=38~. The four survivors total ~4(8)=32~.",
  "The excluded record must be ~38-32=6~. Its removal raises the mean because it was below 7.6.");
ask("What was typed?","A data set of twelve items has a recorded mean of 13.5. Correcting one entry to 9 reduces the mean to 12.75. Find the incorrect entry.",
  replace,start(9,3,4),18,"The total falls by twelve times the fall in the mean.",
  "The change in the sum is ~12(12.75-13.5)=-9~.",
  "If the old entry was a, then ~9-a=-9~. This gives ~a=18~. The sum falls from 162 to 153.");
ask("Choose the correct sign","Five readings have sum 14 and square-sum 160. The four known readings are 1, 5, 7, 7. Find the missing reading.",
  reverse,start(-6,2,14),-6,"A square-sum gives a magnitude. The first moment gives the sign.",
  "The four known squares sum to 124. The missing square is ~160-124=36~, so the reading could be 6 or −6 from this condition alone.",
  "The known readings total 20. The missing value is ~14-20=-6~, consistent with the square-sum.");
ask("Check two reports","The values 2, 4, 6, 8 and one more reading are reported to have mean 6 and square-sum 218. Which conclusion is justified?",
  reverse,start(10,1,30),"No reading satisfies both reports.","Use the mean first, then check the other total.",
  "The mean requires an extra value of ~5(6)-20=10~.",
  "Its square would bring the square-sum to ~120+100=220~. The claimed 218 cannot hold at the same time.",
  ["The reading is 10 and both reports hold.","Either sign of 10 works.","No reading satisfies both reports."]);

section("Find two missing entries",undefined,12,[16,17,18],
  "Suppose two missing values p and q have sum s and square-sum t after the known contributions are removed. Then ~(p-q)^2=2t-s^2~. A negative result is impossible for real data. Otherwise let ~d=\\sqrt{2t-s^2}~. The two values in increasing order are ~(s-d)/2~ and ~(s+d)/2~.",
  ["A pair from two totals","The missing entries sum to 18 and their squares sum to 180. The squared gap is ~360-324=36~. The gap is 6. The entries are ~(18-6)/2=6~ and ~(18+6)/2=12~. Their squares give ~36+144=180~."]);
ask("Fix the sum and vary the gap","Two readings sum to 10 and their squares sum to 68. Give the readings in increasing order.",
  pair,start(2,1,3),[2,8],"Find the distance between the readings first.",
  "The squared difference is ~2(68)-10^2=36~. The distance is 6.",
  "The readings are ~(10-6)/2=2~ and ~(10+6)/2=8~. They sum to 10 and ~4+64=68~.","ordered");
ask("Recover two from a full list","Five observations have mean 6 and variance 8. Three of them are 4, 6 and 8. Find the other two in increasing order.",
  pair,start(2,2,4),[2,10],"Reconstruct the two full totals before removing the known records.",
  "The full totals are ~S=30~ and ~T=5(8+36)=220~. Remove 18 and ~16+36+64=116~ to leave sum 12 and square-sum 104.",
  "The squared gap is ~208-144=64~. The missing readings are ~(12-8)/2=2~ and ~(12+8)/2=10~.","ordered");
ask("Test feasibility","Two real observations are said to sum to 16. Which square-sums are possible? Select all that apply.",
  pair,start(8,3,0),"128|130|160","For a fixed sum, equal readings give the smallest square-sum.",
  "The squared gap is ~2t-256~. It is non-negative exactly when ~t\\ge128~.",
  "The pairs 8 and 8, 7 and 9, and 4 and 12 give 128, 130 and 160 respectively. The total 126 would give a negative squared gap.",
  ["126","128","130","160"]);
ask("Opposite signs","Two deviations sum to 10 and their squares sum to 178. Give the smaller and larger deviation in order.",
  pair,start(13,1,8),[-3,13],"The gap may exceed the sum.",
  "The squared gap is ~356-100=256~. Hence the gap is 16.",
  "The values are ~(10-16)/2=-3~ and ~(10+16)/2=13~. Their squares add to ~9+169=178~.","ordered");
ask("Recover the product","Two readings have sum 12 and square-sum 90. Find their product without first solving for each reading.",
  pair,start(3,2,3),27,"Expand the square of the sum.",
  "From ~(p+q)^2=p^2+q^2+2pq~, we obtain ~144=90+2pq~.",
  "So ~pq=54/2=27~. A check is provided by the pair 3 and 9.");

section("Bound the variance",undefined,12,[21,22,24,26],
  "Four observations have mean m and variance V. Append a real value x. The new variance is ~(4(V+m^2)+x^2)/5-((4m+x)/5)^2~. Expanding and completing the square gives ~4V/5+4(x-m)^2/25~. This form shows the minimum, the symmetry and any allowed interval.",
  ["Window for one more reading","Four readings have mean 10 and variance 5. The new variance is ~4+4(x-10)^2/25~. To keep it at most 8, require ~(x-10)^2\\le25~. The allowed readings run from 5 to 15 inclusive."]);
ask("Minimum spread","Append a real number x to 2, 4, 6, 8. Give the value of x that minimises variance and the resulting minimum variance, in that order.",
  cap,start(5,1,4),[5,4],"Write the variance as a constant plus a non-negative square.",
  "The four readings have mean 5 and variance 5. The new variance is ~4+4(x-5)^2/25~.",
  "The square vanishes only when ~x=5~. The minimum is then 4.","ordered");
ask("Include the endpoints","A real x is appended to 2, 4, 6 and 8. Give the lower and upper endpoints, in order, of the interval for which the new variance is at most 8.",
  cap,start(10,1,8),[0,10],"Translate the upper bound into a distance from 5.",
  "Use ~4+4(x-5)^2/25\\le8~. Subtract 4 and multiply by ~25/4~ to obtain ~(x-5)^2\\le25~.",
  "Hence ~-5\\le x-5\\le5~, so ~0\\le x\\le10~. Equality holds at both endpoints.","ordered");
ask("A strict integer limit","The four values 2, 4, 6, 8 receive one extra integer x. How many integers make the new SD strictly less than 3?",
  cap,start(10,1,9),11,"Square the SD limit before comparing it with variance.",
  "We need ~4+4(x-5)^2/25<9~, giving ~(x-5)^2<31.25~.",
  "The integer distance from 5 can be at most 5. All integers from 0 to 10 work, giving 11 values.");
ask("Equal spread on both sides","The data 4, 6, 10, 12 are joined by x. One choice, ~x=3~, produces a certain variance. Find the other value of x that gives exactly the same variance.",
  cap,start(3,3,12),13,"Reflect the new observation about the old mean.",
  "The old mean is 8 and the old variance is 10. The new variance is ~8+4(x-8)^2/25~.",
  "The choice 3 lies five below 8. The other point is ~8+5=13~. Both give variance 12.");
ask("A limit below the vertex","Four readings have mean 8 and variance 10. Which description fits the real values you can append to achieve variance at most 7?",
  cap,start(8,3,7),"There are no such values.","Check the minimum before taking a square root.",
  "The new variance is ~8+4(x-8)^2/25~.",
  "Its minimum is 8, already greater than 7. Even adding the mean cannot achieve that limit.",
  ["Only 8 works.","Every number from 7 to 9 works.","There are no such values."]);
ask("Recover the old spread","An extra observation equal to the mean is added to a set of four. The five values have variance 4.8. Find the variance of the original four.",
  cap,start(5,2,5),6,"The sum of squared deviations is unchanged.",
  "Since the new observation is the mean, the new variance is ~4V/5~.",
  "Solve ~4V/5=4.8~. The original variance is ~5(4.8)/4=6~.");
ask("Find both boundary values","Four observations have mean 5 and variance 6. A fifth observation x gives a population variance of 6.24. Give both possible values of x in increasing order.",
  cap,start(2,2,6),[2,8],"Subtract the smallest variance before isolating the square.",
  "Solve ~4.8+4(x-5)^2/25=6.24~. This gives ~(x-5)^2=1.44(25/4)=9~.",
  "Taking both signs gives ~x=5-3=2~ or ~x=5+3=8~.","ordered");

section("Verify the repaired record",undefined,7,[28,29,30],
  "Start from the recorded summary and list each edit. Check the final count, the sum and the square-sum against the corrected records. If solving backwards, restore every condition, including signs, order and interval boundaries.",
  ["Delete then correct","The log 1, 3, 5, 5 has an extra 5 and a 1 that should be 4. Remove one 5 and replace 1 with 4. The records are 4, 3, 5, with sum 12 and square-sum 50. The variance is ~50/3-16=2/3~."]);
ask("Two edits in sequence","The readings 2, 4, 6, 8, 8 contain one surplus 8. Also, 2 should be 6. Give the corrected mean and variance in order.",
  replace,start(6,1,1),[6,2],"Delete once, then make one replacement.",
  "Remove the extra 8. The remaining totals are 20 and 120. Replacing 2 by 6 changes these to ~20-2+6=24~ and ~120-4+36=152~.",
  "There are four readings. The mean is ~24/4=6~ and the variance is ~152/4-36=2~.","ordered");
ask("Two missing scores","Six scores have sum 48 and square-sum 434. The known scores are 4, 8, 8 and 12. Give the other two in increasing order.",
  pair,start(5,3,3),[5,11],"Remove the contributions of the four listed scores.",
  "The known sum is 32. The known square-sum is ~16+64+64+144=288~. The other pair must have sum 16 and square-sum 146.",
  "The squared gap is ~292-256=36~. The scores are ~(16-6)/2=5~ and ~(16+6)/2=11~. Their squares give ~25+121=146~.","ordered");
ask("A strict upper bound","Append one integer x to 4, 6, 10, 12. The new variance must be strictly less than 12. Give the least and greatest allowed integers, in order.",
  cap,start(12,3,12),[4,12],"Equality is excluded. Check the nearest integers on both sides.",
  "The old mean is 8 and variance is 10. Solve ~8+4(x-8)^2/25<12~, giving ~(x-8)^2<25~.",
  "Thus ~3<x<13~. The first allowed integer is 4 and the last is 12. Both give ~8+64/25=10.56~.","ordered");

export const s1CorrectionsDeck=assemble(advancedLessons.find(l=>l.id==="s1Corrections")!,groups,cards,{model:replace,seed:start(12,1,4)},{
  hook:"How can a change leave every squared reading unchanged and still alter the standard deviation?",
  objective:"Correct both moments, recover one or two missing readings and solve an exact variance constraint.",
  success:"I can distinguish a replacement from an insertion, check a pair against both totals and explain which boundary values work.",
  codes:"9709 S1 · 5.1 Representation of data · Corrections and reverse problems",
  homework:"A list of five readings has sum 34 and square-sum 284. An 8 should be 4. Find the corrected mean and variance. Separately, two missing readings have sum 14 and square-sum 116. Find them. Finally append a real x to 2, 4, 6, 8 and find the full interval giving variance at most 5.",
  examples,notes:[
    ["Replace","Preserve the count. Subtract the old square and add the new square."],
    ["Add or remove","Update the count and both totals together."],
    ["One unknown","Use the mean to restore the sum. Check the square-sum separately."],
    ["Two unknowns","Twice the square-sum minus the squared sum gives the squared distance."],
    ["Variance limits","Complete the square, check the minimum and respect strict endpoints."]
  ]
});
