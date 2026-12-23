import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-place-value";

section("Warm-up · name the place",reader,4,[1,5],"Read the columns on either side of the fixed decimal point. One move left gives a digit ten times its old value. One move right makes its value one tenth as large.",
  ["Keep the zero","In 4.06, the 6 means six hundredths. Without the zero holding the tenths place, 4.6 would have six tenths."]);
function place(title:string,number:string,d:number,p:number,which:string,answer:number,why:string){
  ask(title,"In "+number+", what is the value of the digit "+which+"?","s7FixedPoint",[d,p,1,0],answer,
    "Start at the ones column. Count columns to the digit.",why,"This digit contributes "+answer+" to the number. Compare with its place after multiplying by 10.");
}
place("Before the point","84.6",846,1,"8",80,"The 8 occupies the tens column, so it represents eight tens.");
place("Tenths in a length","31.7",317,1,"7",.7,"The 7 is the first digit after the point. It means seven tenths.");
place("A zero between digits","6.09",609,2,"9",.09,"The zero holds the tenths place. Nine hundredths follow.");
place("Two places before ones","725.4",7254,1,"7",700,"The 7 is in the hundreds column. Count two steps left from ones.");
place("A tiny contribution","0.508",508,3,"8",.008,"The third place after the point is thousandths.");
place("Inside a decimal","2.175",2175,3,"7",.07,"Count two places after the point to reach the hundredths.");
place("A thousands column","9062",9062,0,"9",9000,"The first digit represents nine groups of one thousand.");
place("Beside a zero","60.24",6024,2,"6",60,"The 0 stands in ones and the 6 in tens.");
place("Ones among zeros","305.8",3058,1,"5",5,"The 5 is immediately before the decimal point.");
place("At the far right","3.401",3401,3,"1",.001,"The 1 is one thousandth. Zero hundredths hold its position.");

function shift(title:string,question:string,d:number,p:number,n:number,divide:number,answer:number|string,why:string,check:string){
  ask(title,question,"s7FixedPoint",[d,p,n,divide],answer,
    "Keep the point fixed. Name the starting place of the first non-zero digit.",why,check);
}
section("Warm-up · ten times or one tenth",reader,4,[16,19],"Estimate whether a positive answer should be bigger or smaller. Watch how a single column shift changes every digit, including an internal zero.",
  ["A paired check","~2.07\\times10=20.7~. Dividing 20.7 by 10 takes the digits back to 2.07."]);
shift("Tens into hundreds","Ten boxes each hold 36 pins. How many pins altogether?",36,0,1,0,360,"Move both digits left one place. The 3 now means 300.","The 6 means 60. The total is 360.");
shift("A tenth of a litre count","Share 43 litres equally among ten containers. How many litres in each?",43,0,1,1,4.3,"Four tens become four ones and three ones become three tenths.","Each receives 4.3 litres. Ten copies make 43.");
shift("Ten strips","Each strip is 0.8 m. Find the length of ten strips in metres.",8,1,1,0,8,"Eight tenths move to eight ones.","~0.8\\times10=8~ m.");
shift("A narrow gap","Divide a 7 cm gap into ten equal spaces. Find one space in cm.",7,0,1,1,.7,"The 7 moves from ones to tenths.","Ten spaces of 0.7 cm give the original 7 cm.");
shift("Restore the ones","Scale 0.43 up by a factor of 10.",43,2,1,0,4.3,"The 4 moves to ones. The 3 moves to tenths.","The result 4.3 is between 4 and 5.");
shift("Cross two zeros","Find one tenth of 0.06.",6,2,1,1,.006,"Six hundredths become six thousandths.","~0.006\\times10=0.06~.");
shift("Zero in the middle","Find ten times 5.02.",502,2,1,0,50.2,"Keep the zero between 5 and 2 as the digits move left.","The 5 contributes 50 and the 2 contributes 0.2.");
shift("A tenth of a price","Ten tickets cost 125 dollars altogether. Find the equal price of one in dollars.",125,0,1,1,12.5,"Divide 125 by ten. The 5 moves to tenths.","The answer is 12.5 dollars. Ten lots of 12.5 give 125.");
ask("A scaling wall","Build three rows. Put 0.37 on the bottom. Each row is ten times the one below. Enter the middle and top values in order.","s7ScaleWall",[37,2,1,0],[3.7,37],
  "Make two separate moves left.","One shift gives 3.7. A second shift gives 37.","The top is one hundred times the bottom. ~37\\div100=0.37~.","ordered");

