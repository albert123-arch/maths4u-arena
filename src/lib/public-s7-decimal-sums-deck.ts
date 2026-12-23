import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-calculating-decimals";

section("Choose a method",reader,6,[1,2,4],"Estimate by rounding the numbers first. Then decide whether to split a number, adjust a nearby whole number or use aligned columns. Compare with the estimate before checking.",
  ["Nearly a whole number","For ~6.53+1.98~ start with about ~7+2=9~. Add exactly 2 to 6.53 and undo the extra 0.02. The answer 8.51 is close to 9."]);
ask("Pick a helpful adjustment","Which calculation is equal to ~8.71+3.99~ and uses a whole-number jump?","s7Adjust",[871,399,0,0],"8.71 + 4 − 0.01",
  "What is the difference between the second number and 4?","Replacing 3.99 with 4 adds one hundredth too much.","Subtract 0.01 from 12.71. The answer 12.70 is close to the estimate of 13.",["8.71 + 4 + 0.01","8.71 + 4 − 0.01","8.71 + 4 − 0.1"]);
ask("Build from parts","Work out ~15.63+2.4~ by adding the whole part of 2.4 first. Enter the intermediate value, then the final answer.","s7DecTotal",[1563,2,24,1,0,0],[17.63,18.03],
  "Split 2.4 into 2 and 0.40.","Adding 2 gives 17.63. Adding another 40 hundredths gives 18.03.","The estimate ~16+2=18~ is very close.","ordered");
ask("Keep the first reading exact","Calculate ~9.37+5.98~. Give the result after adding 6, then the corrected sum.","s7Adjust",[937,598,0,0],[15.37,15.35],
  "How much too much is 6?","Adding 6 gives 15.37. This is 0.02 too high.","Subtract 0.02 to give 15.35. The result lies just below 15.37.","ordered");
ask("Subtract almost five","For ~11.24-4.97~, give the result of subtracting 5, then the corrected answer.","s7Adjust",[1124,497,1,0],[6.24,6.27],
  "Subtracting too much leaves a result that is too small.","Subtract 5 to reach 6.24. The extra amount taken was 0.03.","Replace it to give 6.27. Check ~6.27+4.97=11.24~.","ordered");

function column(title:string,task:string,v:number[],answer:number,estimate:string,work:string,check:string){
  ask(title,task,"s7DecTotal",[...v,0],answer,"First estimate "+estimate+". Line up the points, then add zeros in any empty decimal places.",work,check);
}
section("Align before adding",reader,6,[5,8,10],"Draw a column for each place. A blank position to the right of the point may be filled with a zero. Ten units of a place regroup into one of the next place on the left.",
  ["A carry","~2.68+5.7=2.68+5.70~. There are 138 hundredths in the two fractional parts together. This gives 8.38."]);
column("Two tenths readings","Find ~12.6+4.8~.",[126,1,48,1,0],17.4,"13 + 5","~126+48=174~ tenths. Regroup 14 tenths as 1.4.","The answer is 17.4. Subtract 4.8 to recover 12.6.");
column("Hundredths combine","Find the total of 7.45 and 3.38.",[745,2,338,2,0],10.83,"7 + 3","45 hundredths and 38 hundredths make 83 hundredths.","The whole parts give 10. The result is 10.83.");
column("Pair different lengths","Add ~4.9+0.36~.",[49,1,36,2,0],5.26,"5 + 0","4.90 plus 0.36 gives 526 hundredths.","The total 5.26 is a little over five.");
column("Add in thousandths","A tank receives 3.06 litres and then 0.958 litre. Calculate the total added in litres.",[306,2,958,3,0],4.018,"3 + 1",
  "3.060 and 0.958 give ~3060+958=4018~ thousandths.","4.018 litres is only 0.018 above 4 litres.");
column("Keep the internal zero","A strip is lengthened by 6.07 m from 14.8 m. Find the new length in m.",[148,1,607,2,0],20.87,"15 + 6",
  "Make the first length 14.80. Add 6.07 to reach 20.87.","Subtracting 6.07 from 20.87 gives 14.80.");
column("Cross a hundred","Calculate ~98.75+1.46~.",[9875,2,146,2,0],100.21,"99 + 1",
  "With matching places, add 98.75 and 1.46. The decimal parts give 1.21.","The whole parts add to 99. Include the carried unit to get 100.21.");

