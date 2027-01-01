import {advancedLessons} from "./public-advanced-lessons";
import type {FMBankedModel} from "./public-fm-banked-roads-and-limiting-speeds-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMBankedModel>();
const a="fmBankedSmooth",b="fmBankedSign",c="fmBankedLow",d="fmBankedHigh",e="fmBankedWindow";
const start=(...v:number[])=>[...v,0];

section("The speed that needs no friction",undefined,10,[1,2,4],
  "Model a vehicle as a particle moving steadily on a banked circular road. The outer edge is higher. The angle ~\\alpha~ is measured from the horizontal, and r is the horizontal orbit radius. Use ~g=10~ metres per second squared. With no friction the normal N supplies ~N\\cos\\alpha=mg~ vertically and ~N\\sin\\alpha=mv^2/r~ inwards. Division gives ~v_0^2=rg\\tan\\alpha~. Call this the design speed.",
  ["Choose a gradient","A scale track has horizontal radius 18 m. It must allow motion at 6 m/s without friction. Then ~\\tan\\alpha=36/(18\\times10)=1/5~. The outer edge must rise 1 m for every 5 m measured horizontally across the bank. A steeper gradient at the same radius would require a higher design speed."]);
ask("Read the normal","A road rises outwards. Which direction does its normal on a small vehicle point in the vertical section through the centre?",
  a,start(0,0,0),"Inwards and up","Draw a perpendicular to the road surface.",
  "The road pushes away from its upper face. The upward perpendicular leans towards the lower, inner side.",
  "Its components act upwards and inwards.",["Outwards and up","Inwards and up","Vertically upwards"]);
ask("Calculate the design parameter","A smooth road has gradient 0.5. Let ~q=v^2/(rg)~. Find q for steady horizontal circular motion.",
  a,start(4,0,0),"1/2","Divide the horizontal equation by the vertical equation.",
  "The ratio of the normal components is ~\\tan\\alpha=q~.",
  "The road gradient is its tangent, so ~q=1/2~.");
ask("Design speed squared","A circular road of horizontal radius 40 m has gradient 0.75. With ~g=10~, find the square of the speed in m/s at which lateral friction is zero.",
  a,start(6,1,0),300,"Use the horizontal radius.",
  "~v_0^2=40(10)(0.75)~.",
  "The squared design speed is 300 square metres per second squared.");
ask("Double the radius","A smooth track has radius 80 m and gradient 0.5. Find the speed in m/s for a steady turn, using ~g=10~.",
  a,start(4,0,1),20,"A speed requires a positive square root.",
  "~v_0^2=80(10)(0.5)=400~.",
  "Hence ~v_0=20~ m/s.");
ask("Infer a radius","A model vehicle can turn at 12 m/s without needing friction on a road whose outer edge rises 2 m over a 5 m horizontal run. Use ~g=10~. Find the horizontal radius in metres.",
  a,start(8,0,1),36,"Take rise divided by horizontal run.",
  "~144=10r(2/5)=4r~.",
  "This gives ~r=36~ m.");

section("Find the signed friction at one speed",undefined,10,[6,7,9,10],
  "Take F positive down the bank, which is inwards and downwards. Write ~c=\\cos\\alpha~, ~s=\\sin\\alpha~ and ~q=v^2/(rg)~. Vertical balance is ~Nc-Fs=mg~. Inward resolution gives ~Ns+Fc=mgq~. Multiplying and adding to eliminate F gives ~N=mg(c+qs)~. Eliminating N gives ~F=mg(qc-s)~. A negative F acts up the bank.",
  ["A slow vehicle on a steep track","A 3 kg model turns with ~q=1/4~ on a bank with ~c=4/5~, ~s=3/5~. Then ~N=30(0.8+0.15)=28.5~ N and ~F=30(0.2-0.6)=-12~ N. Friction is 12 N up the bank. The least coefficient is ~12/28.5=8/19~. Checking vertically, ~28.5(0.8)+12(0.6)=30~ N."]);
ask("At very low speed","A model vehicle is held at rest on a bank with its outer edge higher. No force other than weight and contact acts. Which way must friction act?",
  b,start(0,0,0),"Up the bank","Consider impending slip without friction.",
  "Gravity tends to make the vehicle slide down the bank towards the centre.",
  "To hold it still, static friction must act up the bank.",["Up the bank","Down the bank","Vertically down"]);
ask("Sign the friction","A 2 kg model moves with ~q=1/2~ on a bank with sine 3/5 and cosine 4/5. Take ~g=10~ and down the slope positive. Find F in N.",
  b,start(4,0,0),-4,"Resolve the required contact force along the road.",
  "~F=20((1/2)(4/5)-3/5)~.",
  "Thus ~F=-4~ N, an uphill force.");