section("Warm-up · estimate a reading",reader,4,[25,29],"Round to the nearest whole number or the requested decimal place. Locate the two possible answers and compare distances. For a positive halfway value choose the larger one.",
  ["An estimate","A measured mass of 6.48 kg is closer to 6.5 than 6.4. It rounds to 6.5 kg to one decimal place."]);
function round(title:string,s:string,d:number,p:number,k:number,answer:string,why:string){
  ask(title,"Round "+s+" to "+(k===0?"the nearest whole number":k===1?"one decimal place":"two decimal places")+".",
    "decimalLens",[d,p,k],answer,"Identify the first digit after the place you want to keep.",why,
    "Write "+answer+" at the requested precision.","precision");
}
round("Below a midpoint","56.3",563,1,0,"56","The tenths digit is 3, so 56 is nearer than 57.");
round("Halfway between integers","128.5",1285,1,0,"129","The distances to 128 and 129 are equal. Choose 129.");
round("Over the half mark","7.82",782,2,0,"8","The distances are 0.82 to 7 and 0.18 to 8.");
round("Tenths of a metre","14.27",1427,2,1,"14.3","Seven hundredths take us beyond 14.25, the midpoint.");
round("Keep a tenth","0.64",64,2,1,"0.6","The hundredths digit is 4, so stay at six tenths.");
round("Carry into ten","9.96",996,2,1,"10.0","9.96 is closer to 10.0 than to 9.9. Retain the zero in tenths.");
round("A close finish","3.125",3125,3,2,"3.13","This is halfway between 3.12 and 3.13. Choose the higher hundredth.");
round("Check the next digit","18.204",18204,3,2,"18.20","The third decimal digit is 4. Keep zero hundredths.");
round("A short distance","0.087",87,3,2,"0.09","The 7 in thousandths rounds the 8 hundredths up to 9.");
ask("A shared resource","A library has 47 tablets for 20 tables. Find the mean number of tablets per table to one decimal place.","decimalLens",[235,2,1],"2.4",
  "Divide first, then round the average.","~47\\div20=2.35~. This is exactly halfway between 2.3 and 2.4.","Report 2.4 tablets per table on average. The mean need not be a whole number.","precision");

section("Read a power of ten",reader,5,[32,34,37],"A positive whole exponent counts factors of ten. Each extra factor gives a value ten times as large. A power of ten written in ordinary digits is 1 followed by as many zeros as the exponent.",
  ["Count the factors","~10^3=10\\times10\\times10=1000~. Three tens added would give only 30."]);
function ten(title:string,question:string,power:number,key:number,why:string,check:string){
  ask(title,question,"s7BuildTen",[power,0],key,"Count factors of ten, starting with one factor for 10.",why,check);
}
ten("Two factors","Write ~10^2~ as an ordinary number.",2,100,"Two factors of ten give ~10\\times10~.","That is 100 with two zeros.");
ten("Four factors","Evaluate ~10\\times10\\times10\\times10~.",4,10000,"The first pair gives 100 and the second gives 100.","~100\\times100=10000~.");
ask("Read the little digit","What does the 5 in ~10^5~ tell you?","s7BuildTen",[5,0],"There are five factors of 10",
  "Is this repeated addition or multiplication?","The exponent counts the factors in the product.","Five factors give 100000. Adding five tens gives just 50.",["The value is 50","There are five factors of 10","There are ten factors of 5"]);
ten("Write a million","Give the ordinary value of ten to the sixth power.",6,1000000,"Six factors make two groups of three factors.","~1000\\times1000=1000000~.");
ask("Who stays still?","Three people hold digit cards 8, 1 and 6 to show 8.16. A fourth holds the decimal point. To multiply by 100 on a place chart, what should happen?","s7FixedPoint",[816,2,2,0],"Digits move two columns left",
  "The point always separates ones from tenths.","Each of the two factors of ten moves every digit one column left.","The 8 reaches hundreds. The 6 reaches ones. The result is 816.",["Point moves two columns left","Digits move two columns right","Digits move two columns left"]);
