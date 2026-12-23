import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const ratio="ratio-simplifying",share="ratio-sharing",percent="percentages-increase-decrease",shape="geometry-similar-lengths";
section("Which quantity comes first?",ratio,8,[1,2],"Label both strips before calculating. For original : new equal to a : b, multiply the original by b divided by a. Predict whether the multiplier is above or below one.",
  ["A longer rehearsal","A rehearsal changes from 50 to 70 minutes. Original : new is 5 : 7. New : original is 7 : 5. Both descriptions give a multiplier of ~7/5~ from the original."]);
ask("Two ways to report a change","A choir grows from 48 to 60 singers. Give original membership to new membership in simplest whole numbers. Then turn the strips round and explain how the language must change.",
  "rcChange",[48,4,5,1,0],[4,5],"Use the same number of singers for one part on both strips.",
  "The highest common factor of 48 and 60 is 12. Dividing gives original : new = 4 : 5.",
  "Reversing the order gives new : original = 5 : 4. The change from 48 to 60 multiplies by ~5/4~.","ordered");
ask("Expand a display","A display has 72 tiles. The designer sets original : new to 4 : 7. Give the new count and the number added. Use a second pair of equivalent terms in the model to test the result.",
  "rcChange",[72,4,7,1,0],[126,54],"The known 72 corresponds to four parts. Try 8 : 14 as a check.",
  "One part is 72 ÷ 4 = 18. Seven parts give 126 tiles.",
  "Three extra parts give 54 added tiles. With 8 : 14 each part halves, so the same total results.","ordered");

section("Choose the correct base",percent,10,[3,4],"Read a decrease as a positive amount removed when requested. A percentage change uses the original amount as its denominator. Mark the difference on the two strips.",
  ["What does the gap represent?","If original : new is 10 : 7, the gap is three of the ten original parts. The decrease is 30%. The amount left is 70% of the original."]);
ask("Use less packaging","A parcel originally uses 280 g of packaging. The new mass to original mass is 5 : 8. Give the new mass in grams and the percentage decrease. Check which strip should be longer.",
  "rcChange",[280,8,5,1,0],[175,37.5],"The ratio is given new first. Enter original to new as 8 : 5 in the model.",
  "Eight parts weigh 280 g. Five parts weigh 5 × 35 = 175 g.",
  "The reduction is three of the original eight parts. The percentage decrease is 3 ÷ 8 × 100 = 37.5%.","ordered");
ask("Return to the original","A ticket price changes in the ratio original : new = 5 : 6. It starts at $75. Give the new price in dollars and the percentage decrease needed to return from the new price to $75. Round the percentage to one decimal place.",
  "rcChange",[75,5,6,1,0],[90,16.7],"Compare the same $15 difference with each starting value. Explain why the return percentage is smaller.",
  "Each original part is $15, so six parts cost $90.",
  "To reverse the increase, divide 15 by 90 and multiply by 100. The result rounds to 16.7%, while the original increase was 20%.","ordered");

section("Find an unknown original",share,12,[5,6,7],"Try the Original, New and Difference settings in turn. A known final amount corresponds to the new term. A known change corresponds to the gap between terms.",
  ["Rebuild the two strips","A new shelf is 30 cm longer than the old one. Original : new = 7 : 9. The gap of two parts is 30 cm. Each part is 15 cm, giving 105 cm and 135 cm."]);
ask("Read backwards","After a reduction in the ratio original : new = 9 : 7, the school orders 196 folders. Give the previous order and the number removed. Check the answer by applying the reduction forwards.",
  "rcChange",[196,9,7,2,0],[252,56],"Use the New setting. Divide 196 by the seven new parts.",
  "Each part contains 28 folders. The previous nine parts contained 252.",
  "The decrease is 2 × 28 = 56. Checking ~252\\times7/9~ recovers 196.","ordered");
ask("Only the increase is known","A club gains 45 members. Its original and new membership are in ratio 8 : 11. Find the two membership counts in that order. Test what goes wrong if you select Original for the 45 members.",
  "rcChange",[45,8,11,3,0],[120,165],"Select Difference. The gain accounts for three equal parts.",
  "Each part represents 45 ÷ 3 = 15 members.",
  "The old count is 120 and the new count 165. The difference is 45, so the 45 cannot also be the initial membership.","ordered");
ask("A decrease without a starting value","A print run is cut by 84 copies and changes in the ratio original : new = 13 : 9. Find the original and new numbers. In the model make both terms 9 and explain why it rejects the change.",
  "rcChange",[84,13,9,3,0],[273,189],"The four missing parts are worth 84 copies.",
  "One part is 21 copies. Thirteen parts give 273 and nine parts give 189.",
  "Their difference is 84. Equal terms would require zero difference, contradicting the stated cut.","ordered");

