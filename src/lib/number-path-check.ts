import {checkExact} from "./exact-answer";
import {numberEdition,type CheckKey} from "./number-path";

export const cases:Record<string,CheckKey>={
  "igcse-0580-money-totals-and-change":["5.9","The two lines cost 5.55 and 4.80 dollars. After the voucher the bill is 9.10 dollars, leaving 5.90 dollars."],
  "igcse-0580-money-exchange-rates":["92","The conversion gives 95 crowns. Deducting 3 crowns leaves 92."],
  "igcse-0580-money-simple-interest":["102","The annual addition is 34 dollars. Three additions give 102 dollars in interest."],
  "igcse-0580-money-compound-interest":["1323","After one year the balance is 1260 dollars. The next gain is 63 dollars, giving 1323 dollars."],
  "igcse-0580-time-units":["385","Five minutes give 300 seconds. The remaining 48 and 37 seconds add 85 more."],
  "igcse-0580-time-clocks":["160","The hands show 2.40 p.m., or 14 40. This is 2 hours 40 minutes after noon."],
  "igcse-0580-time-elapsed":["153","There are 74 minutes before midnight and 79 after it. Their sum is 153 minutes."],
  "igcse-0580-time-timetables":["18","Arrival is 11 15 on the original clock and 12 00 locally. The bus leaves 18 minutes later."],
  "igcse-0580-calc-enter-expressions":["12","The numerator is 84 and the denominator is 7. The quotient is 12."],
  "igcse-0580-calc-read-display":["0.608","The display represents 0.000608 m. This is 0.608 mm."],
  "igcse-0580-calc-precision-and-checking":["168","The multiplier 39 cancels the divisor 13 and leaves a factor of 3. Three times 56 is 168."],
  "igcse-0580-calc-money-and-time-display":["147","Two hours give 120 minutes and 0.45 hour gives 27 minutes. Together they give 147 minutes."],
  "igcse-0580-percentages-amounts":["276","The extra 15% is 36 parcels. Adding this to 240 gives 276."],
  "igcse-0580-percentages-increase-decrease":["42.3","The profit is 6.30 dollars. Add it to the cost to obtain 42.30 dollars."],
  "igcse-0580-percentages-change-and-points":["25","The increase is 8 percentage points. Relative to 32 this is one quarter, or 25%."],
  "igcse-0580-percentages-reverse":["81","The payment represents 85% of the original. Dividing 68.85 by 0.85 gives 81 dollars."],
  "igcse-0580-percentages-successive":["391","The new total is 460. The fall removes 69 members, leaving 391."],
  "igcse-0580-rates-pay-exchange":["41.4","Two hours earn 36.80 dollars and a quarter of an hour adds 4.60 dollars. The total is 41.40 dollars."],
  "igcse-0580-rates-flow-fuel":["9","The trip needs 21.6 litres. At 2.4 litres per minute it takes 9 minutes to supply that volume."],
  "igcse-0580-rates-compound-measures":["4500","Dividing 540 by 0.12 gives 4500 newtons per square metre, or 4500 pascals."],
  "igcse-0580-rates-speed-units":["49.5","The speed is 13.75 metres per second. Multiplying by 3.6 gives 49.5 kilometres per hour."],
  "igcse-0580-rates-average-journeys":["20","The total distance is 25 km. The full 75 minutes is 1.25 hours, giving 20 kilometres per hour."],
  "igcse-0580-ratio-simplifying":["8","Dividing 450, 1200 and 150 by 150 gives 3 to 8 to 1."],
  "igcse-0580-ratio-sharing":["98","The difference of four parts is 28. Fourteen parts at 7 tickets each give 98 tickets."],
  "igcse-0580-ratio-scale":["1.9","The trail is 190 000 cm long. Dividing by 100 000 gives 1.9 km."],
  "igcse-0580-ratio-best-value":["20","The unit costs are 440 and 420 cents per kilogram. The larger bag saves 20 cents per kilogram."],
  "igcse-0580-bounds-single-measurements":["18.35","Half of 0.1 is 0.05. Subtracting it from 18.4 gives 18.35 metres."],
  "igcse-0580-bounds-error-intervals":["654","The possible values start at 645 g and stay below 655 g. The greatest whole value is 654 g."],
  "igcse-0580-bounds-sums-products":["1168.75","The upper endpoints are 42.5 and 27.5. Their product is 1168.75. The true area is strictly below that value."],
  "igcse-0580-bounds-quotients-decisions":["13","Use 84.5 metres and 6.5 seconds. Their quotient is 13 metres per second, an upper boundary."],
  "igcse-0580-estimation-rounding-places":["12.9","The midpoint between 12.9 and 13.0 is 12.95. The measured value lies just below it."],
  "igcse-0580-estimation-significant-figures":["0.00796","Keep 7, 9 and 6. The following digit is 4, so the rounded value is 0.00796."],
  "igcse-0580-estimation-estimate-calculations":["200","The estimate is 50 times 80 divided by 20, giving 200."],
  "igcse-0580-estimation-appropriate-accuracy":["5","Four tins hold only 16 litres. Five tins cover the whole mural."],
  "igcse-0580-standard-form-large-numbers":["8","The coefficient is 3.08. The decimal point moves eight places, so the exponent is 8."],
  "igcse-0580-standard-form-small-numbers":["-5","Moving the point five places to the right gives 8.06. Scaling it back requires an exponent of −5."],
  "igcse-0580-standard-form-multiply-divide":["4","The first product is 28 times ten cubed. Exchanging 28 for 2.8 increases the exponent by one."],
  "igcse-0580-standard-form-add-subtract":["7","The difference is 10.3 minus 9.6 ten-thousands, or 7000. In standard form the coefficient is 7."],
  "igcse-0580-indices-integer-laws":["10","Squaring a group of three fives gives six fives. Four more give ten."],
  "igcse-0580-indices-zero-negative":["36","The numerator is 1 and the divisor is one thirty-sixth. The quotient is 36."],
  "igcse-0580-indices-mixed-integer":["4","There are twelve factors of 2 in the numerator and ten in the denominator. Two factors remain, giving 4."],
  "igcse-0580-indices-fractional-extended":["1/25","The cube root of 125 is 5. Squaring gives 25, then the negative sign on the index gives its reciprocal."],
  "igcse-0580-operations-signed":["-2","The uncorrected temperature is 5 degrees. Taking away 7 gives −2 degrees."],
  "igcse-0580-operations-decimal-add-subtract":["1.675","In millilitres the calculation is 2050 minus 675 plus 300. The result is 1675 millilitres."],
  "igcse-0580-operations-decimal-multiply-divide":["60","Both lengths can be converted to millimetres. Dividing 2700 by 45 gives 60."],
  "igcse-0580-operations-fraction-add-subtract":["41","The walk covers 56 twenty-fourths, with 15 on the bridge. Subtract to obtain 41."],
  "igcse-0580-operations-fraction-multiply-divide":["12","There are 60 sixteenths of a metre. Five per frame gives 12 frames."],
  "igcse-0580-operations-operation-order":["-10","The bracket gives 36. Dividing by 6 gives 6. Subtracting 16 leaves −10."],
  "igcse-0580-ordering-signed-values":["5","The permitted values are −6, −5, −4, −3 and −2."],
  "igcse-0580-ordering-same-form":["805","The three lengths in ascending order are 800, 805 and 810 mm."],
  "igcse-0580-ordering-mixed-forms":["62.45","In ascending order the percentages are 62.4, 62.45 and 62.5."],
  "igcse-0580-fdp-fraction-forms":["29","Three trays contain 24 eighths. The extra five give 29 eighths."],
  "igcse-0580-fdp-terminating-decimals":["0.6875","Multiply both parts by 625 to obtain 6875 ten-thousandths, or 0.6875."],
  "igcse-0580-fdp-percentages":["37.5","The share is three eighths. Three eighths of 100 is 37.5."],
  "igcse-0580-fdp-recurring":["110","The difference is 243, so 990x equals 243. Dividing numerator and denominator by 9 gives 27 over 110."],
  "igcse-0580-powers-squares":["29","The side grows from 14 to 15. The difference between 225 and 196 is 29."],
  "igcse-0580-powers-cubes":["100","A layer holds 25 blocks. Four layers remain, giving 100 blocks."],
  "igcse-0580-powers-higher":["5","The square root of 625 is 25 and the square root of 25 is 5."],
  "igcse-0580-powers-mixed":["-11","The cube is −27 and the square is 16. Their sum is −11."],
  "igcse-0580-sets-notation":["4","The eligible numbers are 9, 12, 15 and 18. The lower endpoint is excluded."],
  "igcse-0580-sets-two-regions":["3","The odd numbers are 1, 3, 5, 7 and 9. Removing multiples of three leaves 1, 5 and 7."],
  "igcse-0580-sets-two-counts":["8","There are 37 visitors in at least one activity. Adding 23 and 22 counts eight visitors twice."],
  "igcse-0580-sets-three-regions":["21","The pair totals include 4 in all three. Remove 4 from each, then add 9, 7 and 5."],
};

export function checkInvestigation(id:string,chapter:string,version:string,answer:string) {
  if (numberEdition(id,version)?.chapter!==chapter || !Object.hasOwn(cases,id)) return;
  const [expected,reason]=cases[id];
  const type=expected.startsWith("{")?"set":"number";
  try {
    if (checkExact({type,key:"answer",label:"Answer",expected},answer)) return {correct:true,feedback:"Correct. "+reason};
  } catch { /* Let the learner complete the expression. */ }
  return {correct:false,feedback:"Try again. Check which quantity you need, or open the next hint."};
}
