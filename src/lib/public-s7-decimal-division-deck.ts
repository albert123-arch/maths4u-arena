import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-calculating-decimals";

function divide(title:string,question:string,v:number[],answer:number|number[],estimate:string,steps:string,check:string){
  ask(title,question,"s7DivideColumns",[...v,0],answer,"Estimate with "+estimate+". Align the decimal points before sharing the digits.",steps,check,Array.isArray(answer)?"ordered":undefined);
}
section("Compare related divisions",reader,7,[1,2,6],"Partner A divides a whole number and partner B divides a decimal made from the same digits. Keep the divisor fixed. Predict how the answers compare. Place the decimal point directly above the one in the dividend.",
  ["One place smaller","~84\\div4=21~. Share 84 tenths among four instead. Each gets 21 tenths, so ~8.4\\div4=2.1~."]);
divide("Two matching rows","Find ~96\\div3~ and then ~9.6\\div3~.",[96,1,3],[32,3.2],"90 divided by 3 and 9 divided by 3",
  "Share 9 tens and 6 ones to get 32. In the second calculation the units are tenths.","32 tenths give 3.2. ~3.2\\times3=9.6~.");
divide("A hundred times smaller","Enter ~248\\div4~ then ~2.48\\div4~.",[248,2,4],[62,.62],"240 and 2.40",
  "24 tens give 6 tens each, and 8 ones give 2 each. The whole result is 62.","For 248 hundredths the result is 62 hundredths. Check ~0.62\\times4=2.48~.");
divide("Three cups","Share 6.9 litres equally between three containers. Give the litres in each.",[69,1,3],2.3,"6 litres",
  "Each receives 2 whole litres and 3 tenths of a litre.","2.3 litres per container gives 6.9 litres in all.");
divide("Keep the point above","Calculate ~8.48\\div2~.",[848,2,2],4.24,"8 divided by 2",
  "Halve 8 ones, then 4 tenths, then 8 hundredths.","The result is 4.24. Doubling gives 8.48.");
divide("Small portions","How many kilograms are in each of three equal shares of 0.963 kg?",[963,3,3],.321,"0.9 kg",
  "Share the 9 tenths, 6 hundredths and 3 thousandths separately.","Each share is 0.321 kg. Three total 0.963 kg.");
divide("Large and small","Calculate ~735\\div7~ then ~7.35\\div7~. Explain the middle zero.",[735,2,7],[105,1.05],"700 and 7",
  "The first 7 divides exactly. Three tenths cannot give a full tenth to each group, so write 0 there.","The remaining 35 hundredths give 5 each. The two answers are 105 and 1.05.");

section("Pass a remainder along",reader,7,[7,10,12],"A remainder of one whole becomes ten tenths. Combine those tenths with the tenths already present. At each step write the quotient digit, including a zero if needed.",
  ["A useful exchange","For ~7.2\\div4~, each gets 1 and 3 remain. Exchange the 3 for 30 tenths and include the 2 tenths. Divide 32 by 4 to obtain 8 tenths. The answer is 1.8."]);
divide("One whole remains","Find ~9.6\\div4~.",[96,1,4],2.4,"8 divided by 4","Share 9 ones to give 2 each with 1 left. That makes 16 tenths when combined with the 6.","The tenths give 4 each. Check ~2.4\\times4=9.6~.");
divide("More than one exchange","Evaluate ~8.52\\div6~.",[852,2,6],1.42,"9 divided by 6",
  "From 8 take one group of 6. Combine the remaining 2 with the 5 to make 25 tenths. Take 4 groups with 1 tenth left.","12 hundredths give 2 per share. Check ~1.42\\times6=8.52~.");
divide("Enough for three each","A reel holds 15.75 m of thread. Divide equally into five lengths and give each length in m.",[1575,2,5],3.15,"15 metres",
  "Share 15 ones to give 3. Sharing 7 tenths leaves 2 tenths after giving 1 to each.","The 25 hundredths give 5 each. The length is 3.15 m.");
divide("A two-digit whole part","Work out ~27.36\\div8~.",[2736,2,8],3.42,"~28\\div8~",
  "27 ones give 3 each with 3 left. The 33 tenths give 4 each with 1 left.","16 hundredths give 2 each. The answer is 3.42, slightly less than 3.5.");