section("Keep the shape",shape,9,[8],"Scale corresponding lengths by one common factor. Change the width alone first. Then apply the same change to the height and compare the two diagonals.",
  ["Test an enlargement","A 12 cm by 8 cm picture is enlarged with new : original = 3 : 2. Both dimensions multiply by 1.5. The result is 18 cm by 12 cm, with the original shape preserved."]);
ask("A screen graphic","An icon measures 18 mm by 12 mm. Its width is reduced in the ratio original : new = 3 : 2. Give the new width and the height needed to keep its shape, in mm. Explain how the diagonal checks the result.",
  "rcShape",[18,12,3,2,0],[12,8],"First scale only the width. Compare the distorted icon with the version obtained by scaling both dimensions.",
  "The common multiplier is ~2/3~. The width becomes 12 mm and the height becomes 8 mm.",
  "Both rectangles have width : height = 3 : 2. With a common corner and aligned edges, the diagonals have the same slope. A 12 by 12 icon would be square.","ordered");

section("Test a second change",percent,10,[9],"For successive changes, the first final value becomes the second original value. Multiply the two scale factors. Undoing the first change requires a reciprocal factor.",
  ["A true reversal","Use original : new = 3 : 5, then 5 : 3. The factors ~5/3~ and ~3/5~ have product 1. Any starting amount is recovered."]);
ask("A rise and a fall","A stock of 250 cards increases in the ratio original : new = 5 : 6. It then decreases in the ratio original : new = 5 : 4. Give the intermediate and final stocks. Change the second ratio to restore the starting stock and explain the difference.",
  "rcChain",[250,5,6,5,4],[300,240],"Use the new base after the increase. Compare a 20% fall with an exact reversal.",
  "The first stock is ~250\\times6/5=300~. The second stock is ~300\\times4/5=240~.",
  "The increase adds 50 and the decrease removes 60. Using 6 : 5 for the second step gives ~300\\times5/6=250~ instead.","ordered");

section("Independent check",ratio,11,[10,11,12],"Draw a pair of labelled strips for each change. Check which value is given, then confirm the result using the inverse operation.");
ask("Exit · reduce a length","A 132 cm cable is shortened in the ratio original : new = 11 : 8. Give its new length and the length removed, in centimetres.",
  "rcChange",[132,11,8,1,0],[96,36],"One part is 132 ÷ 11.",
  "Each part is 12 cm, so the new eight parts measure 96 cm.",
  "The length removed is 132 − 96 = 36 cm.","ordered");
ask("Exit · keep the proportions","A label measures 14 cm by 8 cm. Its new to original side ratio is 5 : 4. Give the two new dimensions in cm, width first, if the original width is 14 cm.",
  "rcShape",[14,8,4,5,0],[17.5,10],"The new term is larger than the old term.",
  "The multiplier is ~5/4~ and the width becomes ~14\\times5/4=17.5~ cm.",
  "Use the same factor for the other side, obtaining 10 cm.","ordered");
ask("Exit · check a sequence","A fund of $360 changes twice. The ratios original : new at each step are first 6 : 5 and then 3 : 4. Give the final value and the net increase, in dollars.",
  "rcChain",[360,6,5,3,4],[400,40],"Calculate the balance after the first reduction before increasing it.",
  "The first change gives $300. The second gives ~300\\times4/3=400~ dollars.",
  "The fund is now 400 − 360 = 40 dollars above its starting value.","ordered");

export const ratioChangeDeck=assemble(course[120],groups,cards,{model:"rcChange",seed:[60,4,5,1,0]},{
  hook:"A shop raises a price by one fifth and later cuts it by one fifth. Will the customer pay the original price?",
  objective:"Increase or decrease amounts using a stated ratio, reconstruct an original from a difference and test which changes preserve shape or undo each other.",
  success:"I can label the original and the new amount, justify the multiplier and check a result by reversing the change.",
  codes:"C1.11 / E1.11 · C1.13 / E1.13 · C4.4 / E4.4",
  homework:"Invent two ratios whose successive changes restore a starting value of 180. Then choose a second pair with the same percentage rise and fall. Draw both strip diagrams and explain the difference between the final values.",
  examples,notes:[
    ["Order","For original : new = a : b, multiply the original by ~b/a~. If the wording gives new : original, reverse the labels first."],
    ["Known difference","Count the gap between the terms. Divide the absolute change by ~|b-a|~ when the terms differ. Equal terms give no change."],
    ["Percentages","Compare the change with the original amount for that step. An increase and an equal percentage decrease act on different bases."],
    ["Similarity","To retain the shape of a rectangle, apply the same length multiplier to width and height."],
    ["Undo","Use the reciprocal multiplier. Two successive multipliers restore the original exactly when their product is one."]
  ]
});
