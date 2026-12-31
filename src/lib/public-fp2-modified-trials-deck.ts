import {advancedLessons} from "./public-advanced-lessons";
import type {FP2ModifiedTrialModel} from "./public-fp2-modified-trials-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2ModifiedTrialModel>();
const a="fp2ModifiedTrialTest",b="fp2ModifiedTrialRoot",c="fp2ModifiedTrialDouble",d="fp2ModifiedTrialWave",e="fp2ModifiedTrialZero";
const start=(...v:number[])=>[...v,0];

section("Diagnose a failed trial",undefined,10,[1,2,4],
  "The complementary function (CF) solves the equation with zero right side. A particular integral (PI) must produce the given nonzero right side. A trial lying entirely in the CF cannot do this, however we choose its coefficient. Test a modified trial by substitution.",
  ["Two curves cross but only one works","Solve ~y'+y=3e^{-x}~. The CF is ~Ce^{-x}~. A trial ~pe^{-x}~ gives zero. Try ~pxe^{-x}~ instead. Then ~y_p'=p(1-x)e^{-x}~, so ~y_p'+y_p=pe^{-x}~ and ~p=3~. Hence ~y=(C+3x)e^{-x}~. At ~x=1~ the PI and ~3e^{-x}~ have equal heights but slopes 0 and ~-3/e~. The equation requires slope zero there."]);
ask("Compute the failed output","For ~u=7e^{2x}~, evaluate ~u'-2u~ at ~x=1~.",
  a,start(0,0),0,"Factor out the common exponential.",
  "Differentiation gives ~u'=14e^{2x}~.",
  "Subtracting ~2u~ gives zero for every x, including 1.");
ask("Locate the overlap","For ~y'-4y=8e^{4x}~, why does ~pe^{4x}~ fail as a PI?",
  a,start(2,1),"It already solves the homogeneous equation","Substitute with p left unknown.",
  "We obtain ~4pe^{4x}-4pe^{4x}=0~ for every p.",
  "The trial is part of the CF. It cannot produce ~8e^{4x}~.",["The trial needs a negative coefficient","It already solves the homogeneous equation","An exponential cannot be differentiated"]);
ask("Use the extra factor","Try ~y_p=pxe^{4x}~ in ~y'-4y=8e^{4x}~. Find p.",
  a,start(3,0),8,"Retain the derivative of x.",
  "The derivative is ~p(1+4x)e^{4x}~. Subtracting ~4y_p~ leaves ~pe^{4x}~.",
  "Equating coefficients gives ~p=8~.");
ask("Cross at the correct slope","The curve ~y=3xe^{-x}~ meets ~y=3e^{-x}~ at ~x=1~. What slope does ~y'+y=3e^{-x}~ require at the meeting point?",
  a,start(2,1),0,"Substitute the common height.",
  "At the crossing ~y=3/e~. The equation gives ~y'=3/e-3/e~.",
  "The required slope is 0. The product has this slope because its derivative is ~3(1-x)e^{-x}~.");
ask("Include a leading factor","For ~2y'+6y=-10e^{-3x}~, use ~y_p=pxe^{-3x}~. Find p.",
  a,start(5,1),-5,"The derivative term carries a factor of 2.",
  "Substitution gives ~2p(1-3x)e^{-3x}+6pxe^{-3x}=2pe^{-3x}~.",
  "Thus ~2p=-10~ and ~p=-5~.");

section("One matching root",undefined,10,[6,7,9,10],
  "For ~y''+by'+cy~ write ~P(m)=m^2+bm+c~. If ~P(r)=0~ but ~2r+b\\ne0~, r is a simple root. The derivatives of ~xe^{rx}~ are ~(1+rx)e^{rx}~ and ~(2r+r^2x)e^{rx}~. Substitution leaves ~[2r+b+xP(r)]e^{rx}~. The x term vanishes, leaving a usable multiple.",
  ["Recover the surviving term","Solve ~y''+4y'+3y=4e^{-x}~. The roots are ~-1,-3~. Try ~pxe^{-x}~. Its derivatives are ~p(1-x)e^{-x}~ and ~p(x-2)e^{-x}~. The left side is ~p[x-2+4(1-x)+3x]e^{-x}=2pe^{-x}~. Thus ~p=2~ and ~y=Ae^{-x}+Be^{-3x}+2xe^{-x}~."]);
ask("Select the simplest trial","For ~y''-5y'+6y=7e^{2x}~, which is the simplest trial that can work?",
  b,start(0,0),"~pxe^{2x}~","Factor the auxiliary polynomial.",
  "It is ~(m-2)(m-3)~. Both plain exponentials belong to the CF.",
  "The rate 2 occurs once. With ~pxe^{2x}~ the surviving coefficient is ~(4-5)p=-p~, which can equal 7.",["~pe^{2x}~","~pe^{3x}~","~pxe^{2x}~"]);
