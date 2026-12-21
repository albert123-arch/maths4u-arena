import { checkExact, type ExactField } from "./exact-answer";
import type { NumberPrompt, NumberTopic } from "./number-lesson-index";

type Answer = [format:"number"|"set"|"product"|"digits"|"words"|"fraction", expected:string, retry:string, explanation:string];
const answers:Record<NumberTopic,Record<NumberPrompt,Answer>> = {
  classify:{
    recall:["number","-4","From level 2, two steps take you to zero. Keep moving down.","Four more steps below zero give −4."],
    first:["words","three billion six million fifty two","Read the groups from the right. The thousands group is silent.","Read 006 as six million. The last group is fifty-two."],
    second:["digits","6000000","Count the groups to the right of 006.","Two groups follow the 6. Its value is six million."],
    apply:["digits","8072000009","Keep an empty thousands group and pad seventy-two to three digits.","The four groups are 8 | 072 | 000 | 009."],
    exit:["fraction","3/8","Write 375 over 1000. Divide both by their greatest common factor.","Dividing 375 and 1000 by 125 gives 3/8."],
    transfer:["set","{2,5}","Test each radicand for a perfect square. The bar over the 2 means that it repeats forever.","Cards 2 and 5 have non-square integer radicands. The other three values are −3, two ninths and 11."],
  },
  factors:{
    recall:["number","6","How many groups of seven fit exactly into 42?","Six rows of seven hold 42 tiles."],
    first:["number","9","Which two equal whole numbers have a product of 81?","Nine rows of nine counters make 81."],
    second:["set","{1,3,9,27,81}","Start with 1 and 81, then work in pairs. Count the square root once.","The pairs are 1 and 81, 3 and 27, and 9 with itself."],
    apply:["set","{68,85,102}","Add 17 at a time. Exclude each marker outside the two limits.","Four, five and six steps give 68, 85 and 102 metres. The next marker is at 119."],
    exit:["number","1","Count distinct factors. Repeating the same factor does not give a second one.","The only positive factor is 1, so 1 is neither prime nor composite."],
    transfer:["set","{97}","Try each prime up to the square root. A test for divisibility by 7 is important here.","91 and 119 are 7 times 13 and 7 times 17. None of 2, 3, 5 and 7 divides 97. Its square root is below 10."],
  },
  "prime-products":{
    recall:["number","11","The two branches must multiply to give 132.","12 times 11 is 132."],
    first:["number","2","Each of the two sixes splits into 2 and 3.","Each six contributes one 3. The remaining branch is 11."],
    second:["product","396","Follow both sixes down to primes and include the other branch. Give each prime just one base.","The leaves are two 2s, two 3s and one 11. Their product is 4 times 9 times 11."],
    apply:["number","3","Divide by the cube of 2 and by 5 before counting factors of 3.","Dividing 1080 by 40 leaves 27, which is 3 cubed."],
    exit:["product","450","Split 18 and 25 separately. Combine repeated primes with ^ and join factors with *.","18 gives one 2 and two 3s. The 25 gives two 5s. The check is 2 times 9 times 25."],
    transfer:["number","3","Each prime needs an even number of copies. Pair matching leaves and supply only the missing partners.","300 has two 2s, one 3 and two 5s. Another 3 gives 900, the square of 30."],
  },
  "hcf-lcm":{
    recall:["number","5","Divide the longer length by the piece length.","Five pieces of 6 cm use all 30 cm."],
    first:["number","26","Look for the largest divisor shared by both lengths. Check for a common prime beyond 2.","Both lengths contain 2 and 13. The remaining factors 3 and 5 have no common prime."],
    second:["number","8","Divide each rod length by the longest piece, then add the counts.","The rods give 3 and 5 pieces, making 8 in all."],
    apply:["number","112","List positive multiples of 28 until one is divisible by 16. Exclude zero.","Seven blue intervals match four amber intervals. Add 1 minute 52 seconds to reach 10:00:42."],
    exit:["number","57","The number of packs must divide both card counts exactly. Try the difference of the two totals.","Every common divisor divides the difference, 57. This gives 57 packs, each with 2 red and 3 blue cards."],
    transfer:["number","50","First identify a shared start in the lists. Add the period of joint repeats to that time.","The first shared ring is at 20 minutes. The period is 30 minutes, so the next is at minute 50."],
  },
  "powers-and-reciprocals":{
    recall:["number","49","Count seven rows in one layer. Do not include the height yet.","Seven rows of seven cubes give 49 in a layer."],
    first:["number","12","Find two consecutive squares around 149. Use the smaller base.","144 is less than 149 and 169 is greater, so the root lies between 12 and 13."],
    second:["number","-7","A negative cube needs a negative base. Try the cubes near 343.","Three factors of −7 give −343."],
    apply:["fraction","-9/14","A positive multiplier would leave a negative product. Keep the sign and swap numerator and denominator.","The two negatives cancel and the numerator and denominator both equal 126."],
    exit:["number","4","Find a multiplier that makes one quarter equal to one.","Four quarters make one. In contrast, multiplying zero by any number still gives zero."],
    transfer:["number","2","Find the square root and the cube root separately. Divide the first length by the second.","The square has side 8 and the cube has edge 4. The square side is twice the cube edge."],
  },
};

function matches([format,expected]:Answer, value:string) {
  const raw=value.trim();
  if (format==="words") {
    const words=raw.toLowerCase().replace(/\.$/,"").replace(/[,\s-]+/g," ").replace(/ million and /," million ");
    return words===expected;
  }
  if (format==="digits") {
    return /^\d+$|^\d{1,3}(?:,\d{3})+$|^\d{1,3}(?:[ \u00a0\u202f]\d{3})+$/.test(raw)
      && raw.replace(/\D/g,"")===expected;
  }
  if (format==="fraction") {
    return raw.replace(/−/g,"-").replace(/\s*\/\s*/g,"/")===expected;
  }
  const field:ExactField={type:format==="set"?"set":"number",expected,key:"answer",label:"Answer"};
  if (format==="product") field.igcse_format={kind:"prime-product",indexForm:true};
  return checkExact(field,raw);
}

export function checkNumberStep(topic:NumberTopic,key:string,value:string) {
  const entries=answers[topic];
  if (!Object.hasOwn(entries,key)) return;
  const entry=entries[key as NumberPrompt];
  let correct=false;
  try { correct=matches(entry,value); }
  catch { /* An unfinished expression should still receive the relevant prompt. */ }
  return {correct,feedback:correct ? "Correct. "+entry[3] : entry[2]};
}
