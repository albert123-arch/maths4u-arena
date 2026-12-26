import {additionalLessons} from "./public-additional-lessons";
import type {AmLogarithmModel} from "./public-am-logarithms-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmLogarithmModel>();
const bridge="amPowerBridge",domain="amLogDomain",inverse="amNaturalPair",mirror="amMirrorLog",order="ordered";
const power=(base:number,steps:number,square=0,flip=0,log=0)=>[base,square,flip,steps,log];

section("Find the missing exponent",undefined,8,[1,3,4],
  "A logarithm asks which exponent gives a particular result. Keep the base fixed when switching between a power and a logarithm. Work with real numbers throughout this lesson.",
  ["Read the same fact in two ways","Since ~3^4=81~, the power to which we raise 3 to obtain 81 is 4. We write ~\\log_3 81=4~. In general, ~\\log_b y=x~ means ~b^x=y~. We use ~b>0~, ~b\\ne1~ and ~y>0~. The small number written below log is the base."]);
ask("A power of two","Find ~\\log_2 32~. Ask which power of 2 makes 32.",bridge,power(2,5),5,
  "Count how many times you multiply 1 by 2 to reach 32.","The successive powers are 2, 4, 8, 16 and 32. Therefore ~2^5=32~.",
  "The missing exponent is 5, so ~\\log_2 32=5~.");
ask("Keep the base fixed","Which statement expresses ~5^3=125~ in logarithmic form?",bridge,power(5,3),"~\\log_5 125=3~",
  "The base stays 5. Read the exponent as the answer.","Raising 5 to the power 3 gives 125. Put 125 after the logarithm sign.",
  "This gives ~\\log_5 125=3~.",
  ["~\\log_3 125=5~","~\\log_5 3=125~","~\\log_5 125=3~","~\\log_{125} 5=3~"]);
ask("Recover a missing base","Find ~b~ if ~\\log_b 64=3~.",bridge,power(4,3,0,0,1),4,
  "The answer 3 tells you the exponent. The base is unknown.","Write ~b^3=64~. Taking the cube root gives ~b=4~.",
  "Check that 4 is a valid base and ~4^3=64~.");
ask("Common logarithms","The symbol ~\\lg~ denotes a logarithm to base 10. Evaluate ~\\lg 10000~.",bridge,power(10,4),4,
  "Write the number as a power of 10.","We have ~10000=10^4~.",
  "The common logarithm is the exponent, so ~\\lg 10000=4~.");
ask("One is a special argument","Find ~\\log_7 1~.",bridge,power(7,0),0,
  "What power of 7 gives 1?","For every allowed base, the zero power is 1. In particular ~7^0=1~.",
  "Therefore ~\\log_7 1=0~. An argument of 1 gives an answer of zero.");

section("Negative and fractional answers",undefined,11,[6,7,9,11],
  "A negative exponent takes a reciprocal. A fractional exponent involves a root. Test your answer by raising the original base to the exponent you found.",
  ["Work from a square root","For ~\\log_{25}(1/125)~, first note that ~25^{1/2}=5~. Cubing gives ~25^{3/2}=125~. Taking the reciprocal changes the sign of the exponent. Hence ~\\log_{25}(1/125)=-3/2~."]);
ask("Below one","Evaluate ~\\lg 0.001~.",bridge,power(10,-3),-3,
  "Moving three places to the left from 1 divides by 10 three times.","Write ~0.001=1/1000=10^{-3}~.",
  "The argument is positive and the logarithm is −3.");
ask("A square base","Evaluate ~\\log_9 27~ exactly.",bridge,power(3,3,1),"3/2",
  "Which half power of 9 is equal to 3?","The square root of 9 is 3. We need three factors of 3 to make 27.",
  "Thus ~9^{3/2}=(\\sqrt9)^3=27~. The logarithm is ~3/2~.");
ask("A reciprocal square root","Find ~\\log_{16}(1/4)~.",bridge,power(4,-1,1),"-1/2",
  "Start with the power that makes 4, then take its reciprocal.","Since ~16^{1/2}=4~, we have ~16^{-1/2}=1/4~.",
  "So ~\\log_{16}(1/4)=-1/2~.");
ask("Check both signs","A student writes ~\\log_4(1/8)=3/2~. Enter the correct logarithm.",bridge,power(2,3,1),"-3/2",
  "Test the proposed power. Use Step left to reach the required reciprocal.","The suggested answer gives ~4^{3/2}=8~. We need the reciprocal of 8.",
  "This changes the exponent to ~-3/2~, since ~4^{-3/2}=1/8~.");