section("Subtract with exchanges",reader,6,[11,14,16],"Keep the order of a subtraction. Change a whole into ten tenths or a tenth into ten hundredths if needed. Add the difference back to check.",
  ["A tens boundary","~10-0.24~ can be read as ~1000-24~ hundredths. That leaves 976 hundredths or 9.76."]);
column("Use a final zero","Calculate ~9.3-1.54~.",[93,1,154,2,1],7.76,"9 − 2","Write 9.30 first. ~930-154=776~ hundredths.","~7.76+1.54=9.30~.");
column("Same number of places","Find ~6.704-2.359~.",[6704,3,2359,3,1],4.345,"7 − 2","Subtract 2359 from 6704 in thousandths.","~4.345+2.359=6.704~.");
column("A roll of paper","A 20 m roll loses 3.85 m. How many metres remain?",[20,0,385,2,1],16.15,"20 − 4","Express the roll as 20.00 m. Subtract 385 from 2000 hundredths.","The rest is 16.15 m. Together the two lengths give 20 m.");
column("Across two zeros","What is ~8-0.007~?",[8,0,7,3,1],7.993,"8 − 0","Write 8 as 8000 thousandths. Subtract 7 thousandths.","7993 thousandths is 7.993. Adding 0.007 reaches 8.");
column("Two nearly equal values","Find the positive difference between 6.02 and 5.987.",[602,2,5987,3,1],.033,"6 − 6","Compare 6020 and 5987 thousandths. The difference is 33.","0.033 is near zero, and ~5.987+0.033=6.020~.");
column("Subtract in order","Evaluate ~3.2-5.08~.",[32,1,508,2,1],-1.88,"3 − 5","Subtracting the larger value gives a negative result. ~508-320=188~ hundredths.","The result is −1.88. Adding 5.08 to it gives 3.20.");

function repair(title:string,task:string,v:number[],answer:number,why:string,last:string){
  ask(title,task,"s7Adjust",[...v,0],answer,"Keep the first amount. Use a nearby whole number for the second, then correct the jump.",why,last);
}
section("Try the shorter calculation",reader,7,[17,19,21,23],"Choose mental adjustment if the second number is close to an integer. Tell a partner whether the first jump was too far or too short. The sign of the correction depends on the operation.",
  ["Too little removed","To calculate ~14.52-6.03~, subtract 6 to get 8.52. An extra 0.03 still needs to come off, giving 8.49."]);
repair("Near a round ten","Evaluate ~28.42+9.98~ mentally.",[2842,998,0],38.4,"Jump up 10 to 38.42. The jump went 0.02 too far.","Subtract 0.02 to get 38.40.");
repair("Just above eight","Find ~12.37+8.04~ by adjusting.",[1237,804,0],20.41,"Adding 8 gives 20.37. The jump needs 0.04 more.","The exact answer is 20.41.");
repair("Take almost ten","A balance of 26.08 dollars is reduced by 9.95 dollars. What balance remains?",[2608,995,1],16.13,
  "Subtract 10 to reach 16.08. This removed five cents too much.","Put 0.05 back for a balance of 16.13 dollars.");
repair("An extra amount to take","Calculate ~31.2-7.06~ mentally.",[3120,706,1],24.14,"Subtract 7 to get 24.20. Six hundredths still need to come off.","~24.20-0.06=24.14~.");
repair("Change direction","Find ~5.34-5.98~ using a jump of six.",[534,598,1],-.64,
  "Subtract 6, reaching −0.66. That is 0.02 too low.","Move right 0.02 to −0.64. The negative sign agrees with subtracting a larger number.");
repair("Meet at a whole","Add ~19.03+0.97~.",[1903,97,0],20,"Add 1 to obtain 20.03 and then remove the extra 0.03.","The tenths and hundredths make one whole. The final total is 20.");
repair("A mental check","A hiker plans 42.75 km and has walked 19.99 km. Find the distance left in km.",[4275,1999,1],22.76,
  "Subtracting 20 gives 22.75. This underestimates the remaining distance by 0.01.","There are 22.76 km left. ~19.99+22.76=42.75~.");

section("Decide how to calculate",reader,6,[24,27,30],"Choose a mental or written method before you start. Use the other method or an inverse calculation as a check. Decide whether a result should be near zero.",
  ["A small difference","For ~3.021-2.997~, count up by 0.003 to reach 3 and by 0.021 to finish. The total increase is 0.024."]);
