import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-place-value";

section("Keep the requested places",reader,7,[1,3,5,6],"Count digits after the point, including zeros. Mark the last place to keep, then inspect the next digit in the original reading. For positive numbers round up at 5 or more.",
  ["A trailing zero","To one decimal place, 6.02 becomes 6.0. The zero in the tenths place shows the requested accuracy."]);
function round(title:string,source:string,places:number,answer:string,why:string,check:string){
  const [whole,part]=source.split(".");
  ask(title,"Round "+source+" to "+places+" decimal "+(places===1?"place":"places")+".","decimalLens",
    [Number(whole+part),part.length,places],answer,"Count places from the point. Look one place further before deciding.",why,check,"precision");
}
round("Keep tenths","5.74",1,"5.7","The hundredths digit is 4. Keep the 7 in tenths.","The distance to 5.7 is 0.04 and to 5.8 is 0.06.");
round("Nearer the larger tenth","86.27",1,"86.3","The hundredths digit is 7. Increase the 2 to 3.","The distance to 86.3 is only 0.03.");
round("A small measurement","0.038",2,"0.04","Keep the 0 and the 3 after the point. The next digit is 8.","Increase three hundredths to four hundredths. Keep the zero in tenths.");
round("Ignore later digits","2.4139",2,"2.41","The deciding digit is the 3 in thousandths. The later 9 does not move the reading to halfway.","2.4139 is still below 2.415.");
round("Show a zero","41.02",1,"41.0","The 2 in hundredths leaves the tenths digit unchanged.","A bare 41 does not show the required place. Write 41.0.");
round("Include both zeros","7.0046",2,"7.00","The thousandths digit is 4, so keep both zeros.","The reading is below 7.005. The answer needs two decimal places.");

section("Round only once",reader,7,[7,9,11,12],"Rounding in stages can change the answer. A digit in the discarded part can move a rounded intermediate number onto the midpoint. Return to the original reading each time.",
  ["A trap near halfway","Rounding 3.449 to two places gives 3.45. Rounding that to one gives 3.5. Going directly from 3.449 to one place gives the correct value 3.4."]);
round("One decision","8.149",1,"8.1","The original hundredths digit is 4. Stop after this decision.","The original is below 8.15. Starting from 8.15 instead would give 8.2.");
round("Four places to two","5.6749",2,"5.67","The 4 in thousandths is just below the threshold.","Rounding to three places first would give 5.675 and risk a second rounding error.");
round("Preserve the hundredths place","0.9024",2,"0.90","The thousandths digit is 2. Keep 9 and 0.","The trailing zero records the second place.");
round("Three places on a dial","21.04762",3,"21.048","The deciding digit is 6 in the fourth decimal place.","The 7 becomes 8. Keep the zero just after the point.");
round("A reading already precise enough","3.4",3,"3.400","The number has fewer places than requested. Append zeros without changing its value.","The third digit after the point must still be shown.");
ask("Whose method is reliable?","To give 6.249 to one decimal place, which method should you use?","decimalLens",[6249,3,1],"Use 6.249 directly to get 6.2",
  "Read the hundredths in the original number.","The 4 means the tenths remain 2. The reading is below 6.25.","Using 6.25 as a new starting value gives the wrong result 6.3.",
  ["Round first to 6.25 and then to 6.3","Use 6.249 directly to get 6.2","Keep only the 6"]);

section("Which values fit?",reader,7,[13,14,16,18],"Two adjacent tenths are 0.1 apart. Their midpoint lies 0.05 from each. For positive values the lower halfway point rounds to the target. The upper halfway point rounds to the next tenth.",
  ["A group of readings","4.25 rounds to 4.3. The upper halfway value 4.35 rounds to 4.4. Every reading from 4.25 up to but excluding 4.35 gives 4.3."]);
ask("A display shows 5.6","Among positive readings recorded to two decimal places, give the lowest then the highest that round to 5.6 to one decimal place.","s7WindowTest",[56,1,-5],["5.55","5.64"],
  "Try both halfway marks and check whether they are included.","5.55 rounds up to 5.6. The other halfway value, 5.65, rounds to 5.7.","The last possible hundredth is 5.64. The two stated limits are 5.55 and 5.64 in this list.","precision");