ask("A base between zero and one","Evaluate ~\\log_{1/2}8~.",bridge,power(2,-3,0,1),-3,
  "A positive power of one half is less than 1. We need an output greater than 1.","Taking a negative power inverts the base, so ~(1/2)^{-3}=2^3=8~.",
  "The answer is −3. A base between 0 and 1 reverses the usual order of the heights.");
ask("Two heights on a falling curve","Find ~\\log_{1/9}3~ and ~\\log_{1/9}(1/27)~ in that order.",bridge,power(3,-1,1,1),["-1/2","3/2"],
  "A half power of one ninth gives one third. Work out how to make 3 and one twenty-seventh.","Since ~(1/9)^{1/2}=1/3~, its reciprocal is ~(1/9)^{-1/2}=3~.",
  "Cubing one third gives ~(1/9)^{3/2}=1/27~. The two answers are ~-1/2~ and ~3/2~.",order);

section("What is allowed?",undefined,9,[12,13,15],
  "The number after log is the argument. It must be positive. The base must be positive and different from 1. These restrictions allow a unique real answer for every positive argument.",
  ["Why the base matters","If we allowed base 1, then ~1^x=1~ for every real x. The question ~\\log_1 1~ would have infinitely many possible answers, while ~\\log_1 2~ would have none. A logarithm must give a single answer."]);
ask("An argument at zero","Which statement about ~\\log_2 0~ is correct?",domain,[2,0],"It has no real value.",
  "Can a power of 2 ever equal zero?","The value ~2^x~ stays positive for every real x. It can get very small but never reaches zero.",
  "So ~\\log_2 0~ has no real value. The answer zero would correspond to the argument 1.",
  ["It equals 0.","It equals 1.","It equals −1.","It has no real value."]);
ask("Choose the valid bases","Select every allowed base ~b~ for the real logarithm ~\\log_b 4~.",domain,[1,4],"~1/2~|~2~",
  "Check both requirements for a base. A fraction smaller than 1 can be valid.","Exclude −1 and 0 because bases must be positive. Exclude 1 because its powers are constant.",
  "The remaining bases ~1/2~ and 2 are both allowed.",
  ["~-1~","~0~","~1/2~","~1~","~2~"]);
ask("A negative answer is possible","What is the real value of ~\\log_2 0.25~?",domain,[2,0.25],-2,
  "A positive argument smaller than 1 is still allowed.","The argument ~0.25=1/4~ is positive, and 2 is an allowed base.",
  "As ~2^{-2}=1/4~, the logarithm equals −2.");
ask("An expression inside the log","For which real ~x~ is ~\\log_3(2x-5)~ defined? In the model use ~y=2x-5~ as the argument.",domain,[3,0],"~x>5/2~",
  "The expression in brackets must be strictly positive.","Require ~2x-5>0~. Adding 5 and dividing by 2 gives ~x>5/2~.",
  "Equality would give argument zero. Leave that endpoint out.",
  ["~x\\geq5/2~","~x>5/2~","~x>0~","~x<5/2~"]);
ask("The variable is the base","What is the domain of ~f(x)=\\log_x4~?",domain,[0.5,4],"~0<x<1~ or ~x>1~",
  "The fixed argument 4 is positive. Inspect the base instead.","We need ~x>0~ and ~x\\ne1~ for the base.",
  "This leaves ~0<x<1~ or ~x>1~. For instance, one half is allowed.",
  ["~x>1~","~x>0~","~x\\ne1~","~0<x<1~ or ~x>1~"]);
section("The natural logarithm",undefined,12,[17,19,20,22],
  "A natural logarithm uses the special base e. The ln key returns the power of e needed to make a given positive number. Predict the sign before using a calculator.",
  ["Check a calculator result","To solve ~e^u=0.36~, write ~u=\\ln 0.36~. The calculator gives approximately −1.021651. The negative sign makes sense because ~0.36<1~. Use the unrounded result as the exponent of e to recover 0.36."]);
ask("What does ln mean?","If ~p=\\ln 1.75~, which equation must hold?",inverse,[1.75,1],"~e^p=1.75~",
  "Identify the base of a natural logarithm.","We can write ~p=\\log_e 1.75~. Here p is the required power of e.",
  "This is equivalent to ~e^p=1.75~.",
  ["~p^e=1.75~","~e^p=1.75~","~10^p=1.75~","~e^{1.75}=p~"]);
