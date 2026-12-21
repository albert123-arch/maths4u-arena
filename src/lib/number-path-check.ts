import {checkExact} from "./exact-answer";
import {numberEdition,type CheckKey} from "./number-path";

export const cases:Record<string,CheckKey>={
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