shift("Change the value of a card","The cards show 0.816. What number appears after one shift left?",816,3,1,0,8.16,"The 8 changes from tenths to ones.","The other digits also move. The result is 8.16.");
shift("Reverse the card shift","Start at 816 and divide by one hundred. Which number is now shown?",816,0,2,1,8.16,"The 8 moves from hundreds to ones.","This is 8.16. Multiplying by 100 restores 816.");
shift("Three steps from tenths","Which number results from multiplying 0.816 by 1000?",816,3,3,0,816,"Move every digit three columns to the left.","The 8 now means 800. The result is 816.");

section("Find the missing exponent",reader,4,[38,43],"Find the number of tenfold steps between two values. Multiplying by 100 and then by 1000 gives five tenfold steps in all.",
  ["Split the route","~10^5=100\\times1000~. You can check it by counting the two zeros and the three zeros after the 1 in each factor."]);
ten("Name the exponent","Complete ~10^n=1000~. Give n.",3,3,"Count the zeros after 1.","Three factors are needed. ~10^3=1000~.");
ask("Find a product","Which product equals ~10^4~?","s7BuildTen",[4,0],"100 × 100",
  "A factor of 100 contains two factors of ten.","Two hundreds multiplied give four factors of ten.","~100\\times100=10000~. Four tens added would only be 40.",["10 × 4","100 × 100","1000 × 100"]);
ten("Seven steps","Find n when ~10^n=10000000~.",7,7,"The number is one followed by seven zeros.","It equals a million times ten, so n is 7.");
ask("Count a single ten","Which number is ~10^1~?","s7BuildTen",[1,0],"10",
  "The product contains just one factor.","One factor of ten is ten itself.","It has a single zero after the 1.",["1","10","100"]);
ten("A thousand hundreds","A store counts 1000 packets of 100 pins. Write the total as a power of 10 and enter the exponent.",5,5,
  "1000 gives three factors of ten and 100 gives two.","Five factors give ~10^5=100000~ pins.");
ask("Compare two powers","How many times as large is ~10^6~ as ~10^2~?","s7BuildTen",[6,0],"10000",
  "Remove the two factors that both powers contain.","Of six factors, four remain after dividing by 100.","~1000000\\div100=10000~.",["4","1000","10000","100000000"]);
ten("Eight factors","How many zeros follow the 1 in the ordinary value of ~10^8~?",8,8,"Each factor moves the 1 left one place.","Eight factors give 100000000, with eight zeros.");
ask("Reject an addition shortcut","Which claim about ~10^3~ and ~10^2~ is true?","s7BuildTen",[3,0],"The first is ten times the second",
  "Evaluate both numbers.","The values are 1000 and 100.","The quotient is 10. The difference is 900.",["The first is one more","The first is ten times the second","The difference is 10"]);
ten("Missing factor","In ~100\\times\\square=1000000~, what number fills the box?",4,10000,
  "A million has six zeros. Two come from 100.","The missing factor is ~10^4=10000~.");
ten("Make a thousand larger","How many times as large as a thousand is a hundred thousand?",2,100,
  "Compare 100000 with 1000 by dividing.","There are two extra factors of ten, so the answer is 100.");
ten("The next power","What is the next larger power of ten after 1000000?",7,10000000,"Multiply by another ten.","Seven factors give 10000000.");
ten("Choose an equal split","Two identical positive powers of ten multiply to give a million. Enter the exponent of each factor.",3,3,
  "Split six factors of ten into two equal groups.","Each group contains three factors. ~1000\\times1000=1000000~.");
ask("Rearrange the standing chart","Three digit cards show 2.04. Keep the point fixed. Give the readings after multiplying the original by 10 and by 1000, in order.","s7FixedPoint",[204,2,3,0],[20.4,2040],
  "Return the cards to the original columns before each move.","One place left gives 20.4. Three places left put the 2 in thousands.","The zero between 2 and 4 stays between them. The second value is 2040.","ordered");

section("Multiply across the point",reader,4,[55,59],"Move every digit left one place for each factor of 10. Fill any empty columns needed to show the size of the number. Check by estimating.",
  ["A zero with a job","~4.2\\times100=420~. The 2 reaches tens. A zero now holds the ones column."]);
