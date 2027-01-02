import {advancedLessons} from "./public-advanced-lessons";
import {assemble,type Card} from "./public-lesson";
import {p3StandardIntegralsDeck as source} from "./public-p3-standard-integrals-deck";

const cards=source.fullLesson.slice(),groups=source.groups.slice(),examples=source.examples.slice();
groups[4]={...groups[4],title:"From a rate to a final value",
  aim:"When ~F'=f~ on the interval, ~F(b)=F(a)+\\int_a^b f(x)\\,dx~. The integral measures signed change. Reversing the limits reverses its sign. Different starting values give the same change for the same rate."};
examples[4]=["Returning to the initial level",
  "A float starts at height 2 and has rate ~\\pi\\cos(\\pi t)~. A primitive is ~\\sin(\\pi t)~, zero at the start. Its height is ~2+\\sin(\\pi t)~. It reaches 3 at ~t=1/2~ and returns to 2 at ~t=1~. The two changes, 1 and ~-1~, cancel."];
function net(n:number,probe:number,initial:number,plot:number,question:Omit<Card,"n"|"seed"|"model">){
  cards[n-1]={n,model:"p2NetChange",seed:[probe,initial,plot,0],...question};
}
net(21,4,1,0,{
  title:"Read a rise from the rate",prompt:"A gauge starts at ~F(0)=1~. Its rate is ~F'(x)=\\pi\\cos(\\pi x)~. Find ~F(1/2)~.",
  hint:"Add the signed change to the reading at zero.",answer:"2",format:"value",
  steps:[
    "A primitive of the rate is ~\\sin(\\pi x)~. The factor ~\\pi~ is supplied when the inside is differentiated.",
    "The rise is ~\\sin(\\pi/2)-\\sin0=1~. Add it to the initial value to get ~F(1/2)=1+1=2~."
  ]
});
net(22,8,2,1,{
  title:"Separate height and change",prompt:"For ~F'(x)=\\pi\\cos(\\pi x)~ with ~F(0)=2~, give the net change from 0 to 1, then ~F(1)~.",
  hint:"An interval can contain both a rise and a fall.",answer:"0,2",format:"ordered",
  steps:[
    "The integral is ~[\\sin(\\pi x)]_0^1=0-0=0~. The increase on the first half is cancelled by the decrease on the second.",
    "The final value is the initial value plus the change. This gives ~2+0=2~. A zero change does not imply a zero height."
  ]
});
net(23,-4,2,0,{
  title:"Run the clock backwards",prompt:"A trace has ~F'(x)=\\pi\\cos(\\pi x)~ and ~F(-1/2)=1~. Find ~F(0)~.",
  hint:"Read the integral from the earlier input to zero.",answer:"2",format:"value",
  steps:[
    "The change from ~-1/2~ to 0 is ~\\sin0-\\sin(-\\pi/2)=0-(-1)=1~.",
    "Add the rise to the earlier reading. This gives ~F(0)=1+1=2~. The integral in the reverse direction would be ~-1~."
  ]
});
net(24,2,0,1,{
  title:"Recover a missing start",prompt:"A signal satisfies ~S'(t)=6\\cos(2t)~ and ~S(\\pi/4)=11~. Find ~S(0)~.",
  hint:"First find how much the signal increased.",answer:"8",format:"value",
  steps:[
    "A primitive is ~3\\sin(2t)~. From 0 to ~\\pi/4~ the rise is ~3\\sin(\\pi/2)-3\\sin0=3~.",
    "The given 11 is the final value. Subtract 3 to get the initial value 8. Indeed ~S(t)=8+3\\sin(2t)~."
  ]
});
net(25,6,0,1,{
  title:"Two times for one reading",prompt:"Given ~G'(t)=\\pi\\cos(\\pi t)~ and ~G(0)=0~, find both times when ~G(t)=1/2~ on ~0\\le t\\le1~.",
  hint:"Solve for the angle in the interval from zero to pi.",answer:"1/6,5/6",format:"set",
  steps:[
    "Integrate to get ~G(t)=\\sin(\\pi t)+C~. The initial value gives ~C=0~.",
    "Both ~\\pi t=\\pi/6~ and ~\\pi t=5\\pi/6~ give sine one half in the stated interval. Divide by ~\\pi~ to obtain ~1/6~ and ~5/6~."
  ]
});
net(26,4,1,1,{
  title:"A rate with two parts",prompt:"Suppose ~H'(x)=2e^{2x}+3~ and ~H(0)=4~. Write ~H(\\ln 2)=a+b\\ln 2~ for integers a and b. Give a then b.",
  hint:"Use the initial condition before inserting the logarithmic input.",answer:"7,3",format:"ordered",
  steps:[
    "Integrating both terms gives ~H(x)=e^{2x}+3x+C~. Since ~1+C=4~, the constant is 3.",
    "At ~x=\\ln 2~, we have ~e^{2\\ln2}=4~. The final value is ~4+3\\ln2+3=7+3\\ln2~."
  ]
});
net(27,8,1,0,{
  title:"Identify what is fixed",prompt:"Two curves have the same continuous derivative on ~[0,1]~. At zero the second curve is 3 units higher. How much higher is it at 1?",
  hint:"Compare the two definite integrals over the same interval.",answer:"3",format:"value",
  steps:[
    "The common rate has the same integral for each curve. Call this signed change D.",
    "If the first curve starts at A, the final values are ~A+D~ and ~A+3+D~. Their difference is still 3."
  ]
});
net(30,4,1,1,{
  title:"Exit · follow the sign",prompt:"A moving point has velocity ~v(t)=-4\\sin(2t)~. Its position at zero is 7. Find its position at ~t=\\pi/2~.",
  hint:"Integrate velocity to obtain displacement. Keep its sign.",answer:"3",format:"value",
  steps:[
    "A primitive is ~2\\cos(2t)~. Its derivative is ~-4\\sin(2t)~. The displacement is ~2\\cos\\pi-2\\cos0=-4~.",
    "The point moved four units in the negative direction. Its new position is ~7-4=3~."
  ]
});

export const p2StandardIntegralsDeck=assemble(advancedLessons.find(l=>l.id==="p2StandardIntegrals")!,
  groups,cards,source.intro,{
    hook:source.hook,success:source.success,examples,
    objective:"Reverse differentiation for linear arguments, check continuity and use a signed integral to recover a final value.",
    codes:"9709 P2 · 2.5 Integration · Standard integrals and linear arguments",
    homework:"Find a primitive of ~4e^{3-2x}+5\\cos(5x)~. Evaluate ~\\int_0^2 3/(3x-8)\\,dx~. Given ~y(0)=2~ and ~y'=6\\sec^2(3x)~, find ~y(\\pi/12)~.",
    notes:[...source.notes!.slice(0,4),["Net change","Integrate the rate from the known input to the new input and add the starting value."]]
  });