ask("Keep two places","A display shows 2.70 after rounding to two decimal places. Raw readings have exactly three places. Give the smallest and the largest possible readings in order.","s7WindowTest",[270,2,5],["2.695","2.704"],
  "Half of a hundredth is 0.005.","The lower halfway point 2.695 is included. The upper one, 2.705, is excluded.","The greatest permitted thousandth is 2.704. Both 2.695 and 2.704 give 2.70.","precision");
function midway(title:string,source:string,v:number[],result:string,why:string,check:string){
  ask(title,"Give "+source+" to "+v[1]+" decimal "+(v[1]===1?"place":"places")+". Compare with the halfway value.","s7HalfStep",v,result,
    "Check both neighbouring values on the number line.",why,check,"precision");
}
midway("Just before the middle","2.649",[26,1,49],"2.6","Halfway between 2.6 and 2.7 is 2.65.","The reading is 0.001 below halfway. Choose 2.6.");
midway("On the middle mark","2.650",[26,1,50],"2.7","The reading is equally far from 2.6 and 2.7.","At a positive tie choose the larger value, 2.7.");
midway("Just beyond the middle","2.651",[26,1,51],"2.7","The midpoint is 2.650.","The reading is 0.001 above it. The nearer tenth is 2.7.");
midway("Half of a hundredth","6.085",[608,2,50],"6.09","The neighbours are 6.08 and 6.09. Each is 0.005 away.","Choose 6.09 by the halfway rule.");

section("Find the boundary",reader,6,[19,20,21],"Check one value on each side of a halfway mark. Test whether a rule includes its end values. Explain why an interval of possible readings can be wider than the instrument’s display suggests.",
  ["What rounds to 8.0?","Readings from 7.95 up to but excluding 8.05 round to 8.0 to one place. A value of 8.049 is still inside."]);
ask("A screen displays 4.2","Which readings round to 4.2 to one decimal place? Choose all that fit.","s7WindowTest",[42,1,5],"4.15|4.24",
  "Locate 4.15 and 4.25.","4.15 rounds up to 4.2 and 4.24 rounds down to 4.2.","4.14 is too small and 4.25 rounds to 4.3.",["4.14","4.15","4.24","4.25"]);
ask("At the high end","Which is the first positive number above 7.30 that rounds to 7.31 to two places?","s7WindowTest",[730,2,5],"7.305",
  "The gap between 7.30 and 7.31 is 0.01.","The boundary is 0.005 above 7.30.","7.305 is the first value to round to 7.31. Anything a little below it rounds to 7.30.",["7.301","7.3049","7.305","7.309"]);
ask("Two targets","Which statement correctly compares rounding 1.95 to one and two decimal places?","s7HalfStep",[19,1,50],"2.0 and 1.95",
  "Start from the same reading each time.","To one place the reading is halfway between 1.9 and 2.0. Choose 2.0.","To two places there is nothing to discard. Keep 1.95.",["1.9 and 1.95","2.0 and 1.95","2.0 and 2.00"]);

section("Carry through a nine",reader,7,[22,24,26,27],"When a 9 has to increase by one, write zero and carry one into the place on its left. Continue through other nines. Then show the requested decimal places.",
  ["From 19 to 20","To one place, 19.96 is nearer to 20.0 than 19.9. Increasing nine tenths carries through the ones column as well."]);
midway("Cross a whole number","4.95",[49,1,50],"5.0","4.95 is halfway from 4.9 to 5.0.","The rounded result is 5.0. One decimal place remains visible.");
round("Move a tenth","6.298",2,"6.30","Eight thousandths require the 9 in hundredths to increase.","Ten hundredths become one tenth. Write 6.30.");
round("Cross two nines","12.995",2,"13.00","Halfway from 12.99 to 13.00, choose the upper value.","Carry from hundredths through tenths into the ones column.");
round("Before the carry","12.9949",2,"12.99","The thousandths digit is 4. Do not round to thousandths first.","12.9949 is below the halfway value 12.995.");
round("Cross one hundred","99.998",2,"100.00","The third decimal digit is 8, so add one hundredth to 99.99.","The carry reaches hundreds. Show two zeros after the point.");
round("In the thousandths","0.9995",3,"1.000","Exactly halfway between 0.999 and 1.000, round up.","The new whole is 1 and all three retained decimal digits are zero.");