divide("Each share below one","Divide 3.48 kg equally into six portions. Give one mass in kg.",[348,2,6],.58,"3 kg",
  "There are no whole kilograms for each portion. Share 34 tenths to get 5 tenths each with 4 left.","48 hundredths give 8 each. The mass is 0.58 kg.");
divide("Across a zero","Evaluate ~12.04\\div7~.",[1204,2,7],1.72,"14 divided by 7",
  "One whole each leaves 5. Share 50 tenths to give 7 each with 1 tenth left.","14 hundredths give 2 each. ~1.72\\times7=12.04~.");

section("Write needed zeros",reader,6,[13,15,17],"If the current amount is smaller than the divisor, put zero in that place. Keep the amount for exchange into the next place. A zero after the last decimal digit may also let you continue a division.",
  ["Where zero belongs","~4.12\\div4~ gives 1 whole and 0 tenths. Divide the 12 hundredths by 4 to obtain 3 hundredths. The quotient is 1.03."]);
divide("A gap after the point","Find ~6.18\\div3~.",[618,2,3],2.06,"6 divided by 3",
  "Each share has 2 ones. One tenth is too small to give a tenth to each group, so keep 0 tenths.","18 hundredths divide to give 6 each. The quotient is 2.06.");
divide("A small mass","Divide 0.42 kg among seven samples. Give the mass of one sample in kg.",[42,2,7],.06,"0.49 divided by 7",
  "The answer is below one tenth. Use zero in ones and tenths.","42 hundredths divided by seven gives 0.06 kg.");
divide("Thousandths matter","Calculate ~0.084\\div6~.",[84,3,6],.014,"0.06 divided by 6",
  "There are 84 thousandths. Divide by 6 to get 14 thousandths.","That makes 0.014. Multiplying by 6 restores 0.084.");
divide("Zeros on both sides","Evaluate ~80.48\\div8~.",[8048,2,8],10.06,"80 divided by 8",
  "Eight tens give one ten per share. There are zero ones and too few tenths for a full tenth each.","48 hundredths give 6 each. Write 10.06, including zero ones and zero tenths.");
divide("An extra column","Share 7.5 litres equally among four bowls. Give the exact amount in litres per bowl.",[75,1,4],1.875,"8 litres",
  "One whole each leaves 3. The 35 tenths give 8 each with 3 left. Append a zero to get 30 hundredths.","Give 7 hundredths each and exchange the remaining 2 for 20 thousandths. The result is 1.875 litres.");
divide("Two more places","Find ~4.7\\div4~ exactly.",[47,1,4],1.175,"4.8 divided by 4",
  "Write 4.700. Share the 4 ones. Seven tenths give 1 each with 3 left.","30 hundredths give 7 each with 2 left. The 20 thousandths give 5 each. Check ~1.175\\times4=4.7~.");

section("Read a quotient carefully",reader,7,[20,22,24],"Use a benchmark and the inverse operation together. Decide if a written answer has lost a zero or a place. If a remainder persists, continue to the first digit beyond the place requested.",
  ["Size and place","A share of 0.96 among three groups cannot be 3.2 because each share is less than 1. Compute 96 hundredths divided by 3 to get 0.32."]);
divide("A complete return","Evaluate ~16.08\\div4~.",[1608,2,4],4.02,"16 divided by 4",
  "The whole amount divides to give 4. No tenths are available.","Eight hundredths give 2 each. The quotient is 4.02.");
ask("Identify the lost place","For ~0.63\\div9~, which quotient is consistent with seven hundredths?","s7DivideColumns",[63,2,9,0],"0.07",
  "There are not enough tenths for one in each of nine groups.","~63\\div9=7~. These seven units are hundredths.","Write 0.07. A quotient of 0.7 would give 6.3 when multiplied back.",["0.7","0.07","0.007"]);
divide("A new zero on the right","Divide 5.4 by 8. Give the exact answer.",[54,1,8],.675,"~5.6\\div8~",
  "Share 54 tenths to give 6 with 6 left. Bring down zero to form 60 hundredths.","The next digits are 7 and 5, because 60 leaves 4 and 40 divides exactly. The result is 0.675.");
ask("Which zero matters?","A learner gives 1.8 for ~6.48\\div6~. Which explanation corrects the error?","s7DivideColumns",[648,2,6,1],"Use 0 tenths and 8 hundredths",
  "The result should be just over 1.","The 4 tenths are too few for six shares. Record 0 in tenths.","48 hundredths give 8 each. The correct quotient is 1.08.",["Use 8 tenths and 0 hundredths","Use 0 tenths and 8 hundredths","Move the answer one whole place right"]);