shift("A hundred sets","Find the number of cards in 100 sets of 74.",74,0,2,0,7400,"The 7 reaches thousands and the 4 reaches hundreds.","74 hundreds give 7400 cards.");
shift("A larger batch","Calculate ~608\\times1000~.",608,0,3,0,608000,"The 6 moves from hundreds to hundred thousands.","608 groups of 1000 give 608000.");
shift("An exact tenth","Find ~9.6\\times100~.",96,1,2,0,960,"The 9 reaches hundreds and the 6 reaches tens.","Include a zero for ones to give 960.");
shift("A hundredth becomes ten","Work out ~0.01\\times1000~.",1,2,3,0,10,"One hundredth becomes one tenth, then one, then ten.","After three steps the answer is 10.");
ask("Test a shortcut","Mina writes 6.400 for ~6.4\\times100~ by adding two zeros. What did her written change do?","s7FixedPoint",[64,1,2,0],"Kept the value at 6.4",
  "Compare tenths in 6.4 and 6.400.","The last two zeros count hundredths and thousandths. Both counts are zero.","6.400 still means 6.4. Moving the digits two columns left instead gives 640.",["Multiplied it by 100","Kept the value at 6.4","Divided it by 100"]);
shift("Scale an image","A length of 0.037 cm is enlarged by a factor of 100. Give the new length in cm.",37,3,2,0,3.7,"The 3 moves from hundredths to ones.","The 7 moves to tenths. The length becomes 3.7 cm.");
shift("Follow the internal zero","Calculate ~7.005\\times100~.",7005,3,2,0,700.5,"Two steps left put 7 in hundreds and 5 in tenths.","The answer is 700.5, a little more than 700.");
shift("Fill the rightmost column","Calculate ~13.09\\times1000~.",1309,2,3,0,13090,"The 9 starts in hundredths and finishes in tens.","Keep the middle zero and put a zero in ones. This gives 13090.");
shift("Beyond thousands","Find ~0.63\\times10^5~.",63,2,5,0,63000,"Two moves give 63. There are three more moves left.","~63\\times1000=63000~.");

section("Explain the size",reader,5,[60,66],"Before calculating, put the input between nearby values. Multiply those by the same positive factor. Use this range to reject impossible answers.",
  ["A quick size check","~0.42~ lies between 0.4 and 0.5. Multiplying by 100 gives a result between 40 and 50, so 4.2 cannot be right."]);
shift("Keep both zeros","Calculate ~1.002\\times10^4~.",1002,3,4,0,10020,"Three shifts give 1002 and the fourth gives 10020.","This is slightly more than 10000, as expected.");
shift("A million copies","Each item weighs 0.024 g. Find the combined mass of a million items in grams.",24,3,6,0,24000,"A thousand items weigh 24 g. A million contain a thousand such groups.","The total is ~24\\times1000=24000~ g.");
shift("Move four places","Find the product of 50.7 and ten thousand.",507,1,4,0,507000,"After one shift the value is 507. Three shifts remain.","~507\\times1000=507000~, close to half a million.");
ask("Which range?","In which range must ~0.308\\times10^3~ lie?","s7FixedPoint",[308,3,3,0],"Between 300 and 400",
  "Compare 0.308 with 0.3 and 0.4.","Scaling the comparison numbers gives 300 and 400.","The exact result is 308.",["Between 3 and 4","Between 30 and 40","Between 300 and 400"]);
ask("Track the zero","A pupil drops both zeros in 2.006 before multiplying by 100. Which result should replace the pupil’s answer?","s7FixedPoint",[2006,3,2,0],"200.6",
  "Follow the 6 from thousandths.","The 2 moves to hundreds and the 6 to tenths.","The answer is 200.6. Removing the internal zeros would change the starting value.",["260","200.6","20.06","206"]);
ask("A product below one","Select each product that is less than one.","s7FixedPoint",[4,3,2,0],"0.004 × 100|0.07 × 10",
  "Find the value of the first non-zero digit after shifting.","The four products are 0.4, 1, 0.7 and 3.","Only 0.4 and 0.7 are below one.",["0.004 × 100","0.1 × 10","0.07 × 10","0.003 × 1000"]);
ask("Describe one method","Which explanation works for multiplying any positive decimal by 1000?","s7FixedPoint",[309,3,3,0],"Every digit moves three places left",
  "Test each idea on a decimal such as 0.309.","A factor of 1000 means three factors of 10. Each moves every digit left by one column.","For example 0.309 becomes 309. Appending zeros to 0.309 would leave the value unchanged.",["Append three zeros","Every digit moves three places left","Move only the first non-zero digit"]);