section("Choose the last place",reader,6,[28,30,32],"A small change in the requested accuracy may change more than one digit. Describe the unit of the answer as tenths, hundredths or thousandths before calculating.",
  ["Different accuracy","2.398 rounds to 2.4 at tenths, 2.40 at hundredths and 2.398 at thousandths. The first two answers show different precision."]);
round("A zero before the nine","7.096",2,"7.10","The 6 in thousandths rounds nine hundredths up.","The answer is one tenth above seven. Show 7.10.");
round("Keep three places","5.80949",3,"5.809","The deciding fourth decimal digit is 4.","The later 9 cannot affect the decision.");
round("A narrow carry","5.80950",3,"5.810","The fourth decimal digit is 5. Increase nine thousandths by one.","Ten thousandths make one hundredth. The final zero keeps the precision.");
round("Halfway near zero","0.005",2,"0.01","The two nearest hundredths are 0.00 and 0.01.","The positive halfway rule gives 0.01.");
round("One step below halfway","0.00499",2,"0.00","The reading is just below 0.005.","Keep the hundredths unchanged. Both requested places are zeros.");

section("Calculator readings",reader,8,[33,35,36,39],"Decide which unit the final answer uses. Keep the full calculation until the end. For a division, compare the unused part with half of the final unit.",
  ["A length divided","Share 10 m equally among six ropes. Each length is ~10\\div6=1.666\\ldots~ m. To two decimal places it is 1.67 m."]);
round("Match the specification","18.70638",3,"18.706","The fourth decimal digit is 3.","The value lies below 18.7065. Keep six thousandths.");
ask("How precise is the report?","A scale shows 6.997 kg. The report needs mass in kg to two decimal places. Which entry meets the instruction?","decimalLens",[6997,3,2],"7.00 kg",
  "Both rounding and the number of written places matter.","The reading rounds up from 6.99 towards 7.00.","Only 7.00 kg shows both retained decimal places.",["7 kg","7.0 kg","6.99 kg","7.00 kg"]);
ask("Which working should stay?","You need the result of ~47\\div19~ to two decimal places. Which method is reliable?","s7Quotient",[47,19,2],"Use the quotient directly to two places",
  "Do not replace the calculator display with an intermediate estimate.","The quotient starts 2.4736. The deciding digit is 3.","Round directly to 2.47. A one-place estimate would already have lost useful digits.",["Round to tenths first","Use the quotient directly to two places","Replace 19 by 20"]);
function quotient(title:string,problem:string,v:number[],answer:string,why:string,last:string){
  ask(title,problem,"s7Quotient",v,answer,"Keep the full quotient until the last step.",why,last,"precision");
}
quotient("A training run","A runner covers 23 km over six equal stages. Give the stage length in km to two decimal places.",[23,6,2],"3.83",
  "The quotient starts 3.8333. The third decimal digit is 3.","Keep the hundredths at 3. The length is about 3.83 km.");
quotient("Laps per minute","A swimmer completes 17 laps in 12 minutes. Give the mean laps per minute to two decimal places.",[17,12,2],"1.42",
  "~17\\div12=1.4166\\ldots~. Six thousandths round the hundredths up.","The mean is 1.42 laps per minute to two places.");
quotient("A cable split","Divide 35 m of cable equally into eight lengths. Give each length in metres to two decimal places.",[35,8,2],"4.38",
  "~35\\div8=4.375~ is an exact halfway value.","The metre measurement rounds to 4.38.");
quotient("A tiny sample","Three grams are shared equally among 14 containers. Find grams per container to three decimal places.",[3,14,3],"0.214",
  "The quotient starts 0.21428. Look at the 2 in the fourth decimal place.","Keep the thousandths digit unchanged. Report 0.214 g.");

section("Share the bill fairly",reader,7,[40,41,43,44],"A rounded share is an approximation. To match a bill exactly, work in cents. Give everyone the lower whole-cent amount to pay, then allocate any remaining cents one per person.",
  ["Three friends","A bill of 1000 cents shared by three gives 333 cents each with 1 cent left. Two payments of 333 and one of 334 add up exactly."]);
ask("A rounded share","A bill of 16 dollars is shared equally among six people. Which amount is the nearest cent for one share?","s7Quotient",[16,6,2],"$2.67",
  "Round the exact result of dividing by six.","~16\\div6=2.666\\ldots~ dollars. The third decimal digit is 6.","The nearest cent gives $2.67. Six such payments would total $16.02.",["$2.60","$2.66","$2.67","$2.70"]);