ask("Components above design speed","A 2 kg particle on a bank with gradient 3/4 has ~q=1~. With ~g=10~ and friction positive down the bank, give N and F in N, in that order.",
  b,start(8,0,0),[28,4],"The cosine is 4/5 and the sine is 3/5.",
  "~N=20(4/5+3/5)=28~ N.",
  "~F=20(4/5-3/5)=4~ N. This acts inwards and downwards.","ordered");
ask("A steeper bank","A 4 kg model has ~q=5/8~ and the bank gradient is 4/3. Find the required normal force in N for ~g=10~.",
  b,start(5,1,1),44,"For this bank the cosine is 3/5.",
  "~N=40(3/5+(5/8)(4/5))~.",
  "Therefore ~N=40(1.1)=44~ N. The normal exceeds the weight here.");
ask("Recover the least coefficient","On a bank with gradient 3/4 a vehicle has ~q=3/2~. Find the least coefficient of friction for that speed.",
  b,start(12,0,1),"6/17","Divide the magnitudes of the friction and normal components.",
  "With ~t=\\tan\\alpha~, the ratio is ~\\lvert q-t\\rvert/(1+qt)~.",
  "Substitution gives ~(3/4)/(17/8)=6/17~. Equality is limiting.");

section("The lower speed bound",undefined,11,[11,12,14,15],
  "Put ~t=\\tan\\alpha~. Since the required normal is positive, ~\\lvert F\\rvert\\le\\mu N~ becomes ~\\lvert q-t\\rvert\\le\\mu(1+qt)~. The uphill friction boundary gives ~q(1+\\mu t)\\ge t-\\mu~. Thus ~q_{\\min}=\\max(0,(t-\\mu)/(1+\\mu t))~. When ~\\mu\\ge t~ the surface can hold the particle even at rest.",
  ["A non-zero minimum","For ~t=1/2~ and ~\\mu=1/4~, ~q_{\\min}=(1/2-1/4)/(1+1/8)=2/9~. On a radius of 45 m with ~g=10~, the minimum speed is ~\\sqrt{450(2/9)}=10~ m/s. At the boundary, friction acts up the bank to prevent inward slip."]);
ask("Can the model park?","The gradient is 1/2 and the friction coefficient is 1/4. Can contact alone balance the weight at rest?",
  c,start(0,0,0),"No, uphill friction is insufficient","Substitute zero for q in the friction test.",
  "At rest, ~\\lvert 0-t\\rvert\\le\\mu~ requires ~t\\le\\mu~.",
  "Here ~1/2>1/4~, so the model would tend to slide down.",["Yes, with zero friction","Yes, with limiting friction","No, uphill friction is insufficient"]);
ask("Lower bound on q","A bank has gradient 3/4 and coefficient 1/4. Find the smallest allowed q.",
  c,start(3,1,0),"8/19","Use the uphill limiting condition.",
  "~q(1+3/16)\\ge3/4-1/4=1/2~.",
  "Dividing by ~19/16~ gives ~q_{\\min}=8/19~.");
ask("Remove an algebraic lower bound","A bank has gradient 1/2 and coefficient 0.8. Find the smallest possible q, including rest.",
  c,start(2,0,1),0,"A negative algebraic bound does not require an imaginary speed.",
  "The numerator ~1/2-0.8~ is negative. The denominator is positive.",
  "Since ~q\\ge0~ and parking is possible, the minimum is zero.");
ask("Convert the lower bound","A bank of gradient 3/4 has coefficient 1/4 and horizontal radius 95 m. With ~g=10~, find the minimum steady speed in m/s.",
  c,start(4,1,0),20,"Convert ~q_{\\min}~ into a squared speed.",
  "The lower bound is ~(3/4-1/4)/(1+3/16)=8/19~.",
  "~v_{\\min}=\\sqrt{950(8/19)}=\\sqrt{400}=20~ m/s.");
ask("Infer the coefficient at rest","A stationary particle is on the point of sliding down a bank of gradient 0.75. Find the coefficient.",
  c,start(1,1,1),"3/4","Use the rest condition at equality.",
  "At ~q=0~, the required magnitude ratio is ~t/(1+0)=t~.",
  "Limiting friction at rest gives ~\\mu=t=3/4~.");