divide("An exact total","Nine samples weigh a total of 27.99 g. Give the mass in grams of one equal sample.",[2799,2,9],3.11,"27 grams",
  "Share 27 ones, 9 tenths and 9 hundredths into nine equal groups.","Each gets 3 ones, one tenth and one hundredth. The mass is 3.11 g.");
divide("Divide the last digit","Find ~3.015\\div5~.",[3015,3,5],.603,"3 divided by 5",
  "30 tenths give 6 tenths. The next digit 1 is smaller than the divisor, so write 0 in hundredths.","15 thousandths give 3 each. The quotient is 0.603.");

section("Check by multiplying back",reader,7,[25,27,29],"The divisor times the quotient must restore the dividend for an exact division. Use a table of multiples to choose each digit. A valid remainder is at least zero and smaller than the divisor.",
  ["Choosing a digit","For 41 divided by 6, six copies give 36 and seven copies give 42. The correct digit is 6 and the remainder is 5."]);
ask("Find the inverse","Which calculation checks ~9.84\\div8=1.23~?","s7MultiplyBack",[984,2,8,123,2],"1.23 × 8 = 9.84",
  "Undo division with multiplication.","Multiply the proposed share by the number of shares.","~123\\times8=984~ hundredths, so 1.23 is correct.",["1.23 × 8 = 9.84","9.84 × 8 = 1.23","1.23 ÷ 8 = 9.84"]);
ask("Repair a trial","Someone proposes 0.45 for ~22.5\\div5~. Enter the product of the trial and 5, then the correct quotient.","s7MultiplyBack",[225,1,5,45,2],[2.25,4.5],
  "Compare the product with 22.5.","~0.45\\times5=2.25~, one tenth of the required product.","Make the trial ten times larger. ~4.5\\times5=22.5~.","ordered");
ask("Build the table of 13","There are 97 tenths to share among 13 groups. Enter the quotient digit for tenths, then the remainder in tenths.","s7DivisorTable",[13,97,6],[7,6],
  "Find the last multiple at or below 97.","~13\\times7=91~ but ~13\\times8=104~ is too large.","The digit is 7. The remainder is ~97-91=6~ tenths, less than 13.","ordered");
divide("Use two digits in the divisor","Work out ~18.72\\div12~.",[1872,2,12],1.56,"18 divided by 12",
  "Give one whole to each group. 67 tenths give five each, leaving seven tenths.","72 hundredths give six each. Check ~1.56\\times12=18.72~.");
ask("Read the wrong product","For ~1.68\\div7~ a trial of 2.4 gives 16.8 when multiplied by 7. What should happen to the trial?","s7MultiplyBack",[168,2,7,24,1],"Divide it by 10",
  "The product is too large. Compare 16.8 with 1.68.","The trial product is ten times the dividend.","Divide the trial by ten to get 0.24. Multiplication by 7 now restores 1.68.",["Multiply it by 10","Divide it by 10","Subtract 10"]);

section("Recover a missing number",reader,7,[30,33,35],"Read a division statement backwards as a multiplication. Recover the dividend by multiplying the quotient by the divisor. To recover a missing digit, check its place as well as its value.",
  ["A hidden tenth","If ~3.\\square2\\div4=0.88~, multiply 0.88 by 4 to get 3.52. The missing digit is 5."]);
ask("Find the original total","A number divided by 8 gives 2.35. Find the number.","s7MultiplyBack",[188,1,8,235,2],18.8,
  "Multiply the given share by eight.","235 hundredths times 8 gives 1880 hundredths.","The number is 18.80, or 18.8.");
ask("Recover the dividend digit","Find the digit in ~4.\\square6\\div3=1.52~.","s7MultiplyBack",[456,2,3,152,2],5,
  "Recover the whole dividend before looking for the digit.","~1.52\\times3=4.56~.","The box holds the tenths digit 5.");
ask("Recover the final digit","Find the digit in ~0.8\\square\\div4=0.205~.","s7MultiplyBack",[82,2,4,205,3],2,
  "Multiply 205 thousandths by 4.","The product is 820 thousandths, equal to 0.82.","The missing hundredths digit is 2.");