column("A weight total","Find the mass of 4.056 kg and 3.97 kg together.",[4056,3,397,2,0],8.026,"4 + 4","Align 4.056 and 3.970. Their sum is 8026 thousandths.","The total is 8.026 kg. Removing 3.97 kg gives 4.056 kg.");
column("A tiny difference","How much greater is 5.012 than 4.98?",[5012,3,498,2,1],.032,"5 − 5","Count 0.020 up to 5 and then 0.012 more.","The total gap is 0.032. ~4.980+0.032=5.012~.");
column("Reach the target","How much must be added to 6.875 to reach 10?",[10,0,6875,3,1],3.125,"10 − 7","Subtract 6.875 from 10.000, leaving 3125 thousandths.","The missing amount is 3.125. Together the parts give 10.");
column("A difference of times","A first lap takes 52.47 s and a second takes 51.8 s. How many seconds faster is the second?",[5247,2,518,1,1],.67,"52 − 52",
  "From 51.80 to 52 is 0.20, then another 0.47.","The improvement is 0.67 seconds. Adding it to 51.80 gives 52.47.");
column("A shortfall","A tank should hold 18.6 litres. Only 11.84 litres are inside. Find the shortfall in litres.",[186,1,1184,2,1],6.76,"19 − 12",
  "Write 18.60 above 11.84. Subtract to obtain 676 hundredths.","The tank needs 6.76 litres. The estimate was 7.");
column("Join a pair","Calculate ~0.856+0.144~.",[856,3,144,3,0],1,"1 + 0","856 thousandths need exactly 144 thousandths to make a whole.","The total is 1000 thousandths, or 1.");
column("Move down by more","Find ~2.83-7.6~.",[283,2,76,1,1],-4.77,"3 − 8","~7.60-2.83=4.77~. Reverse the subtraction to reverse the sign.","The result is −4.77. Adding 7.6 gives 2.83.");

section("Diagnose an error",reader,7,[31,32,34,37],"Use an estimate to reject a large mistake. Then inspect each place or check by adding back. Ask what calculation the incorrect answer might actually solve.",
  ["Where did the five go?","A pupil reads 4.5 as 4.05. Test by subtracting 4. The remainders 0.50 and 0.05 differ by a factor of ten."]);
ask("A faulty column","Someone calculates ~7.4+0.26=7.30~. What is the most useful correction?","s7DecTotal",[74,1,26,2,0,0],"Write 7.4 as 7.40",
  "Adding a positive amount cannot give less than 7.4.","7.30 results from adding 0.26 to 7.04. Four tenths were misplaced.","Use 7.40 instead. The result is 7.66.",["Write 7.4 as 7.04","Write 7.4 as 7.40","Change 0.26 to 2.6"]);
ask("Use the inverse","Which calculation correctly checks ~9.02-3.8=5.22~?","s7DecTotal",[522,2,38,1,0,0],"5.22 + 3.80 = 9.02",
  "Undo the operation that removed 3.80.","Adding the amount removed should restore the start.","~5.22+3.80=9.02~. This checks both the arithmetic and the decimal point.",["5.22 − 3.80 = 9.02","5.22 + 0.38 = 9.02","5.22 + 3.80 = 9.02"]);
ask("Which estimate?","Round each number in ~34.7-18.29~ to the nearest whole number. Which estimate results?","s7DecTotal",[347,1,1829,2,1,0],"17",
  "Round the two inputs separately.","34.7 rounds to 35 and 18.29 to 18.","The estimate is 17. The exact answer is 16.41.",["16","17","53"]);
column("Missing addend","Find x in ~x+3.075=5.2~.",[52,1,3075,3,1],2.125,"5 − 3","Find ~5.200-3.075=2.125~.","Adding 3.075 to 2.125 gives 5.2.");
column("Missing starting amount","Find x in ~x-4.68=9.7~.",[97,1,468,2,0],14.38,"10 + 5","Undo subtraction by adding 4.68 to 9.70.","~14.38-4.68=9.70~.");
column("Find the removal","What number was subtracted from 6.405 to leave 2.73?",[6405,3,273,2,1],3.675,"6 − 3","~6.405-2.730=3.675~.","Check ~2.730+3.675=6.405~.");
column("A change below zero","The air temperature falls 5.317 degrees from 3.8°C. Give the new temperature in °C.",[38,1,5317,3,1],-1.517,"4 − 5",
  "Use 3.800 degrees to reach zero. The fall left is ~5.317-3.800=1.517~ degrees.","The new temperature is −1.517°C, below zero.");