section("The upper speed bound",undefined,10,[16,17,19],
  "For a fast vehicle friction acts down the slope. The other inequality is ~q(1-\\mu t)\\le t+\\mu~. If ~\\mu t<1~, divide by the positive coefficient to get ~q_{\\max}=(t+\\mu)/(1-\\mu t)~. If ~\\mu t\\ge1~, every non-negative q satisfies this upper inequality. There is no finite upper bound in this ideal particle model. The lower bound must still be checked.",
  ["A finite upper speed","Take ~t=1/2~, ~\\mu=1/4~. Then ~q_{\\max}=(3/4)/(7/8)=6/7~. For a radius of 105 m with ~g=10~, ~v_{\\max}=\\sqrt{1050(6/7)}=30~ m/s. Friction acts down the slope at the upper limit."]);
ask("Which inequality controls high speeds?","With ~q=v^2/(rg)~ and gradient t, which quantity is the coefficient of q on the left of the upper inequality ~q(\\ldots)\\le t+\\mu~?",
  d,start(0,0,0),"One minus the product of coefficient and gradient","Start with ~q-t\\le\\mu(1+qt)~.",
  "Move ~\\mu qt~ to the left and t to the right.",
  "This gives ~q(1-\\mu t)\\le t+\\mu~.",["One plus the product of coefficient and gradient","One minus the product of coefficient and gradient","The gradient alone"]);
ask("A 45 degree bank","A model track has gradient 1 and coefficient 0.25. Find the greatest q.",
  d,start(13,1,0),"5/3","Check the sign of the denominator first.",
  "~1-\\mu t=3/4>0~.",
  "Thus ~q_{\\max}=(5/4)/(3/4)=5/3~.");
ask("Do not divide by zero","With gradient 1 and coefficient 1, which q values satisfy the upper inequality?",
  d,start(16,1,1),"Every non-negative q","Substitute into the inequality before dividing.",
  "~q(1-1)\\le1+1~ reduces to ~0\\le2~.",
  "It is true for every non-negative q. The ideal model places no finite upper bound here.",["Every non-negative q","Only zero","Only q below one"]);
ask("Keep the other limit","An ideal bank has gradient 2 and coefficient 0.75. The product exceeds one. Find the least possible q.",
  d,start(15,1,1),"1/2","Losing the upper restriction leaves the lower inequality.",
  "~q_{\\min}=(2-0.75)/(1+1.5)~.",
  "Thus ~q_{\\min}=1.25/2.5=1/2~. There is no finite upper bound.");
ask("A rougher track","A bank of gradient 0.5 has coefficient 1. Find the greatest q.",
  d,start(11,0,1),3,"Compute ~1-\\mu t~.",
  "~q(1-0.5)\\le1.5~.",
  "Hence ~q\\le3~. This finite bound is beyond the model rail, which stops at 2.");

section("Intersect and convert",undefined,12,[21,22,24,26],
  "Use both friction inequalities and ~q\\ge0~. Convert endpoints only after finding the feasible interval. The function ~v=\\sqrt{rgq}~ is increasing for non-negative q. On a fixed bank the q interval is independent of mass and radius. A change of radius scales each speed by the square root of the radius ratio.",
  ["A full interval","For gradient 2/3 and coefficient 1/3 the bounds are ~q_{\\min}=(1/3)/(11/9)=3/11~ and ~q_{\\max}=1/(7/9)=9/7~. If ~rg=770~, the speed interval in m/s is ~\\sqrt{210}\\le v\\le3\\sqrt{110}~. The design speed lies strictly inside it."]);
ask("A complete dimensionless interval","The road gradient is 3/4 and the coefficient is 1/3. Give the smallest and largest possible values of q.",
  e,start(0,0,0),["1/3","13/9"],"Resolve the uphill and downhill limiting cases separately.",
  "The lower bound is ~(3/4-1/3)/(1+1/4)=1/3~.",
  "The upper bound is ~(3/4+1/3)/(1-1/4)=13/9~.","ordered");
ask("Increase grip","A bank with gradient 3/4 has coefficient 1/2. Give the endpoints of the q interval, smaller first.",
  e,start(8,1,0),["2/11",2],"Keep the two denominators distinct.",
  "The lower endpoint is ~(1/4)/(11/8)=2/11~.",
  "The upper endpoint is ~(5/4)/(5/8)=2~.","ordered");
ask("Convert the upper endpoint","A model track has radius 40 m, gradient 3/4 and coefficient 1/2. Use ~g=10~. If the maximum speed is ~k\\sqrt2~ m/s, find k.",
  e,start(16,1,1),20,"Find the maximum q first.",
  "~q_{\\max}=(3/4+1/2)/(1-3/8)=2~.",
  "~v_{\\max}=\\sqrt{40(10)(2)}=20\\sqrt2~ m/s.");