shift("Pack a thousand pieces","One piece measures 0.405 m. Give the length in metres of 1000 joined without overlap.",405,3,3,0,405,"Three places left turn thousandths into ones.","The total measures 405 m, just over 400 m.");

section("What is the missing scale?",reader,4,[71,74],"Track the same non-zero digit from the start to the finish. The number of columns it crosses gives the exponent. The direction tells you whether to multiply or divide.",
  ["Compare readings","From 0.056 to 56, the 5 moves from hundredths to tens. That is three places left, so the scale factor is 1000."]);
function scale(title:string,question:string,d:number,p:number,n:number,div:number,answer:number,why:string,check:string){
  ask(title,question,"s7FixedPoint",[d,p,n,div],answer,"Track one non-zero digit, then verify the move using another digit if possible.",why,check);
}
scale("Between 36 and 360","Complete ~36\\times\\square=360~.",36,0,1,0,10,"The 3 shifts from tens to hundreds.","One column left means multiplication by 10.");
scale("Follow a hundredth","What factor turns 0.54 into 54?",54,2,2,0,100,"The 4 shifts from hundredths to ones.","Two columns left give a factor of 100.");
scale("A small start","Find the missing multiplier in ~0.009\\times\\square=9~.",9,3,3,0,1000,"The 9 reaches ones from thousandths.","Three factors of 10 give 1000.");
scale("Read the exponent carefully","Complete ~7.08\\times10^n=70800~. Give n.",708,2,4,0,4,"The 7 moves from ones to ten thousands.","Four columns left give exponent 4. The multiplier is 10000.");
scale("From a whole number","Find n if ~26\\times10^n=2600000~.",26,0,5,0,5,"The 6 moves from ones to hundred thousands.","The five shifts correspond to exponent 5.");
scale("Undo a large value","What number divides 9600 to give 9.6?",9600,0,3,1,1000,"The 9 moves from thousands to ones.","Three places right mean division by 1000.");
scale("Keep the middle zero","Complete ~5.03\\div\\square=0.0503~.",503,2,2,1,100,"The 5 moves from ones to hundredths.","Two places right give a divisor of 100.");
scale("A shift across ones","Find n if ~238\\div10^n=0.00238~.",238,0,5,1,5,"The 2 moves from hundreds to thousandths.","Two steps reach ones. Three more reach thousandths, making five in all.");

section("Rebuild the start",reader,5,[79,82],"When the starting number is missing, undo the given operation. Distinguish a missing starting amount from a missing divisor. Substitute your answer into the original calculation.",
  ["Recover a measurement","A display multiplies a length by 100 to show 7.2. The original reading was ~7.2\\div100=0.072~."]);
scale("Reverse a product","A number multiplied by 1000 gives 48. What was the original number?",48,0,3,1,.048,"Undo the multiplication by dividing 48 by 1000.","~0.048\\times1000=48~.");
ask("Which inverse?","A pupil knows ~x\\times100=32~. Which instruction finds x?","s7FixedPoint",[32,0,2,1],"Divide 32 by 100",
  "The original operation made x larger.","Undo multiplication by 100 with division by 100.","~x=0.32~. Multiplying by 100 returns 32.",["Multiply 32 by 100","Subtract 100 from 32","Divide 32 by 100"]);
scale("Back to a decimal","Complete ~\\square\\times10^4=830~.",830,0,4,1,.083,"Four steps right from 830 lead to 0.083.","~0.083\\times10000=830~.");
scale("Restore a dividend","A number divided by 1000 gives 0.64. Find the number.",64,2,3,0,640,"Multiply the quotient by 1000.","~640\\div1000=0.64~.");
scale("Restore a small dividend","Find the missing input in ~\\square\\div100=0.007~.",7,3,2,0,.7,"Two steps left from 0.007 give 0.7.","~0.7\\div100=0.007~.");
ask("Same input, different output","An input multiplied by 10 gives 52. What would the same input multiplied by 1000 give?","s7FixedPoint",[52,1,3,0],"5200",
  "The second multiplier is a hundred times the first.","The input is 5.2. Multiplying by 1000 gives 5200.","Equivalently, multiply 52 by the extra factor of 100.",["520","5200","52000"]);