section("A total and a gap",reader,5,[38,40],"Line up two bars to see the positive gap. Join them to show their sum. If you know both results, remove the gap from the sum to get two copies of the shorter bar.",
  ["Recover both lengths","A total of 14.6 and a gap of 2 leave 12.6 for two copies of the shorter length. The lengths are 6.3 and 8.3."]);
ask("Two parcels","Masses are 3.45 kg and 2.8 kg. Enter the total mass and then the positive difference in kg.","s7SumGap",[345,280,0],[6.25,.65],
  "Compare about 3.5 kg and 3 kg.","Joining gives ~3.45+2.80=6.25~ kg.","The positive gap is ~3.45-2.80=0.65~ kg.","ordered");
ask("A pair of times","Two stages take 16.75 and 14.92 minutes. Give the combined time then the gap, in minutes.","s7SumGap",[1675,1492,0],[31.67,1.83],
  "Estimate with 17 and 15.","The combined time is ~16.75+14.92=31.67~ minutes.","The difference is ~16.75-14.92=1.83~ minutes.","ordered");
ask("Find both strips","Two strips have total length 9.8 m and differ by 1.4 m. Enter the shorter then the longer length in metres.","s7SumGap",[420,560,0],[4.2,5.6],
  "Make both lengths as short as the shorter one.","~9.8-1.4=8.4~ m. Half this is 4.2 m.","Add the gap to obtain 5.6 m. Check ~4.2+5.6=9.8~.","ordered");
ask("Equal extensions","Two ropes measure 4.85 m and 3.2 m. Each is extended by 0.5 m. Give the new total and the new positive gap in metres.","s7SumGap",[535,370,1],[9.05,1.65],
  "How many extensions are added to the total?","The total rises by 1 m from ~4.85+3.20=8.05~ m to 9.05 m.","The gap stays ~4.85-3.20=1.65~ m. Extending both by the same amount preserves it.","ordered");

function signed(title:string,prompt:string,v:number[],answer:number,plan:string,why:string){
  ask(title,prompt,"s7CrossZero",[...v,0],answer,"Estimate the signed result. Identify the direction and distance of the move.",plan,why);
}
section("Move through zero",reader,6,[42,44,45],"A negative starting value is to the left of zero. Adding a negative change moves further left. Subtracting a negative reverses that movement. Compare with a rough whole-number estimate.",
  ["From debt to credit","A balance of −3.80 dollars increases by 5.10 dollars. Use 3.80 to reach zero and another 1.30 to finish at 1.30 dollars."]);
signed("An icy morning","A reading of −4.75°C rises by 6.2 degrees. Find the final temperature in °C.",[-475,620,0],1.45,
  "Estimate ~-5+6=1~. A rise of 4.75 reaches zero.","The remaining rise is ~6.20-4.75=1.45~ degrees. The final reading is 1.45°C.");
signed("Still below zero","Calculate ~-8.35+3.9~.",[-835,390,0],-4.45,
  "Estimate ~-8+4=-4~. The move right is too short to reach zero.","The remaining distance to zero is ~8.35-3.90=4.45~. The result is −4.45.");
signed("Two losses","A game score is −1.6 and the next change is −2.84. What is the new score?",[-160,-284,0],-4.44,
  "Both amounts are negative. Estimate ~-2-3=-5~.","Their magnitudes total ~1.60+2.84=4.44~. The score is −4.44.");
signed("Remove a penalty","A score of −1.25 includes a penalty of −3.5. Undo the penalty. What is the corrected score?",[-125,-350,1],2.25,
  "Undoing a negative change moves right. Calculate ~-1.25+3.50~.","The result is 2.25. Adding the original penalty back gives −1.25.");

section("Choose the sign before calculating",reader,6,[46,49,51],"Use a signed number line to predict the final sign. Then write the positive magnitudes in columns, choosing addition or subtraction according to the direction of movement.",
  ["Negative minus negative","~-2.6-(-1.04)=-2.60+1.04~. Subtract the magnitudes in columns to get 1.56. The endpoint lies at −1.56."]);
