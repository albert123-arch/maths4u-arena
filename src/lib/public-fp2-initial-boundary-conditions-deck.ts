import {advancedLessons} from "./public-advanced-lessons";
import type {FP2BoundaryDataModel} from "./public-fp2-initial-boundary-conditions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2BoundaryDataModel>();
const a="fp2BoundaryDataPoint",b="fp2BoundaryDataSlope",c="fp2BoundaryDataRepeated",d="fp2BoundaryDataEndpoints",e="fp2BoundaryDataInput";
const start=(...v:number[])=>[...v,0];

section("Translate a condition into an equation",undefined,10,[1,2,4],
  "A differential equation can describe a family of curves. An initial value selects a member when it gives enough information about the arbitrary constants. Substitute the stated point into the whole expression. A value at a nonzero point may include a scale factor on the unknown constant.",
  ["Fit a value at a logarithm","Solve ~y'+2y=2x+5~ with ~y(\\ln 2)=\\ln 2+3~. A line ~ax+b~ gives ~2a=2~ and ~a+2b=5~, so the general solution is ~y=x+2+Ce^{-2x}~. At ~x=\\ln 2~, ~e^{-2x}=1/4~. Thus ~2+C/4=3~ and ~C=4~. The required curve is ~y=x+2+4e^{-2x}~. Its derivative ~1-8e^{-2x}~ gives the original equation."]);
ask("Read the value of a constant","The family ~y=x+2+Ce^{-2x}~ passes through ~(\\ln 2,\\ln 2+1)~ for which C?",
  a,start(2,0),-4,"At this point the exponential is one quarter.",
  "Substitution gives ~\\ln 2+2+C/4=\\ln 2+1~.",
  "Subtract the common logarithm. Then ~C/4=-1~, giving ~C=-4~.");
ask("A nonzero starting time","For ~y=5+Ce^{-(x-3)}~, find C if ~y(3)=-2~.",
  a,start(0,1),-7,"Evaluate the exponent before solving.",
  "At 3 the exponent is zero, so the exponential equals 1.",
  "We need ~5+C=-2~, giving ~C=-7~.");
ask("Locate the missing factor","A solution is ~y=x^2+Ce^x~. Which equation is imposed by ~y(1)=6~?",
  a,start(4,0),"~1+Ce=6~","The exponential factor depends on the specified point.",
  "At ~x=1~ we have ~x^2=1~ and ~e^x=e~.",
  "The value is ~1+Ce~, so the correct equation is ~1+Ce=6~ and ~C=5/e~.",["~C=5~","~1+C=6~","~1+Ce=6~"]);
ask("Fit and predict","A curve ~y=2+Ce^{-x}~ passes through ~(\\ln 3,5)~. Find ~y(\\ln 9)~.",
  a,start(3,1),3,"Determine C before moving to the second point.",
  "The first value gives ~2+C/3=5~, so ~C=9~.",
  "At ~\\ln 9~ the exponential is ~1/9~, giving ~y=2+9/9=3~.");
ask("Use a slope instead","The family is ~y=3x-1+Ce^{-2x}~. If ~y'(0)=-4~, determine C.",
  a,start(1,0),"7/2","Differentiate the complete expression first.",
  "We have ~y'=3-2Ce^{-2x}~, so ~3-2C=-4~.",
  "Thus ~2C=7~, giving ~C=7/2~.");

section("Fit height and slope together",undefined,10,[6,7,9,10],
  "For a second-order equation, the value and the slope at one point normally give two equations. If the general solution is a complementary function plus a particular integral, include both parts when finding the value and the derivative. Solve the two equations and check them separately.",
  ["A line contributes a slope","Solve ~y''+3y'+2y=4x+6~ with ~y(0)=3,y'(0)=0~. The roots are ~-1,-2~ and ~2x~ produces ~4x+6~. Thus ~y=Ae^{-x}+Be^{-2x}+2x~. At zero ~A+B=3~ and ~-A-2B+2=0~. Subtracting ~A+B=3~ from ~A+2B=2~ gives ~B=-1~, hence ~A=4~. The solution ~4e^{-x}-e^{-2x}+2x~ has initial slope ~-4+2+2=0~."]);
ask("Evaluate both conditions","For ~y=2e^{-x}+3e^{-2x}+4x-1~, give ~y(0),y'(0)~ in order.",
  b,start(0,0),[4,-4],"Evaluate the constant and linear terms separately.",
  "At zero the value is ~2+3-1=4~.",
  "The derivative is ~-2e^{-x}-6e^{-2x}+4~, so the slope is ~-2-6+4=-4~.","ordered");