ask("Two payment sizes","Five people must pay 1803 cents in all. Find the lower whole-cent payment, then the number of people paying one cent more.","s7Bill",[1803,5,0],[360,3],
  "Divide 1803 by 5 and keep the remainder.","Five payments of 360 give 1800 cents, leaving 3 cents.","Three people pay 361 and two pay 360. The sum is 1803.","ordered");
ask("Check the receipt","Four friends owe $13.01 in total. If everyone pays the same share rounded to the nearest cent, what happens?","s7Bill",[1301,4,0],"They pay one cent too little",
  "Calculate a share in cents and multiply the rounded share back by four.","~1301\\div4=325.25~ cents, so each pays 325 cents.","Four payments give 1300 cents. One person needs to add one cent.",["The bill is covered exactly","They pay one cent too little","They pay three cents too much"]);
ask("One cent apart","Which split of a $20.03 bill among four people pays exactly the total with no two payments differing by more than a cent?","s7Bill",[2003,4,0],"Three pay $5.01 and one pays $5.00",
  "Set aside five dollars per person first.","$20 is covered by equal payments of $5. The remaining three cents must go to three different payments.","Three payments of $5.01 and one of $5.00 give $20.03 exactly.",
  ["Four pay $5.01","One pays $5.03 and three pay $5.00","Three pay $5.01 and one pays $5.00"]);
ask("A fair group ticket","Six visitors owe $35.00 altogether. Give the number paying 583 cents then the number paying 584 cents to cover the bill exactly.","s7Bill",[3500,6,0],[4,2],
  "Start with six payments of 583 and find the shortfall.","~6\\times583=3498~ cents. Two more cents are needed.","Four pay 583 cents and two pay 584 cents. ~2332+1168=3500~.","ordered");

section("Exit check",reader,5,[45,46,47],"Make one rounding decision from the original digits. Show every requested decimal place, then explain a boundary and check a division.");
round("Exit · keep the zeros","29.996",2,"30.00","The deciding digit 6 increases the last hundredth.","Carry through the nines and write both decimal places.");
ask("Exit · inside the window","Choose all readings that round to 1.8 to one decimal place.","s7WindowTest",[18,1,0],"1.75|1.849",
  "Calculate the halfway values on either side.","Include 1.75 and stop before 1.85.","1.849 is still inside. 1.749 and 1.85 lie outside.",["1.749","1.75","1.849","1.85"]);
quotient("Exit · average mass","Nine equal bags together weigh 61 kg. Give one bag’s mass in kg to two decimal places.",[61,9,2],"6.78",
  "The quotient is ~6.777\\ldots~. The thousandths digit is 7.","The rounded mass is 6.78 kg.");

export const roundingReadingsDeck=assemble(lowerLessons[16],groups,cards,{model:"s7HalfStep",seed:[39,1,49]},{
  hook:"A timer displays 4.0 seconds to one decimal place. Could the true time be less than 4 seconds? How far above 4 could it be?",
  objective:"Round positive numbers and calculated values to a specified number of decimal places. Interpret halfway readings and keep the zeros that communicate accuracy.",
  success:"I can explain my rounding decision using distance, identify values that round to a target and check a rounded total.",
  codes:"7Np.02",
  homework:"Create a four-place reading that rounds to 2.50 to two places. Find a different reading that is just too low. Explain both using a number line. Then split 2500 cents fairly among seven people and check the exact sum.",
  examples,notes:[
    ["Count","Count decimal places to the right of the point. Include zeros when counting."],
    ["Decide once","Find the next digit in the original value. For positive readings, 5 or more means round up. Leave the last retained digit unchanged for 0 to 4."],
    ["Halfway","For a target of 6.4 to one decimal place, include 6.35 but exclude 6.45. At an exact positive midpoint use the larger value."],
    ["Carry","If the kept digit is 9 and must increase, carry through any run of nines. Retain all requested decimal places."],
    ["Calculate","Keep full accuracy throughout a calculation. Round only for the final answer unless the problem requires an earlier decision."],
    ["Money","Working in cents keeps the bill exact. A rounded individual amount may leave a difference when multiplied by the number of people."]
  ]
});