column("Two negative values","Calculate ~-2.78+(-4.6)~. Use the column model for the magnitudes.",[278,2,46,1,0],-7.38,"−3 − 5",
  "Both amounts point left, so add ~2.78+4.60=7.38~ for the magnitude.","The signed result is −7.38. The model displays the distance from zero.");
column("Add a larger positive","Find ~-3.506+7.4~. Use columns to compare the magnitudes.",[74,1,3506,3,1],3.894,"−4 + 7",
  "The positive amount is larger. Subtract ~7.400-3.506=3.894~.","The result is 3.894, which lies to the right of zero.");
column("A fall from a negative start","Work out ~-6.05-0.879~. Use the column model to find the magnitude.",[605,2,879,3,0],-6.929,"−6 − 1",
  "Both contributions are negative. Add ~6.050+0.879=6.929~ for the magnitude.","The final number is −6.929. The model gives its distance from zero.");
column("Subtract a negative change","Calculate ~-4.207-(-6.8)~. Use the columns for the distance past zero.",[68,1,4207,3,1],2.593,"−4 + 7",
  "The subtraction becomes addition. Compare 6.800 with 4.207.","There is a positive amount left, ~6.800-4.207=2.593~.");
signed("A rise underground","A sensor moves from −5.48 m to −2.3 m relative to ground level. Give its signed change in metres.",[-230,-548,1],3.18,
  "Change is finish minus start. ~-2.30-(-5.48)=-2.30+5.48~.","The change is positive 3.18 m. Adding 3.18 to −5.48 gives −2.30.");
ask("Justify the sign","Which statement explains why ~-7.2-(-2.75)~ is negative?","s7CrossZero",[-720,-275,1,0],"The rightward move is shorter than 7.2",
  "Subtracting a negative moves right.","The move right is 2.75 from −7.20. Reaching zero would require 7.20.","The result remains negative at −4.45.",["Subtracting always moves left","A negative start always stays negative","The rightward move is shorter than 7.2"]);

section("Exit check",reader,5,[52,53,54],"Estimate each calculation, solve it and use an inverse check. Distinguish the direction of a move from the sign of the answer.");
repair("Exit · adjust","Find ~17.63-8.98~ by adjusting a nearby integer.",[1763,898,1],8.65,
  "Subtract 9 from 17.63 to get 8.63. This removed 0.02 too much.","Add back 0.02 to find 8.65.");
column("Exit · align","Calculate ~0.964+3.08~.",[964,3,308,2,0],4.044,"1 + 3","Write ~0.964+3.080~. The thousandths sum to 4044.","The result is 4.044. Subtract 3.080 to check.");
signed("Exit · reverse","Solve ~-2.45-(-3.6)~ and state the direction of the move.",[-245,-360,1],1.15,
  "Subtracting −3.60 moves right from −2.45. Use 2.45 to reach zero.","A further 1.15 reaches the answer 1.15. Adding −3.60 takes you back to −2.45.");

export const decimalSumsDeck=assemble(lowerLessons[19],groups,cards,{model:"s7Adjust",seed:[1362,499,1,0]},{
  hook:"A price of 4.99 dollars is taken from a balance of 13.62 dollars. If you subtract 5 instead, does your answer need to go up or down? Explain before calculating.",
  objective:"Estimate and calculate sums and differences of positive and negative decimals with matching or different numbers of decimal places.",
  success:"I can justify a mental or written method, explain the direction of a signed change and use an inverse calculation to check.",
  codes:"7Nf.07",
  homework:"Write two calculations for a partner. Use different numbers of decimal places and include one subtraction of a negative. Keep your own estimate, exact solution and inverse check. Compare mental and written methods after swapping.",
  examples,notes:[
    ["Estimate","Round the inputs for a size and sign check. Use the original values for the exact calculation."],
    ["Align","Write decimal points in the same column. Placeholding zeros on the right of a decimal part preserve its value."],
    ["Adjust","Add or subtract a nearby whole number. Decide whether your jump went too far, then make a small correction."],
    ["Signed change","Adding a negative moves left. Subtracting a negative moves right. Check the finish against the position of zero."],
    ["Gap","A positive difference is the larger value minus the smaller. A signed change is the finish minus the start."],
    ["Inverse","Check a subtraction by adding the amount removed to the answer. Check an addition by removing one addend."]
  ]
});
