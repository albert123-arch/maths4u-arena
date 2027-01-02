import {advancedLessons} from "./public-advanced-lessons";
import {assemble} from "./public-lesson";
import {p3ParametricDeck as source} from "./public-p3-parametric-deck";

// Only the last question on composite coordinates needs a Paper 2 alternative.
const cards=source.fullLesson.slice();
cards[14]={
  n:15,title:"Opposite directions at the same instant",
  prompt:"A point has coordinates ~x=2t-e^{2t}~ and ~y=t+e^t~. Find ~dy/dx~ when ~t=\\ln 2~.",
  model:"p3ParamExp",seed:[0,1,0,0],answer:"-1/2",format:"value",
  hint:"Write down both rates before setting ~e^t=2~. The horizontal rate can be negative.",
  steps:[
    "Differentiate with respect to the same parameter. The horizontal rate is ~2-2e^{2t}~ and the vertical rate is ~1+e^t~.",
    "At ~t=\\ln 2~, we have ~e^{2t}=4~. The rates are ~2-8=-6~ and ~1+2=3~.",
    "Divide the vertical rate by the non-zero horizontal rate. This gives ~dy/dx=3/(-6)=-1/2~. Moving left and up agrees with the negative slope."
  ]
};
const {groups,intro,hook,objective,success,homework,examples,notes}=source;
export const p2ParametricDeck=assemble(advancedLessons.find(l=>l.id==="p2Parametric")!,
  groups,cards,intro,{hook,objective,success,homework,examples,notes,
    codes:"9709 P2 · 2.4 Differentiation · Parametric differentiation"
  });