ask("Reset the initial slope","In ~y=Ae^{-x}+Be^{-2x}+2x~, find ~A,B~ if ~y(0)=3~ and ~y'(0)=-3~.",
  b,start(2,1),[1,2],"The line still contributes 2 to the slope.",
  "We have ~A+B=3~ and ~-A-2B+2=-3~, so ~A+2B=5~.",
  "Subtract the first equation from the last to get ~B=2~, giving ~A=1~.","ordered");
ask("Opposite rates","For ~y=Ae^{2x}+Be^{-2x}+5~, determine ~A,B~ if ~y(0)=9~ and ~y'(0)=-2~.",
  b,start(4,0),["3/2","5/2"],"Divide the slope equation by 2.",
  "The conditions give ~A+B=4~ and ~A-B=-1~.",
  "Addition gives ~2A=3~, so ~A=3/2~ and ~B=5/2~.","ordered");
ask("Check the particular integral","Given ~y=Ae^x+Be^{-x}+3x+4~, which equation follows from ~y'(0)=1~?",
  b,start(1,1),"~A-B=-2~","The derivative of the linear part is 3.",
  "Differentiation gives ~y'=Ae^x-Be^{-x}+3~.",
  "Hence ~A-B+3=1~, or ~A-B=-2~.",["~A-B=-2~","~A-B=1~","~A+B=-3~"]);
ask("Finish the initial value problem","Solve ~y''-y=-6~ subject to ~y(0)=5,y'(0)=3~. Give the coefficients of ~e^x,e^{-x}~ in that order.",
  b,start(5,0),[1,-2],"Start with a constant particular integral.",
  "The constant 6 produces ~-6~. With roots ~1,-1~, ~y=Ae^x+Be^{-x}+6~. Thus ~A+B=-1~ and ~A-B=3~.",
  "Adding gives ~A=1~, then ~B=-2~. The solution is ~e^x-2e^{-x}+6~.","ordered");

section("Differentiate a product before setting x to zero",undefined,11,[11,12,14,15],
  "Repeated and complex roots often give a product. For ~y=e^{rx}u(x)~ we have ~y'(0)=ru(0)+u'(0)~. A factor x that vanishes at zero can still contribute to the slope. A fixed particular integral may contribute another value or slope.",
  ["A repeated root and a turning point","Solve ~y''+2y'+y=2~ with ~y(0)=0,y'(0)=4~. A constant PI is 2 and the repeated root is ~-1~, so ~y=2+(A+Bx)e^{-x}~. At zero ~2+A=0~ and ~B-A=4~. Thus ~A=-2,B=2~. The derivative is ~(4-2x)e^{-x}~, which changes from positive to negative at ~x=2~. The maximum height is ~2+2e^{-2}~."]);
ask("A horizontal launch","Find ~A,B~ if ~y=2+(A+Bx)e^{-x}~ has both value and derivative zero at ~x=0~.",
  c,start(0,0),[-2,-2],"For the slope use the product rule.",
  "The conditions are ~2+A=0~ and ~B-A=0~.",
  "Hence ~A=-2~ and ~B=A=-2~.","ordered");
ask("A faster decay","For ~y=(A+Bx)e^{-3x}~, determine ~A,B~ from ~y(0)=2,y'(0)=-1~.",
  c,start(2,1),[2,5],"The exponential contributes ~-3A~ at zero.",
  "From the value ~A=2~. The derivative at zero is ~B-3A~.",
  "Thus ~B-6=-1~, giving ~B=5~.","ordered");
ask("Predict the first turning point","At what positive x does ~y=2+(2x-2)e^{-x}~ reach its maximum?",
  c,start(4,1),2,"A positive exponential does not change the derivative sign.",
  "Differentiation gives ~y'=(4-2x)e^{-x}~.",
  "This changes from positive to negative at ~x=2~, so the maximum occurs there.");
ask("A damped sine and cosine","Let ~y=e^{-x}(A\\cos 3x+B\\sin 3x)~. Determine ~A,B~ if ~y(0)=4,y'(0)=2~.",
  c,start(3,0),[4,2],"Keep the chain factor on the sine.",
  "The value gives ~A=4~. The slope gives ~-A+3B=2~.",
  "Thus ~3B=6~, giving ~B=2~.","ordered");
ask("Recover a rate","For ~y=e^{-kx}(3+2x)~, the initial slope is ~-7~ at zero. Find k.",
  c,start(1,1),3,"The two derivative contributions have different signs.",
  "At zero ~y'=2-3k~.",
  "Set ~2-3k=-7~, giving ~3k=9~ and ~k=3~.");