ask("A misleading zero count","To find a missing power, a pupil counts only the zeros in 4000. What is the multiplier in ~0.4\\times\\square=4000~?","s7FixedPoint",[4,1,4,0],"10000",
  "The 4 starts in tenths.","It takes one step to reach 4 and three more to reach 4000.","The full move is four places. The multiplier is 10000.",["1000","10000","100000"]);
ask("More than one solution","Which positive powers of 10 can replace the blank in ~0\\times\\square=0~?","s7FixedPoint",[0,0,2,0],"Every positive power of 10",
  "Try two different powers.","A product with zero is zero, whatever the other factor.","There is no moving non-zero digit, so this equation cannot determine a unique power.",["10 only","100 only","Every positive power of 10"]);
ask("Which starting value?","A number divided by ten thousand is 0.031. Select the starting number.","s7FixedPoint",[31,3,4,0],"310",
  "Reverse the four steps.","Multiplying 0.031 by 1000 gives 31. One more shift gives 310.","Dividing 310 by 10000 returns 0.031.",["31","310","3100"]);

function divideRun(title:string,start:string,d:number,p:number,n:number,lastTwo:(number|string)[],work:string){
  ask(title,"Begin at "+start+" and divide by 10 exactly "+n+" times. Enter the last two results in order.","s7RepeatedTenth",[d,p,n],lastTwo,
    "Write a row after each division. Keep the ones column visible.",work,
    "The final answer is also "+start+" divided by "+(10**n)+". Check it by multiplying back.","ordered");
}
section("Divide past the ones column",reader,4,[88,91],"Each division by 10 moves all digits one place right. As soon as there are no whole units, show a zero before the decimal point. Continue filling empty places until the first non-zero digit.",
  ["Two views","~23\\div100=0.23~. The two separate divisions give 2.3 and then 0.23."]);
shift("Share sixty-three","Calculate ~63\\div100~.",63,0,2,1,.63,"The 6 reaches tenths and the 3 reaches hundredths.","The result is 0.63, less than one.");
divideRun("Two steps from seventy-one","71",71,0,2,[7.1,.71],"The 7 reaches ones in 7.1, then tenths in 0.71.");
shift("A thousand shares","Divide 906 equally among 1000 shares. Find one share.",906,0,3,1,.906,"The 9 moves from hundreds to tenths. Keep zero hundredths.","The share is 0.906. A thousand such shares give 906.");
divideRun("Follow the zero","204",204,0,3,[2.04,.204],"The successive results are 20.4, 2.04 and 0.204. The 0 stays between 2 and 4.");
shift("One thousandth of a digit value","Find one thousandth of 8.",8,0,3,1,.008,"Move 8 from ones to thousandths.","Two zeros hold tenths and hundredths. The answer is 0.008.");
divideRun("Start below ten","5.8",58,1,3,[.058,.0058],"The sequence is 0.58, 0.058, 0.0058.");
shift("Past the hundredths","Evaluate ~12.3\\div10^4~.",123,1,4,1,.00123,"One shift gives 1.23. Three more shifts give 0.00123.","Multiplying by 10000 gives 12.3.");
divideRun("From a thousand","1000",1000,0,4,[1,.1],"The stages are 100, 10, 1 and 0.1.");

section("Small quotients and checks",reader,4,[96,100],"Use groups of three shifts when the power is large. Check that the first non-zero digit has reached the intended column. Read the number back before checking.",
  ["Group the divisions","To divide 640 by a million, divide by 1000 twice. This gives 0.64 and then 0.00064."]);