ask("A missing divisor","Sixteen point eight divided by a whole number is 2.4. Find the divisor.","s7MultiplyBack",[168,1,6,24,1],7,
  "How many groups of 24 tenths make 168 tenths?","~168\\div24=7~.","The divisor is 7. Verify ~2.4\\times7=16.8~.");
ask("One correct match","Which division has an exact quotient of 0.64?","s7MultiplyBack",[384,2,6,64,2],"3.84 ÷ 6",
  "Check what 0.64 gives when multiplied by each divisor.","Products for 6, 4 and 5 are 3.84, 2.56 and 3.20 respectively.","Only 3.84 divided by 6 gives 0.64.",["3.84 ÷ 6","2.46 ÷ 4","0.32 ÷ 5"]);

ask("The middle of a share","Find the missing digit in ~5.88\\div7=0.\\square4~.","s7MultiplyBack",[588,2,7,74,2],8,
  "Which multiple of seven ends at 588 hundredths?","~588\\div7=84~. The quotient is 84 hundredths.","0.84 has 8 tenths. Check ~0.84\\times7=5.88~.");

section("Check an answer in context",reader,6,[36,38,40],"Make sure the answer has the right units and size. For an exact share, multiply back before rounding. Use a multiple table if the divisor is unfamiliar.",
  ["A test with lengths","A 4.8 m strip cut into 12 equal lengths gives 0.4 m each. Twelve copies of 0.04 m would give just 0.48 m."]);
ask("A row of lights","A wire is split into 16 equal pieces of 0.36 m. Enter the original length in metres.","s7MultiplyBack",[576,2,16,36,2],5.76,
  "Use the number of pieces to recover the total.","~36\\times16=360+216=576~ hundredths.","The original length was 5.76 m. Dividing it by 16 returns 0.36 m.");
ask("How many bottles?","A 5.25 litre container fills a whole number of bottles, each holding 0.75 litre. Find the number of bottles by testing a whole multiplier.","s7MultiplyBack",[525,2,6,75,2],7,
  "Try multiples of 75 hundredths.","Six bottles use 4.50 litres. Another 0.75 litre remains.","One more bottle makes 7 in total. ~0.75\\times7=5.25~.");
ask("Exact or approximate?","A length of 4 m is shared equally among three people. Is 1.33 m an exact share?","s7MultiplyBack",[4,0,3,133,2],"No, the check is 0.01 m short",
  "Multiply the stated share by three.","~1.33\\times3=3.99~ m. This is 0.01 m below 4 m.","The exact share is ~1.333\\ldots~ m. The stated share is rounded.",["Yes, the total is exactly 4 m","No, the check is 0.01 m short","No, the check is 0.1 m over"]);
divide("A short board","A 2.34 m board is split equally into 13 lengths. Find the length in m of each piece.",[234,2,13],.18,"2.6 divided by 13",
  "23 tenths give 1 each with 10 left. Now share 104 hundredths.","Each gets 8 hundredths as well. ~0.18\\times13=2.34~.");
divide("A length for each team","Twelve teams share 6.9 m of ribbon equally. What exact length does each receive, in metres?",[69,1,12],.575,"6 metres shared among 12",
  "The first 69 tenths give 5 each with 9 left. Then 90 hundredths give 7 each with 6 left.","60 thousandths give 5 each. Check ~0.575\\times12=6.9~.");

function rounded(title:string,task:string,v:number[],answer:string,why:string,last:string){
  ask(title,task,"s7DivideColumns",[...v,0],answer,"When rounding to tenths, continue as far as hundredths.",why,last,"precision");
}
section("Know when to stop",reader,4,[41,43,44],"If asked for one decimal place, look at the hundredths digit of the original quotient. Keep a final zero if needed. A multiplication check of a rounded answer may differ slightly from the start.",
  ["A rounded answer","~5.6\\div3=1.866\\ldots~. To one decimal place write 1.9. The product ~1.9\\times3=5.7~ is close to 5.6."]);
rounded("Round a repeating answer","Give ~7.4\\div3~ to one decimal place.",[74,1,3],"2.5",
  "The quotient starts 2.46. The hundredths digit is 6.","Round the tenths up to obtain 2.5.");