section("Test whether two boundary values are independent",undefined,10,[16,17,19],
  "Boundary values can be specified at different points. They determine the constants only if they supply enough independent equations. If the equations repeat, a constant may remain free. Contradictory equations mean that no solution fits the data.",
  ["The missing middle height","For ~y''+y=0~ take ~y(0)=2,y(\\pi)=-2~. The family ~A\\cos x+B\\sin x~ gives ~A=2~ and ~-A=-2~. The second condition repeats the first, so every ~2\\cos x+B\\sin x~ works. At ~\\pi/2~ the height equals B. An extra reading ~y(\\pi/2)=-1~ selects ~y=2\\cos x-\\sin x~."]);
ask("Independent points","Let ~y=A\\cos x+B\\sin x~. If ~y(0)=3~ and ~y(\\pi/2)=-4~, give ~A,B~.",
  d,start(0,0),[3,-4],"Evaluate the sine and cosine at each endpoint.",
  "At zero only the cosine survives, giving ~A=3~.",
  "At ~\\pi/2~ only the sine survives, giving ~B=-4~.","ordered");
ask("Detect inconsistent data","How many solutions of ~y''+y=0~ have ~y(0)=2~ and ~y(\\pi)=2~?",
  d,start(8,1),0,"The sine is zero at both points.",
  "The general solution is ~A\\cos x+B\\sin x~. The first condition fixes ~A=2~.",
  "The second would require ~-A=2~, which is impossible. There are zero solutions.");
ask("Detect dependent data","For ~y''+4y=0~, how many solutions satisfy ~y(0)=1~ and ~y(\\pi)=1~?",
  d,start(4,0),"Infinitely many","Check the angle at the second point.",
  "In ~A\\cos 2x+B\\sin 2x~ the value at both endpoints is A.",
  "Both conditions give ~A=1~. Every real B works, so there are infinitely many solutions.",["Exactly one","Infinitely many","None"]);
ask("Fit two exponential values","Let ~y=Ae^x+Be^{-x}~. Determine ~A,B~ from ~y(0)=5~ and ~y(\\ln 2)=7~.",
  d,start(2,1),[3,2],"Multiply the second equation by 2.",
  "We have ~A+B=5~ and ~2A+B/2=7~, so ~4A+B=14~.",
  "Subtracting gives ~3A=9~, hence ~A=3,B=2~.","ordered");
ask("Fit a parabola at two points","For ~y''=6~ with ~y(1)=4~ and ~y(3)=22~, write ~y=3x^2+Ax+B~. Determine ~A,B~.",
  d,start(5,0),[-3,4],"Subtract the known quadratic term at each endpoint.",
  "The conditions give ~A+B=1~ and ~3A+B=-5~.",
  "Subtraction gives ~2A=-6~, hence ~A=-3,B=4~.","ordered");

section("Recover an unknown input",undefined,12,[21,22,24,26],
  "When the forcing contains an unknown parameter, keep it in the full solution. Use the initial data to express both arbitrary constants in terms of that parameter. An independent later observation can then determine it. Verify all three measurements.",
  ["Find the force from a later reading","Let ~y''+4y=F~, ~y(0)=1,y'(0)=2~ and ~y(\\pi/2)=3~. A constant PI is ~F/4~. With ~y=A\\cos 2x+B\\sin 2x+F/4~, we have ~A=1-F/4,B=1~. At ~\\pi/2~, ~-A+F/4=3~, so ~F/2-1=3~ and ~F=8~. The curve ~2-\\cos 2x+\\sin 2x~ gives all three readings."]);
ask("Use a midpoint reading","Suppose ~y=F/4+(1-F/4)\\cos 2x+\\sin 2x~. Find F if ~y(\\pi/2)=5~.",
  e,start(4,0),12,"At the specified point the cosine is negative one.",
  "The height is ~F/4-(1-F/4)=F/2-1~.",
  "Equating this to 5 gives ~F/2=6~, so ~F=12~.");
ask("An unhelpful observation","In ~y=F/4+(1-F/4)\\cos 2x+\\sin 2x~, why does ~y(\\pi)=1~ leave F unknown?",
  e,start(8,1),"The terms containing F cancel","Substitute the angle ~2\\pi~.",
  "We get ~y(\\pi)=F/4+1-F/4=1~.",
  "Every F gives the same reading. The terms involving F have cancelled.",["The sine has value 1","The exponential vanishes","The terms containing F cancel"]);
ask("Recover a constant input","A solution of ~y''+y=K~ has ~y(0)=4,y'(0)=0,y(\\pi)=10~. Find K.",
  e,start(2,0),7,"Express the cosine coefficient using the initial height.",
  "The solution is ~K+(4-K)\\cos x~ since the initial slope removes the sine.",
  "At ~\\pi~ the value is ~2K-4=10~, giving ~K=7~.");