shift("Ten thousand equal parts","Calculate ~4.9\\div10000~.",49,1,4,1,.00049,"The 4 moves to the fourth decimal place.","The quotient is 0.00049. Multiplying by 10000 returns 4.9.");
divideRun("Only tenths to start","0.6",6,1,4,[.0006,.00006],"The steps give 0.06, 0.006, 0.0006, 0.00006.");
shift("Two groups of three","Divide 325 by a million.",325,0,6,1,.000325,"First divide by 1000 to get 0.325. Repeat.","The result 0.000325 has six decimal places.");
divideRun("Five divisions","87",87,0,5,[.0087,.00087],"After three steps there is 0.087. The next two results are 0.0087 and 0.00087.");
shift("Track two middle zeros","Calculate ~4005\\div10^5~.",4005,0,5,1,.04005,"Three steps give 4.005. Two more give 0.04005.","The pair of zeros between 4 and 5 matters.");
shift("A tiny sensor reading","A sensor displays 0.082 after scaling a signal up by 1000. Find the original signal.",82,3,3,1,.000082,"Undo the scaling by three shifts right.","0.000082 multiplied by 1000 returns 0.082.");
shift("One millionth","What is one millionth of 2?",2,0,6,1,.000002,"The 2 moves to the sixth decimal place.","There are five zeros after the point before the 2. The result is 0.000002.");
divideRun("Six rows after the start","705",705,0,6,[.00705,.000705],"After three steps there is 0.705. The next three are 0.0705, 0.00705 and 0.000705.");

section("One length, different units",reader,5,[106,110,113],"A centimetre contains 10 mm, a metre contains 100 cm and a kilometre contains 1000 m. For the same length you need more small units. Combine the factors for longer journeys.",
  ["A path","~1.2~ km is ~1200~ m. Each metre contains 1000 mm, so the path measures 1200000 mm."]);
function convert(title:string,task:string,v:number[],key:number,why:string,check:string){
  ask(title,task,"s7LengthStep",v,key,"Are you counting smaller units or larger ones?",why,check);
}
convert("Pencil line","A line is 8.4 cm long. Find its length in mm.",[84,1,1,0],84,"Each centimetre contributes ten millimetres.","~8.4\\times10=84~ mm.");
convert("An insect","A beetle measures 17 mm. Express this length in cm.",[17,0,0,1],1.7,"Centimetres are ten times as long as millimetres.","~17\\div10=1.7~ cm.");
convert("A doorway","A door is 2.04 m high. Give the height in cm.",[204,2,2,1],204,"Each metre contains one hundred centimetres.","~2.04\\times100=204~ cm.");
convert("Ribbon spool","A ribbon measures 325 cm. Find the length in metres.",[325,0,1,2],3.25,"Convert 300 cm into 3 m and 25 cm into 0.25 m.","The total is 3.25 m.");
convert("Model tower","A model is 0.765 m high. Give its height in mm.",[765,3,2,0],765,"Go from metres to centimetres and then millimetres, multiplying by 100 and by 10.","~0.765\\times1000=765~ mm.");
convert("A narrow seam","A seam is 6 mm wide. How many metres is this?",[6,0,0,2],.006,"A metre has 1000 millimetres, so divide by 1000.","Six thousandths of a metre is 0.006 m.");
convert("Running trail","Convert a 4.08 km trail into metres.",[408,2,3,2],4080,"A kilometre contains one thousand metres.","~4.08\\times1000=4080~ m.");
convert("A covered walkway","A walkway measures 85 m. Convert this to kilometres.",[85,0,2,3],.085,"There are fewer kilometres than metres in the same length.","~85\\div1000=0.085~ km.");
convert("Through two units","A cycle lane is 0.75 km long. How many centimetres is this?",[75,2,3,1],75000,"First find 750 m. Multiply that by 100.","The lane is 75000 cm long.");
convert("A long measuring tape","A tape is 8060 cm long. Find the length in kilometres.",[8060,0,1,3],.0806,"~8060\\div100=80.6~ m.","~80.6\\div1000=0.0806~ km.");
convert("Power of six","Express 0.003 km in millimetres.",[3,3,3,0],3000,"The distance is 3 metres. Each metre contains 1000 mm.","The result is 3000 mm. The full factor is a million.");
convert("Travel up the ladder","A strip measures 4700 mm. Write this length in kilometres.",[4700,0,0,3],.0047,"Divide by one thousand twice.","4700 mm is 4.7 m, or 0.0047 km.");
convert("Check the return journey","An instrument records 95 mm. Write the measurement in kilometres, then explain how to reverse it.",[95,0,0,3],.000095,"Divide by a million, moving the digits six places right.","~0.000095~ km multiplied by 1000000 returns 95 mm.");

section("Compare methods and values",reader,4,[114,115],"Rename each quantity using the same units. For equal quantities, check that each non-zero digit has the same value. For unequal quantities, calculate the size of the gap.",
  ["One benchmark","~1.2\\times100~ and ~1200\\div10~ both give 120. Tracking the 1 takes it to hundreds both times."]);