ask("Find a negative coefficient","Substitute ~y_p=pxe^{2x}~ into ~y''-5y'+6y=7e^{2x}~. Determine p.",
  b,start(2,1),-7,"Collect the terms without x after factoring the exponential.",
  "The output is ~p[4+4x-5(1+2x)+6x]e^{2x}=-pe^{2x}~.",
  "Hence ~-p=7~ and ~p=-7~.");
ask("Reverse the matching root","For ~y''-5y'+6y=7e^{3x}~, find p in ~y_p=pxe^{3x}~.",
  b,start(4,0),7,"The surviving factor depends on the chosen root.",
  "At ~r=3~, the x coefficient is ~9-15+6=0~ and the constant multiplier is ~2(3)-5=1~.",
  "Therefore ~p=7~.");
ask("Check the scale of the equation","For ~2y''+6y'+4y=3e^{-x}~, use ~y_p=pxe^{-x}~. Give p as a fraction.",
  b,start(6,1),"3/2","Divide the entire equation by 2 first.",
  "The normalised polynomial is ~(m+1)(m+2)~. At ~r=-1~ the surviving multiplier is ~-2+3=1~.",
  "The normalised input is ~\\frac32 e^{-x}~, so ~p=3/2~.");
ask("Fit the free coefficients","Given ~y=Ae^{-x}+Be^{-3x}+2xe^{-x}~, find ~A,B~ if ~y(0)=2,y'(0)=0~.",
  b,start(1,0),[2,0],"The PI vanishes at zero but its derivative does not.",
  "The conditions give ~A+B=2~ and ~-A-3B+2=0~.",
  "Subtract ~A+B=2~ from ~A+3B=2~ to obtain ~B=0~, hence ~A=2~.","ordered");

section("Two matching roots",undefined,11,[11,12,14,15],
  "When the auxiliary polynomial is ~(m-r)^2~, both ~e^{rx}~ and ~xe^{rx}~ are in the CF. For ~y=ue^{rx}~, differentiating twice gives ~y''-2ry'+r^2y=u''e^{rx}~. A supplied trial ~px^2e^{rx}~ leaves ~2pe^{rx}~.",
  ["Compare one power with two","Solve ~y''+2y'+y=4e^{-x}~. The double root is ~-1~. With ~y=ue^{-x}~ the left side becomes ~u''e^{-x}~. For ~u=px~ this is zero. For ~u=px^2~ we require ~2p=4~, giving ~p=2~. The full solution is ~y=(A+Bx+2x^2)e^{-x}~."]);
ask("Count the overlap","For ~y''-6y'+9y=e^{3x}~, find the least nonnegative integer n for which ~px^ne^{3x}~ can be a PI.",
  c,start(2,0),2,"Determine how many times 3 occurs.",
  "The polynomial is ~(m-3)^2~. Both n equal to 0 and n equal to 1 give homogeneous terms.",
  "For ~n=2~ the output is ~2pe^{3x}~, so the least n is 2.");
ask("Test the square","Use ~y_p=px^2e^{3x}~ in ~y''-6y'+9y=5e^{3x}~. Find p.",
  c,start(4,1),"5/2","The repeated root removes both lower powers.",
  "Writing ~y_p=ue^{3x}~ reduces the equation to ~u''=5~.",
  "With ~u=px^2~ we obtain ~2p=5~, so ~p=5/2~.");
ask("Keep a negative input","A PI for ~y''+8y'+16y=-6e^{-4x}~ is ~px^2e^{-4x}~. Determine p.",
  c,start(6,0),-3,"Use ~u=px^2~ as the multiplying polynomial.",
  "The repeated root is ~-4~. Substitution leaves ~u''e^{-4x}=2pe^{-4x}~.",
  "Thus ~2p=-6~ and ~p=-3~.");
ask("Distinguish the two peaks","For positive x the trials ~2xe^{-x}~ and ~2x^2e^{-x}~ attain maxima at which x values, in the order given?",
  c,start(1,1),[1,2],"Factor out the positive exponential from each derivative.",
  "The derivatives are ~2(1-x)e^{-x}~ and ~2x(2-x)e^{-x}~.",
  "On the positive axis their signs change from positive to negative at 1 and 2 respectively.","ordered");
ask("Preserve the initial slope","Given ~y=(A+Bx+2x^2)e^{-x}~, find ~A,B~ when ~y(0)=3~ and ~y'(0)=-1~.",
  c,start(0,0),[3,2],"Differentiate the whole product.",
  "The value gives ~A=3~. The derivative at zero is ~B-A~.",
  "From ~B-3=-1~ we obtain ~B=2~.","ordered");