ask("What does mass change?","Two model vehicles of masses 2 kg and 5 kg take the same banked curve at the same speed. They have the same coefficient. Give the ratio of the larger to the smaller required normal force.",
  e,start(6,0,0),"5/2","Keep speed, bank angle and radius fixed.",
  "The factor ~g(c+qs)~ is common. Thus ~N=mg(c+qs)~ is proportional to m.",
  "The ratio is ~5/2~. The required coefficient remains unchanged.");
ask("Invert the upper limit","A track with gradient 1/2 has a finite upper limit of ~q=1~. Find the coefficient.",
  e,start(4,0,1),"1/3","At the upper boundary friction points down the bank.",
  "~1-1/2=\\mu(1+1/2)~.",
  "Solving gives ~\\mu=1/3~. The product ~\\mu t=1/6~ is below one.");
ask("Survive two speeds","A gradient 3/4 bank must support steady travel at both ~q=1/4~ and ~q=3/2~. Find the least common coefficient.",
  e,start(10,1,0),"8/19","Evaluate the required friction ratio at each speed.",
  "The slow case requires ~(1/2)/(19/16)=8/19~. The fast case requires ~(3/4)/(17/8)=6/17~.",
  "The larger value is ~8/19~. The required friction reverses direction between these trials.");
ask("Resize the track","A family of tracks has the same gradient and coefficient, with a finite positive upper speed. The radius changes from 20 m to 45 m. Find the factor by which the upper speed changes.",
  e,start(8,1,1),"3/2","The upper q is the same.",
  "The speed ratio is ~\\sqrt{45/20}~.",
  "Taking the positive square root gives ~3/2~.");

section("Exit · check the force direction",undefined,7,[28,29,30],
  "Predict whether friction points up or down before solving. Compare q with the slope t, compute the ratio required and check the bound. State when an unbounded answer is a feature of the idealised model.",
  ["Test a single speed","On a 50 m track with gradient 1/2 a model goes at 20 m/s. With ~g=10~, ~q=0.8~. Since ~q>t~, friction acts down the bank. It needs ~\\mu\\ge(0.8-0.5)/(1+0.4)=3/14~. A coefficient of 0.2 is insufficient."]);
ask("Exit · an uphill force","A 4 kg vehicle moves on a bank of gradient 3/4 with ~q=1/2~. Take ~g=10~ and down the bank as positive. Give the signed friction in N.",
  b,start(4,0,1),-8,"Use the along-slope component of the contact force.",
  "~F=40((1/2)(4/5)-3/5)~.",
  "Hence ~F=-8~ N, acting up the bank.");
ask("Exit · recover the gradient","On a smooth curve of horizontal radius 50 m, a steady speed of 15 m/s requires no friction. Use ~g=10~. Find the gradient.",
  a,start(8,1,1),"9/20","Use the ratio of inward to vertical acceleration demand.",
  "~t=v^2/(rg)=225/500~.",
  "Simplifying gives ~t=9/20~.");
ask("Exit · two exact bounds","A track has gradient 1/2 and coefficient 1/5. Give the smallest and largest possible values of ~v^2/(rg)~.",
  e,start(10,0,1),["3/11","7/9"],"Use opposite signs at the two endpoints.",
  "The lower endpoint is ~(3/10)/(11/10)=3/11~.",
  "The upper endpoint is ~(7/10)/(9/10)=7/9~.","ordered");

export const fmBankedDeck=assemble(advancedLessons.find(l=>l.id==="fmBanked")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A banked track can need friction in opposite directions at two steady speeds. Where does the reversal happen?",
  objective:"Derive the design speed, calculate signed friction and determine both limits of the steady speed interval.",
  success:"I can distinguish a lower limit of zero from an absent upper limit and check the sign before dividing an inequality.",
  codes:"9231 Further Mechanics · Circular motion · 3.3",
  homework:"Use a road of horizontal radius 32 m, gradient 3/4 and coefficient 1/4. Take g = 10 metres per second squared. Find the friction-free speed. Find the least and greatest squared speeds. For a 5 kg model at 16 m/s, find the signed friction and the normal and check whether the speed is feasible.",
  examples,notes:[
    ["Axes","Inwards is horizontal towards the centre. Upwards is vertical."],
    ["Convention","Positive friction acts down the bank in this model."],
    ["Design","At the friction-free speed q equals the gradient."],
    ["Limits","Clip a negative lower bound to zero and test the sign in the upper inequality."],
    ["Conversion","Multiply q by the radius and g, then take the positive square root."]
  ]
});
