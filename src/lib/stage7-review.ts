import { stageSevenLessonNumbers, stageSevenPath } from "./stage-seven-navigation";

// Columns are retrieval, representation, earlier skill, reasoning, method choice, delayed recall.
// A checkpoint keeps its own lesson, marking policy and progress identity.
const slots: [string,string,string][][] = [
  [["1.3","s2-try-1","A square board"],["1.2","apply-dive","Diver’s log"],["1.1","s2-try-1","An exact value"],
   ["1.4","apply-packs","Pack the cards"],["1.4","apply-festival","Festival jobs"],["1.3","apply-edges","Tile and cube"]],
  [["2.1","s2-try-1","Collect the terms"],["2.2","apply-machine","The extra three"],["1.2","s2-try-1","A change of level"],
   ["2.1","apply-paint","The missing patch"],["2.3","apply-ribbon","Medal ribbons"],["2.3","apply-limit","A parcel"]],
  [["3.1","symmetry-fold","Sam’s claim"],["3.5","apply-towers","Camera views"],["2.3","s2-try-1","Three pieces"],
   ["3.6","apply-reasons","Two explanations"],["3.1","symmetry-badges","Match the badges"],["3.1","symmetry-kite","A new kite"]],
  [["4.1","s2-try-1","Compare the values"],["4.2","apply-thaw","Morning sensor"],["3.5","apply-wrap","A cardboard box"],
   ["4.3","fraction-repair","Check a shortcut"],["4.3","fraction-story","Choose a plan"],["4.3","fraction-length","Craft table"]],
  [["5.1","s2-try-1","Tokens"],["5.2","s2-try-1","A class record"],["4.1","apply-tank","Water tank"],
   ["5.2","apply-trials","A surprise"],["5.1","apply-spin","Two games"],["5.2","s3-try-1","Two classes"]],
  [["6.1","apply-tiles","A growing border"],["6.3","apply-axes","Two fences"],["5.2","s1-try-1","A jar of tokens"],
   ["6.4","apply-flat","Two stories"],["6.2","apply-six","Hotel bill"],["6.2","apply-scanner","A faulty scanner"]],
  [["7.2","s1-try-1","A vertex"],["7.1","apply-shift","Two markers"],["4.4","apply-prints","A receipt"],
   ["7.2","apply-turn","A sign on a pivot"],["7.1","apply-trail","A new path"],["7.2","s3-try-1","A design"]],
  [["8.2","apply-clubs","Club badges"],["8.3","apply-lunch","Café poster"],["5.1","s1-try-1","A bag of beads"],
   ["8.4","apply-library","A library claim"],["8.4","apply-shade","A courtyard"],["8.5","puzzle-frequency","Another puzzle club"]],
];
const lessons=new Map([...stageSevenLessonNumbers].map(([id,number])=>[number,id]));
export const stage7Reviews=slots.map((rows,i)=>rows.map(([number,key,title],j)=>{
  const lesson=lessons.get(number)!;
  const check=/^s\d-/.test(key)?key:"s7-"+key;
  const code=(i+1)+"-"+(j+1);
  return {chapter:i+1,slot:j+1,lesson,check,title,code,
    href:stageSevenPath+"/topics/"+lesson+"?s7review="+code+"#study-check-"+check};
}));