ask("Predict before calculating","Which interval contains ~\\ln 0.75~? Use ~1/e\\approx0.368~.",inverse,[0.75,1],"~-1<\\ln 0.75<0~",
  "Locate 0.75 between two powers of e.","We have ~e^{-1}<0.75<e^0~.",
  "Since the exponential curve rises, its input for height 0.75 must lie strictly between −1 and 0.",
  ["~\\ln 0.75<-1~","~-1<\\ln 0.75<0~","~0<\\ln 0.75<1~","~\\ln 0.75>1~"]);
ask("Use the correct key","Use a calculator to evaluate ~\\ln 7.3~ to three decimal places.",inverse,[7.3,1],"1.988",
  "Use ln for base e. The common logarithm uses a different key.","The calculator gives ~\\ln 7.3\\approx1.98787435~. This is just below 2, as expected because ~7.3<e^2~.",
  "The fourth decimal digit is 8. Round to 1.988.","precision");
ask("An output below one","Find ~t~ if ~e^t=0.42~. Give your answer to four decimal places.",inverse,[0.42,1],"-0.8675",
  "The answer should be negative. Enter the positive number 0.42 after ln.","The missing power is ~t=\\ln 0.42\\approx-0.86750057~.",
  "To four decimal places the answer is −0.8675. Raising e to this power gives approximately 0.42.","precision");
ask("Three exact values","Without a calculator, enter ~\\ln 1~, ~\\ln e~ and ~\\ln(1/e)~ in that order.",inverse,[1,1],[0,1,-1],
  "Write each argument as a power of e.","We know ~1=e^0~, ~e=e^1~ and ~1/e=e^{-1}~.",
  "Reading the three exponents gives 0, 1 and −1.",order);
ask("A timer in minutes","A simulation displays ~M=12e^t~, where ~t~ is measured in hours. When does M reach 30? Give the elapsed time in minutes to the nearest minute.",inverse,[2.5,1],55,
  "Isolate the power first. Convert hours into minutes before rounding.","Divide by 12 to get ~e^t=2.5~. Hence ~t=\\ln 2.5\\approx0.916291~ hours.",
  "Use the unrounded value to find ~60\\ln 2.5\\approx54.9774~ minutes. This rounds to 55 minutes.");

section("Undo and reflect",undefined,12,[23,24,26,27],
  "Inverse functions exchange inputs and outputs. A point on one graph appears with its coordinates swapped on the inverse graph. Check the starting input before undoing two operations.",
  ["Follow a value in both directions","Starting at −2, the exponential gives ~e^{-2}>0~. Taking its natural logarithm returns −2. The point ~(-2,e^{-2})~ on ~y=e^x~ reflects to ~(e^{-2},-2)~ on ~y=\\ln x~ across the line ~y=x~."]);
ask("Start with exp","Find the exact value of ~\\ln(e^{-2.5})~.",inverse,[-2.5,0],"-5/2",
  "The negative number is an exponent. The argument of ln is positive.","First ~e^{-2.5}~ is positive, so taking its natural logarithm is allowed.",
  "The logarithm asks for the original exponent, giving ~\\ln(e^{-2.5})=-2.5~.");
ask("Start with ln","Evaluate ~e^{\\ln(3/4)}~ exactly.",inverse,[0.75,1],"3/4",
  "First check whether the input to ln is allowed.","Three quarters is positive. The logarithm gives the exponent required to produce ~3/4~ from e.",
  "Raising e to that exponent returns ~3/4~. No intermediate decimal is needed.");
ask("What happens at −1?","For ~t=-1~, which expression is defined and returns −1 in real arithmetic?",inverse,[-1,1],"~\\ln(e^t)~ only",
  "Use Reverse order. Pay attention to the first operation.","In ~e^{\\ln t}~, the first operation would be ~\\ln(-1)~, which has no real value.",
  "In the other order, ~e^{-1}>0~ and ~\\ln(e^{-1})=-1~. Only the process starting with the exponential is valid.",
  ["Both expressions","~e^{\\ln t}~ only","~\\ln(e^t)~ only","Neither expression"]);