rounded("A final zero","Find ~12.18\\div6~ to one decimal place.",[1218,2,6],"2.0",
  "The exact quotient is 2.03. The 3 in hundredths leaves tenths unchanged.","Write 2.0 to show the requested place.");
rounded("Halfway share","Round ~9.8\\div4~ to one decimal place.",[98,1,4],"2.5",
  "The exact quotient is 2.45, halfway from 2.4 to 2.5.","Round a positive halfway value up to 2.5.");
rounded("Change of ones","Report ~14.88\\div5~ to one decimal place.",[1488,2,5],"3.0",
  "The quotient is 2.976. The hundredths digit 7 increases the 9 in tenths.","Carry one whole unit and keep the zero. Write 3.0.");

section("Make a division with five throws",reader,4,[45,46],"Use the first four throws as tens, ones, tenths and hundredths. Divide by the fifth throw. Predict the size first, then divide to hundredths and round once to tenths.",
  ["Build and test","Throws 2, 1, 6, 4 and 4 give ~21.64\\div4=5.41~. Report 5.4 to one decimal place. Check the exact value before rounding."]);
ask("Which answer passes?","A calculation has dividend 16.32 and divisor 4. Which trial share gives the original amount exactly?","s7MultiplyBack",[1632,2,4,408,1],"4.08",
  "Estimate with 16 divided by 4.","~4.08\\times4=16.32~. A trial of 4.8 gives 19.2.","The trial 0.408 is ten times too small. Choose 4.08.",["0.408","4.08","4.8"]);
ask("Five throws","The throws are 3, 1, 4, 6 and 6. Make the dividend from the first four as shown. Divide by the last throw and give the quotient to one decimal place. Then try another set.","s7FiveRolls",[3,1,4,6,6],"5.2",
  "First write 31.46. Divide by 6 and check the hundredths.","~31.46\\div6~ starts 5.243. A hundredths digit of 4 leaves 2 tenths.","Report 5.2. Check that six times this rounded result is 31.2, close to 31.46.","precision");

section("Exit check",reader,5,[47,48,49],"Check a quotient with a zero, restore a hidden digit and report a rounded result.");
divide("Exit · place a zero","Evaluate ~8.24\\div8~ exactly.",[824,2,8],1.03,"8 divided by 8",
  "One whole each leaves two tenths and four hundredths to share. Put zero in tenths.","24 hundredths give 3 each. Check ~1.03\\times8=8.24~.");
ask("Exit · find the digit","Find the digit that makes ~6.\\square5\\div5=1.29~.","s7MultiplyBack",[645,2,5,129,2],4,
  "Multiply the proposed quotient by 5.","~1.29\\times5=6.45~.","The tenths digit is 4.");
rounded("Exit · report a share","A bottle holds 5.75 litres. It is shared equally between three tanks. Give litres per tank to one decimal place.",[575,2,3],"1.9",
  "The quotient starts 1.916. Use the hundredths digit of 1.","The rounded amount is 1.9 litres per tank.");

export const decimalDivisionDeck=assemble(lowerLessons[21],groups,cards,{model:"s7DivideColumns",seed:[648,2,6,0]},{
  hook:"Six equal lengths make 6.48 m altogether. Two estimates are 1.8 m and 1.08 m. Where does the zero belong? Show a check using multiplication.",
  objective:"Estimate and divide decimals by whole numbers. Track each remainder, use multiplication to verify a quotient and give a rounded answer when asked.",
  success:"I can account for every digit in short division, including zeros, and distinguish a rounded answer from an exact share.",
  codes:"7Nf.08",
  homework:"Generate three divisions with five throws each. Estimate first. Record the original quotient through hundredths and report each to one decimal place. Give your partner one exact division with a hidden digit and keep the multiplication check.",
  examples,notes:[
    ["Estimate","Use a nearby multiple of the divisor to predict the size. Each share of a positive quantity is smaller than the total if there is more than one share."],
    ["Align","Keep the quotient point above the dividend point. Exchange each remainder for ten times as many of the next smaller units."],
    ["Zero","Record an internal zero when a place contributes no full share. Attach a zero after the decimal digits to continue if a remainder is left."],
    ["Table","Choose the largest multiple that fits. The remainder must be smaller than the positive divisor."],
    ["Check","Multiply an exact quotient by the divisor to recover the dividend."],
    ["Round","Keep the first digit beyond the requested place before deciding. A rounded share may not multiply back exactly."]
  ]
});