section("A matching oscillation",undefined,10,[16,17,19],
  "For ~y''+k^2y~ both ~\\cos kx~ and ~\\sin kx~ give zero. Use a supplied trial ~x(A\\cos kx+B\\sin kx)~. Put the bracket equal to u. Since ~u''=-k^2u~, substitution gives ~2u'+x(u''+k^2u)=2u'~. The response can grow even when the forcing stays bounded.",
  ["Change from sine to cosine","Solve ~y''+4y=8\\cos 2x~. Taking ~u=A\\cos 2x+B\\sin 2x~ gives ~2u'=-4A\\sin 2x+4B\\cos 2x~. Thus ~A=0,B=2~. Adding the CF gives ~y=C\\cos 2x+D\\sin 2x+2x\\sin 2x~. For ~8\\sin 2x~ instead, the PI is ~-2x\\cos 2x~."]);
ask("Identify both failed terms","For ~y''+9y=\\cos 3x~, which trial is entirely in the CF for every A and B?",
  d,start(0,0),"~A\\cos 3x+B\\sin 3x~","Compare frequencies with the auxiliary roots.",
  "The roots are ~\\pm3i~. The homogeneous waves have frequency 3.",
  "Both terms of the first trial have second derivative equal to negative nine times themselves.",["~A\\cos 3x+B\\sin 3x~","~x(A\\cos 3x+B\\sin 3x)~","~A\\cos x+B\\sin x~"]);
ask("Force with a sine","Find p for ~y_p=px\\cos 3x~ in ~y''+9y=12\\sin 3x~.",
  d,start(2,1),-2,"Differentiate the cosine inside the product.",
  "The surviving term is twice the derivative of ~p\\cos 3x~, namely ~-6p\\sin 3x~.",
  "Thus ~-6p=12~ and ~p=-2~.");
ask("Force with a cosine","For ~y''+16y=20\\cos 4x~, use ~y_p=px\\sin 4x~. Determine p.",
  d,start(3,0),"5/2","Twice the derivative of the sine term survives.",
  "Substitution leaves ~8p\\cos 4x~.",
  "Therefore ~8p=20~ and ~p=5/2~.");
ask("Match two waves together","For ~y''+4y=12\\cos 2x+8\\sin 2x~, find ~A,B~ in ~y_p=x(A\\cos 2x+B\\sin 2x)~.",
  d,start(5,1),[-2,3],"Match the terms of twice the derivative of the bracket.",
  "The cosine coefficient is ~4B~ and the sine coefficient is ~-4A~.",
  "Thus ~4B=12~ and ~-4A=8~, giving ~A=-2,B=3~.","ordered");
ask("Interpret a growing oscillation","At ~x_n=\\pi/4+n\\pi~ for nonnegative integers n, what happens to ~2x_n\\sin(2x_n)~ as n grows?",
  d,start(8,0),"It grows without bound","Evaluate the sine at the specified points.",
  "The angle is ~\\pi/2+2n\\pi~, so the sine equals 1.",
  "The values are ~2x_n=\\pi/2+2n\\pi~, which grow without bound.",["It tends to zero","It grows without bound","It stays between −2 and 2"]);

section("A zero root changes polynomial trials",undefined,12,[21,22,24,26],
  "A constant is ~e^{0x}~. If zero is a root, a constant trial belongs to the CF. Multiply a complete polynomial trial by x for a simple zero root or by ~x^2~ for a double zero root. Retain every power in the original polynomial trial.",
  ["Restore the missing degree","Solve ~y''+2y'=4x+5~. The roots are ~0,-2~. Try ~y_p=x(ax+b)~. We obtain ~2a+2(2ax+b)=4x+5~. Thus ~4a=4~ and ~2a+2b=5~, giving ~a=1,b=3/2~. Therefore ~y=A+Be^{-2x}+x^2+\\frac32x~."]);
ask("Replace a constant trial","What is the simplest suitable PI trial for ~y''+5y'=7~?",
  e,start(0,0),"~px~","The equation involves only derivatives.",
  "A constant gives zero. A linear trial gives ~0+5p~.",
  "We can choose ~p=7/5~, so ~px~ suffices.",["~p~","~px~","~px^2~"]);
ask("Match a constant output","Use ~y_p=px~ for ~y''-4y'=10~. Determine p.",
  e,start(2,1),"-5/2","The second derivative of the trial is zero.",
  "We need ~-4p=10~.",
  "Thus ~p=-10/4=-5/2~.");
ask("Complete the shifted trial","For ~y''+3y'=12x-5~, find ~a,b~ in a PI ~ax^2+bx~.",
  e,start(4,0),[2,-3],"Include the constant contributed by the second derivative.",
  "Matching gives ~6a=12~ and ~2a+3b=-5~.",
  "With ~a=2~ we obtain ~4+3b=-5~, hence ~b=-3~.","ordered");