ask("Swap the coordinates","Reflect the point ~(1,e)~ on ~y=e^x~ in the line ~y=x~. Which point on ~y=\\ln x~ results?",mirror,[1,0],"~(e,1)~",
  "The output of the first function becomes the input of the inverse.","A reflection in ~y=x~ swaps the two coordinates, sending ~(1,e)~ to ~(e,1)~.",
  "This agrees with ~\\ln e=1~. Reveal the second curve to check the point.",
  ["~(1,e)~","~(e,1)~","~(-1,e)~","~(e,-1)~"]);
ask("What happens to the axes?","Select every true statement about the graph of ~y=\\ln x~.",mirror,[0,1],"It passes through ~(1,0)~.|Its vertical asymptote is ~x=0~.|Its range is all real numbers.",
  "Reflect the point (0, 1) and the horizontal asymptote of the exponential curve.","The point ~(0,1)~ becomes ~(1,0)~, and the asymptote ~y=0~ becomes ~x=0~.",
  "The inverse has domain ~x>0~ and range all real numbers. It never meets the vertical axis.",
  ["It passes through ~(1,0)~.","Its vertical asymptote is ~x=0~.","It has a y-intercept.","Its range is all real numbers."]);

section("Exit check",undefined,8,[28,29,30],
  "Start with the definition. Check that all logarithms are allowed. Use an exact power where possible and round only at the last step.",
  ["A final sense check","If ~\\log_b 16=-2~, then ~b^{-2}=16~. This gives ~b^2=1/16~. Only the positive root ~b=1/4~ is a valid base. Check that ~(1/4)^{-2}=16~."]);
ask("Exit · a fractional base","Evaluate ~\\log_{1/4}8~ exactly.",bridge,power(2,-3,1,1),"-3/2",
  "A half power of one quarter gives one half. Find the exponent for 2, then for 8.","We have ~(1/4)^{-1/2}=2~.",
  "Cubing this gives ~(1/4)^{-3/2}=8~. The logarithm is ~-3/2~.");
ask("Exit · find the input","Solve ~\\ln(e^{2t-1})=-3~ for real ~t~.",inverse,[-3,0],-1,
  "The input to the exponential in the model is the entire expression ~2t-1~.","The exponential is always positive. Applying its inverse returns the exponent, so ~2t-1=-3~.",
  "It follows that ~2t=-2~ and ~t=-1~. The exponent then equals −3.");
ask("Exit · a point on the inverse","The point ~(u,-1.5)~ is on ~y=\\ln x~. Find ~u~ to three decimal places.",mirror,[-1.5,0],"0.223",
  "Reflect the point in the line ~y=x~ to read the corresponding exponential value.","We have ~\\ln u=-1.5~, so the point ~(-1.5,u)~ lies on ~y=e^x~.",
  "Hence ~u=e^{-1.5}\\approx0.22313016~. To three decimal places this is 0.223.","precision");

export const amLogarithmsDeck=assemble(additionalLessons[7],groups,cards,{model:bridge,seed:power(3,4)},{
  hook:"A machine raises 3 to the power you enter. Its display shows 81. What number went in, and how could a second machine reverse the process?",
  objective:"Read a logarithm as a missing exponent, test its domain and use the inverse relationship between the exponential and the natural logarithm.",
  success:"I can evaluate a logarithm, explain when a real answer exists and swap coordinates to move between inverse graphs.",
  codes:"0606 · 6.1 · Logarithms and natural inverses",
  homework:"Make four pairs of matching cards. Write a power on one card and its logarithm statement on the other. Include a reciprocal and a fractional exponent. Add one invalid logarithm and explain why it cannot join a pair.",
  examples,notes:[
    ["Definition","For ~b>0~, ~b\\ne1~ and ~y>0~, ~\\log_b y=x~ exactly when ~b^x=y~. The logarithm is the exponent."],
    ["Two bases","The common logarithm ~\\lg y~ has base 10. The natural logarithm ~\\ln y~ has base e."],
    ["Useful powers","For any allowed base, ~\\log_b 1=0~ and ~\\log_b b=1~. Negative exponents take reciprocals and fractional exponents involve roots."],
    ["Check the order","We have ~\\ln(e^t)=t~ for all real t. The expression ~e^{\\ln t}=t~ requires ~t>0~."],
    ["Inverse graphs","The point ~(t,e^t)~ reflects to ~(e^t,t)~ across ~y=x~. The graph of ~y=\\ln x~ passes through ~(1,0)~ and has vertical asymptote ~x=0~."]
  ]
});