ask("Use a measured acceleration","At a point where ~y=3~ and ~y''=-5~, a model satisfies ~y''+4y=F~. Determine F.",
  e,start(1,1),7,"A direct measurement can replace a later height.",
  "Substitution gives ~F=-5+4(3)~.",
  "Therefore ~F=7~.");
ask("Infer a vertical shift","For ~y=K+Ce^{-x}~, the observations are ~y(0)=9~ and ~y(\\ln 2)=6~. Give ~K,C~ in order.",
  e,start(6,0),[3,6],"Subtract the two data equations.",
  "They read ~K+C=9~ and ~K+C/2=6~.",
  "The difference gives ~C/2=3~, so ~C=6~ and ~K=3~.","ordered");
ask("Determine an initial slope","A curve satisfies ~y''+4y=8~, ~y(0)=1~ and ~y(\\pi/4)=5~. Determine ~y'(0)~.",
  e,start(4,1),6,"At the second point ~2x=\\pi/2~.",
  "The solution is ~2-\\cos 2x+B\\sin 2x~. Hence ~2+B=5~, giving ~B=3~.",
  "Differentiation gives ~y'(0)=2B=6~.");
ask("Find a missing forcing term","For ~y''=K~ with ~y(0)=2,y'(0)=-1~ and ~y(2)=8~, find K.",
  e,start(3,0),4,"Integrate twice with the initial conditions.",
  "We obtain ~y=Kx^2/2-x+2~.",
  "At 2 the terms ~-2+2~ cancel, leaving ~2K=8~, so ~K=4~.");

section("Verify a fitted solution",undefined,7,[28,29,30],
  "Check the differential equation and each condition independently. If a slope or a later value is requested, evaluate it from the fitted curve. For a boundary problem, record explicitly when a free constant remains.",
  ["Test a value and a derivative at different points","Solve ~y''+y=3~ with ~y(0)=5,y'(\\pi)=4~. The form ~3+A\\cos x+B\\sin x~ gives ~A=2~. Since ~y'=-A\\sin x+B\\cos x~, the second condition gives ~-B=4~. Thus ~y=3+2\\cos x-4\\sin x~. Its second derivative cancels both waves in ~y''+y~, and its slope at ~\\pi~ is 4."]);
ask("Exit · Include the line","For ~y=Ae^x+Be^{-x}+2x~, give ~A,B~ if ~y(0)=7~ and ~y'(0)=1~.",
  b,start(3,0),[3,4],"Both exponentials contribute to the slope.",
  "We need ~A+B=7~ and ~A-B+2=1~.",
  "Thus ~A-B=-1~, so ~2A=6~ and ~A=3,B=4~.","ordered");
ask("Exit · Two boundary heights","For ~y=1+A\\cos 2x+B\\sin 2x~, determine ~A,B~ given ~y(0)=4,y(\\pi/4)=-1~.",
  d,start(6,1),[3,-2],"The wave angle at the second point is ~\\pi/2~.",
  "The first condition gives ~1+A=4~. The second gives ~1+B=-1~.",
  "Hence ~A=3,B=-2~.","ordered");
ask("Exit · Recover the parameter","A solution of ~y''+9y=K~ starts with ~y(0)=2,y'(0)=0~ and reaches ~y(\\pi/3)=4~. Find K.",
  e,start(4,0),27,"The constant PI is ~K/9~.",
  "The starting data give ~y=K/9+(2-K/9)\\cos 3x~.",
  "At ~\\pi/3~, ~2K/9-2=4~, giving ~K=27~.");

export const fp2BoundaryDataDeck=assemble(advancedLessons.find(l=>l.id==="fp2BoundaryData")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"Can two measurements at different points still leave infinitely many curves?",
  objective:"Fit initial and boundary conditions to a complete solution, check independence and infer a missing parameter.",
  success:"I can use a value and a slope, recognise conflicting data and verify an inferred input against a later observation.",
  codes:"9231 Further Pure Mathematics 2 · Differential equations · 2.6",
  homework:"Solve ~y''+4y=K~ given ~y(0)=3,y'(0)=-4~ in terms of K. Find K if ~y(\\pi/2)=7~. Decide whether a reading at ~x=\\pi~ could determine K instead.",
  examples,notes:[
    ["Full solution","Keep the particular integral when applying conditions."],
    ["Slope","Differentiate products and include every chain factor."],
    ["Boundary values","Two points can supply the same equation twice."],
    ["Parameters","Carry unknown inputs until a measurement determines them."],
    ["Check","Test the original equation and each stated value independently."]
  ]
});