ask("A repeated zero","Find ~a,b~ if ~ax^3+bx^2~ is a PI for ~y''=18x+4~.",
  e,start(3,1),[3,2],"Both a constant and a linear term are homogeneous.",
  "Taking two derivatives gives ~6ax+2b~.",
  "Hence ~6a=18~ and ~2b=4~, giving ~a=3,b=2~.","ordered");
ask("Modify only one part","For ~y''+2y'=6+3e^x~, use ~y_p=ax+be^x~. Find ~a,b~.",
  e,start(1,0),[3,1],"Check the roots 0 and ~-2~ against the two inputs.",
  "The linear part contributes ~2a~, while the exponential contributes ~3be^x~.",
  "Thus ~2a=6~ and ~3b=3~, giving ~a=3,b=1~.","ordered");
ask("Compare two valid solutions","Two solutions of ~y''+2y'=4x+5~ differ by ~2(1-e^{-2x})~. Find the initial value and initial derivative of this difference.",
  e,start(5,1),[0,4],"Evaluate at ~x=0~ after differentiating.",
  "The difference starts at ~2(1-1)=0~.",
  "Its derivative is ~4e^{-2x}~, giving 4 at zero.","ordered");
ask("One extra power or two?","Which trial can generate ~8x~ in ~y''=8x~?",
  e,start(8,0),"~px^3~","Two differentiations lower the degree by two.",
  "The three second derivatives are ~0,2p,6px~.",
  "Only the cubic trial can supply the required linear term, with ~p=4/3~.",["~px~","~px^2~","~px^3~"]);

section("Verify each modified term",undefined,7,[28,29,30],
  "Look at every part of the input separately. Modify only the overlapping terms. Substitute the proposed PI and then attach the CF once. A correct result must pass both the differential equation and any stated conditions.",
  ["One input overlaps, the other does not","Solve ~y''-y=4e^x+6~ with ~y(0)=0,y'(0)=0~. The roots are ~1,-1~. Use ~pxe^x+q~, giving ~2pe^x-q~. Thus ~p=2,q=-6~. The full solution is ~Ae^x+Be^{-x}+2xe^x-6~. We need ~A+B=6~ and ~A-B=-2~, giving ~A=2,B=4~. The required solution is ~2e^x+4e^{-x}+2xe^x-6~."]);
ask("Exit · A simple root","Use ~y_p=pxe^{-2x}~ in ~y''+5y'+6y=9e^{-2x}~. Determine p.",
  b,start(2,0),9,"The rate ~-2~ is one of two distinct roots.",
  "The constant multiplier is ~2(-2)+5=1~. The x coefficient vanishes.",
  "Thus ~pe^{-2x}=9e^{-2x}~, giving ~p=9~.");
ask("Exit · Two matching roots","Find p in a PI ~px^2e^{2x}~ of ~y''-4y'+4y=7e^{2x}~.",
  c,start(3,1),"7/2","Use the repeated rate 2.",
  "With ~y_p=ue^{2x}~, substitution gives ~u''e^{2x}~.",
  "We need ~2p=7~, so ~p=7/2~.");
ask("Exit · A matching frequency","Find ~A,B~ in ~x(A\\cos x+B\\sin x)~ for ~y''+y=6\\cos x-4\\sin x~.",
  d,start(4,0),[2,3],"The surviving expression is twice the derivative of the bracket.",
  "Comparing gives ~2B=6~ and ~-2A=-4~.",
  "Hence ~A=2,B=3~.","ordered");

export const fp2ModifiedTrialDeck=assemble(advancedLessons.find(l=>l.id==="fp2ModifiedTrial")!,groups,cards,{model:a,seed:start(0,0)},{
  hook:"Can a curve pass through the right point and still fail the differential equation?",
  objective:"Diagnose overlap with the complementary function and use supplied modified trials for exponential, trigonometric and polynomial inputs.",
  success:"I can explain why a trial fails, verify the extra power of x and fit the remaining constants.",
  codes:"9231 Further Pure Mathematics 2 · Differential equations · 2.6",
  homework:"Solve ~y''+2y'+y=6e^{-x}+4~ using ~px^2e^{-x}+q~. Fit ~y(0)=5,y'(0)=1~. Show by substitution why replacing the square by x would fail.",
  examples,notes:[
    ["Overlap","An expression in the CF produces zero."],
    ["Simple root","Test a factor of x."],
    ["Repeated root","Test a factor of x squared."],
    ["Oscillation","Differentiate the entire product with the sine and cosine pair."],
    ["Verification","Compare the full left side with every input term."]
  ]
});