ask("Count the matches","How many of these equal 58? Test ~0.58\\times100~, ~580\\div10~, ~5.8\\times100~ and ~58000\\div1000~.","s7FixedPoint",[58,2,2,0],3,
  "Write the four outputs in a row.","The values are 58, 58, 580 and 58.","Only the third misses the target, so three agree.");
ask("A group of equal lengths","Choose every measurement equal to 0.46 m.","s7LengthStep",[46,2,2,0],"460 mm|46 cm|0.00046 km",
  "Convert each measurement to metres.","460 mm and 46 cm both give 0.46 m. Dividing 0.46 by 1000 gives 0.00046 km.","4.6 cm gives 0.046 m. It is ten times too short.",["460 mm","4.6 cm","46 cm","0.00046 km"]);
scale("A chain of moves","Start at 2.06. Multiply by 1000 then divide by 10. Give the final value.",206,2,2,0,206,
  "Three places left followed by one right gives two places left.","~2060\\div10=206~.");
scale("Cancel part of the journey","Divide 409 by 10000 and multiply the result by 100. Give the answer.",409,0,2,1,4.09,
  "Two of the four right shifts are reversed.","A net division by 100 gives 4.09.");
ask("Which statement survives?","Which rule always works for a positive number divided by 100?","s7RepeatedTenth",[7,1,2],"Divide by 10 twice",
  "Test each rule on 0.7.","Dividing by ten twice gives 0.07 then 0.007. The combined divisor is 100.","Many numbers have no zeros to remove. Two successive divisions still work.",["Cross out two zeros","Divide by 10 twice","Subtract 100"]);
scale("One missing step","A machine first multiplies by 1000 and then divides by a fixed power of ten. It turns 6.4 into 0.64. Enter the divisor.",6400,0,4,1,10000,
  "The intermediate result is 6400. To reach 0.64 move four places right.","~6400\\div10000=0.64~.");

section("Exit check",reader,4,[120,121,122],"Track one digit, reverse a calculation and convert a measurement. Check each answer by undoing the operation.");
shift("Exit · follow the leading digit","Calculate ~0.072\\times10^4~.",72,3,4,0,720,"The 7 moves from hundredths to hundreds.","The answer is 720. Dividing by 10000 gives 0.072.");
scale("Exit · recover the power","Find n if ~560\\div10^n=0.0056~.",560,0,5,1,5,"The 5 travels from hundreds to thousandths, five places right.","~560\\div100000=0.0056~, so n is 5.");
convert("Exit · change the unit","Write 0.028 km in mm.",[28,3,3,0],28000,"First convert to 28 m. Then multiply by 1000.","The answer is 28000 mm. Dividing by a million restores 0.028 km.");

export const digitShiftsDeck=assemble(lowerLessons[15],groups,cards,{model:"s7FixedPoint",seed:[402,2,2,0]},{
  hook:"A printer enlarges a line of length 4.02 mm by a factor of 100. One estimate is about 4 mm, another about 400 mm. How can the cards 4, 0 and 2 settle it?",
  objective:"Use place value to multiply and divide whole numbers and decimals by positive whole powers of ten. Check the size using estimates, inverse operations and units.",
  success:"I can name a digit’s new place, explain each placeholder zero and recover a missing starting value or power.",
  codes:"7Np.01 · 7Np.02",
  homework:"Choose a number between 0 and 1 containing an internal zero. Sketch three place charts for the number, a thousand times the number and one hundredth of it. Write a length conversion involving the same digits and check by reversing it.",
  examples,notes:[
    ["Fixed point","The decimal point separates ones and tenths. Keep it fixed on a place value chart. Move the digits together."],
    ["Positive power","~10^n~ is a product of n tens for a positive integer n. Its ordinary form has n zeros after the 1."],
    ["Multiply","Every factor of ten moves each digit left one place. Fill empty places with zeros when needed."],
    ["Divide","Every division by ten moves each digit right one place. For a number below one include zero in the ones column."],
    ["Units","A metre contains 100 cm or 1000 mm. A kilometre contains 1000 m. Converting kilometres to millimetres multiplies by a million."],
    ["Estimate","Use nearby simple numbers to check size. For decimal rounding check the first discarded digit and show all the requested places."]
  ]
});
