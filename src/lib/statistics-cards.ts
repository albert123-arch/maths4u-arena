import type { AuthoredLesson, AuthoredCheck } from "./authored-study";

// Independent examples and transfer checks. Only reviewed, static cells enter this renderer.
type Card = [title:string, exampleTable:string, question:string, firstStep:string, conclusion:string,
  practiceTable:string, task:string, key:string, hint:string, explanation:string];
const cards:Record<string,Card>={
  stats_pgf_construct:[
    "Which outcome is missing?","Points|0|1|3;Chance|0.4|0.1|0.5","Which power between 0 and 3 is absent from the PGF?","A power records an outcome, even when the outcomes have gaps.","No score of 2 occurs. The coefficient of $t^2$ is zero.",
    "Tokens|0|2|5;Weight|2|3|5","Draw one token count with probabilities proportional to its weight. Find the coefficient of $t^2$.","3/10","The weights must first add to one after scaling.","The total weight is 10. Three units belong to outcome 2, giving $3/10$."
  ],
  stats_pgf_standard:[
    "Read a geometric series","Trials|1|2|3;Chance|1/3|2/9|4/27","A geometric count includes the first success. What is the ratio of consecutive nonzero coefficients?","Each extra trial requires one more failure.","The ratio is $(2/9)/(1/3)=2/3$.",
    "Power|0|1|2;Coefficient|0|0.4|0.24","These are the first coefficients for a geometric trial count. What is its mean?","5/2","One trial means success immediately.","Success has probability 0.4. The expected wait is $1/0.4=5/2$ trials."
  ],
  stats_pgf_coefficients:[
    "A missing coefficient","Power|0|1|4;Coefficient|0.15|a|0.55","All other coefficients are zero. Find a.","At 1 the PGF adds the probabilities.","Subtract 0.70 from 1 to get 0.30.",
    "Power|0|2|3;Coefficient|b|2b|0.4","All other coefficients are zero. What is the probability of exactly two?","2/5","Find b first. Then check the power asked for.","$3b=0.6$, so the coefficient at power 2 is $2b=0.4$."
  ],
  stats_pgf_moments:[
    "Recover the second moment","At 1|G′|G″;Value|2|5","Find the variance.","The second derivative counts ordered pairs. Add the mean to get the second moment.","The variance is $5+2-4=3$.",
    "Measure|Mean|Variance;Value|3|4","Find the second derivative of the PGF at 1.","10","Recover the second moment before subtracting the mean.","$E(X^2)=4+9=13$. Subtract 3 to get 10."
  ],
  stats_pgf_sums:[
    "Two independent checks","Success|No|Yes;First|1/2|1/2;Second|2/3|1/3","How likely is exactly one success?","There are two disjoint paths. Multiply within each path because the checks are independent.","$1/2$ times $1/3$ plus $1/2$ times $2/3$ gives $1/2$.",
    "Alarm|Off|On;A|3/4|1/4;B|2/5|3/5","Two independent alarms each add one signal when on. Find the coefficient of t in the PGF for the number of signals.","11/20","Mark each pair with one signal.","A alone gives $2/20$. B alone gives $9/20$. Together they account for $11/20$."
  ],
  stats_pgf_transform:[
    "Move the powers","X|0|1|2;Chance|0.2|0.5|0.3","Where does the mass at 1 move under $Y=2X+3$?","Transform the outcome and keep its probability.","Power 1 moves to power 5. Its coefficient stays 0.5.",
    "X|1|2|4;Chance|0.2|0.1|0.7","For $Y=9-2X$, find the coefficient of t in the PGF of Y.","7/10","Work backwards from Y equal to 1.","Only X equal to 4 maps to 1. Its probability is 0.7."
  ],
  stats_pgf_copies:[
    "Repeated independent copies","Value|0|1;Chance|0.6|0.4","What is the constant term for a sum of three independent copies?","Zero total requires all three copies to be zero.","Multiply the three chances to get $0.6^3=0.216$.",
    "Value|0|2;Chance|1/3|2/3","Add three independent copies. What is the coefficient at power 2?","2/9","Exactly one copy must contribute 2. Count its possible positions.","Three placements each have probability $2/27$, giving $2/9$."
  ],
  stats_pgf_modelling:[
    "One shared switch","Switch|Off|On;Chance|0.7|0.3;Lamps lit|0|2","Two lamps share this one switch. Can you multiply two single-lamp PGFs?","Check whether exactly one lamp can light.","It cannot. The lamps are dependent. The PGF is $0.7+0.3t^2$.",
    "Device|Off|On;Chance|0.4|0.6;Points|0|2","Two independent devices follow the table. Find the probability that their total is at least 2.","21/25","Which single outcome fails the condition?","Both must be off to score zero. The probability is $1-0.4^2=0.84$."
  ],
  stats_crv_density:[
    "Height and area","Interval|Width|Height;A|2|0.2;B|1|h","A density is constant on each of two disjoint intervals and zero elsewhere. Find h.","The first rectangle uses 0.4 of the unit area.","The second must have area 0.6 and width 1, so its height is 0.6.",
    "Region|Width|Height;Left|1|0.25;Right|3|h","Two rectangles form the entire density. Find h.","1/4","Add areas, not heights.","The right rectangle needs area 0.75 over width 3. Its height is 0.25."
  ],
  stats_crv_piecewise_pdf:[
    "Split at a change of height","Range|0 to 1|1 to 3;Density|0.4|0.3","Find the probability between 0.5 and 2. Heights are constant.","Cut the interval at 1. Its two lengths are 0.5 and 1.","The area is $0.5(0.4)+1(0.3)=0.5$.",
    "Range|0 to 2|2 to 3;Density|0.2|0.6","The density is constant on each range. Given X exceeds 1, find the probability it exceeds 2.","3/4","Restrict the denominator to the area above 1.","The required area is 0.6 out of $0.2+0.6=0.8$, giving $3/4$."
  ],
  stats_crv_cdf:[
    "A rise on the cumulative curve","x|1|3|6;F(x)|0.2|0.7|1","What fraction lies between 1 and 3?","Both readings include the mass below 1.","Subtract the lower reading to get 0.5.",
    "x|2|4|8;F(x)|0.15|?|1","For a continuous variable, the probability between 2 and 4 is 0.45. Find the missing reading.","3/5","The rise is known. Recover the end height.","Add the rise to 0.15, giving 0.60."
  ],
  stats_crv_quantiles:[
    "Reverse a cumulative reading","x|2|6;F(x)|0.2|0.6","The CDF is linear between the readings. Find the median.","The target height 0.5 is three quarters of the way up.","Move three quarters of the distance from 2 to 6. The median is 5.",
    "x|3|9;F(x)|0.5|1","The CDF is a straight line here. Find the upper quartile.","6","Locate height 0.75 between the two readings.","The height is halfway up, so the quartile is halfway from 3 to 9."
  ],
  stats_crv_moments:[
    "Contributions to the mean","Region|A|B;Probability|0.25|0.75;Local mean|2|6","Find the overall mean.","Weight each conditional mean by the region probability.","$0.25(2)+0.75(6)=5$.",
    "Region|Low|High;Probability|0.4|0.6;Local mean|1|m","The overall mean is 4. Find m.","6","Subtract the low region contribution first.","$0.6m=4-0.4=3.6$, so m is 6."
  ],
  stats_crv_infinite:[
    "A tail beyond the window","x|0|1|2;P(X > x)|1|1/2|1/4","For an exponential waiting time, what is the probability of waiting longer than 4?","Each equal time step multiplies survival by the same factor.","Two more halvings give $1/16$.",
    "Time|0|3|6;Survival|1|0.8|0.64","An exponential waiting time has already exceeded 3 minutes. Find the chance it exceeds 9 minutes in total.","16/25","How many more three-minute periods must pass?","Two more periods give $0.8^2=0.64$ by memorylessness."
  ],
  stats_crv_monotone:[
    "An increasing change of scale","x|0|2|4;F(x)|0|0.3|1","For $Y=3X+1$, find $P(Y\\le 7)$.","An increasing map preserves the direction of the inequality.","The boundary is X equal to 2. Read 0.3.",
    "x|0|3|5;F(x)|0|0.7|1","For $Y=X^2$ on this support, find the probability Y exceeds 9.","3/10","Only the nonnegative branch is possible.","The event is X above 3. The upper tail is $1-0.7=0.3$."
  ],
  stats_crv_decreasing:[
    "Reverse the tail","x|0|2|5;F(x)|0|0.4|1","X is continuous. For $Y=5-X$, find the chance Y is below 3.","Small Y requires large X.","Read the probability above 2, which is 0.6.",
    "x|1|3|8;F(x)|0|0.25|1","X is continuous on this positive support. For $Y=12/X$, find the probability Y is at most 4.","3/4","Multiply by positive X, then isolate X.","X must be at least 3, so use $1-0.25=0.75$."
  ],
  stats_crv_piecewise:[
    "Two branches reach one interval","x|−2|0|2;F(x)|0.1|0.4|0.8","For continuous X, how likely is $|X|<2$?","Include both sides of zero.","Subtract the reading at −2 from the reading at 2 to get 0.7.",
    "x|−3|0|3;F(x)|0.2|0.6|0.9","X is continuous. Find the probability that $X^2$ exceeds 9.","3/10","Which two tails survive squaring?","The left tail is 0.2 and the right is 0.1. Their sum is 0.3."
  ],
  stats_crv_mixed:[
    "Condition on the surviving area","x|1|4|8;F(x)|0.2|0.6|1","For continuous X above 1, what fraction exceed 4?","Only 0.8 of the original area remains.","The tail above 4 has area 0.4. The conditional chance is 0.5.",
    "x|2|5|9;F(x)|0.25|0.7|1","X is continuous. Given X exceeds 2, find the probability it is below 5.","3/5","Restrict both areas to X above 2.","Use the ratio $(0.7-0.25)/(1-0.25)=0.6$."
  ],
  stats_inference_sampling:[
    "What changes with sample size?","Sample|n|Population SD;A|16|12;B|64|12","Compare the standard errors of two independent random sample means.","Divide the population SD by the square root of n.","The errors are 3 and 1.5. Four times as many observations halve the standard error.",
    "Sample|n|Population SD;New|?|15","Independent measurements give a mean with standard error 3. Find n.","25","Find the square root of n first.","$15/3=5$ is the square root. Square it to get 25."
  ],
  stats_inference_hypotheses:[
    "Choose the tail before testing","Target|Alternative|Upper area;10|Above 10|0.03","The observed mean exceeds 10. What is the one-sided p-value?","The question asks about an increase only.","Use the upper area directly, giving 0.03.",
    "Target|Alternative|Upper area;8|Different|0.04","The z statistic is positive. Find the two-sided p-value for a difference from 8.","2/25","Count equally extreme values on the other side.","By symmetry double 0.04 to get 0.08."
  ],
  stats_inference_one_sample:[
    "Allow for estimation","n|Mean|Sample SD;9|24|6","An independent normal sample is tested against mean 20 with unknown population SD. Find t.","The estimated standard error is $6/3=2$.","The sample is two standard errors above 20. Use 8 degrees of freedom.",
    "n|Mean|Sample SD;16|37|8","Test mean 40 using this independent normal sample and unknown population SD. Enter the signed t statistic.","-3/2","Use sample minus hypothesised mean.","The estimated standard error is 2. Divide −3 by 2."
  ],
  stats_inference_pooling:[
    "Which weights belong to the variances?","Group|n|Sample variance;A|5|4;B|9|10","Assuming equal population variances, find the pooled estimate.","Weight the unbiased estimates by their degrees of freedom.","$(4(4)+8(10))/12=8$.",
    "Group|n|Sample variance;A|4|3;B|7|9","The groups have a common population variance. Find its pooled unbiased estimate.","7","Subtract one from each sample size.","$(3(3)+6(9))/9=7$."
  ],
  stats_inference_pooled:[
    "The scale of a difference","Group|n|Mean;A|8|18;B|8|15","The independent groups have pooled variance 16. Find the estimated standard error of their mean difference.","Add the two contributions to variance.","$16/8+16/8=4$. Take its square root to get 2.",
    "Group|n|Mean;A|18|23;B|18|26","For independent normal groups with common variance estimated as 9, find the signed pooled t statistic comparing A minus B against zero.","-3","Calculate the standard error before dividing.","The estimated variance of the difference is $9/18+9/18=1$. The signed difference is −3."
  ],
  stats_inference_paired:[
    "Preserve each pair","Person|Before|After;A|8|11;B|14|12;C|9|11","Find the mean change, after minus before.","Calculate one change for each person.","The changes are 3, −2 and 2. Their mean is 1.",
    "Pairs|Mean change|SD of changes;25|1.2|3","For independent normal changes, find the paired t statistic against no mean change.","2","The sample size counts pairs.","The estimated standard error is $3/5=0.6$. Divide 1.2 by 0.6."
  ],
  stats_inference_normal:[
    "Known population spread","n|Mean|Population SD;36|102|6","For an independent normal sample, find z against mean 100.","The standard error is 1.","The sample mean is two standard errors above the target, so z is 2.",
    "n|Mean|Population SD;64|?|16","The z statistic against mean 70 is −1.5. Recover the sample mean.","67","The mean is below 70.","Multiply −1.5 by standard error 2 and add 70."
  ],
  stats_inference_intervals:[
    "Read the margin","Lower|Upper;48|56","A symmetric confidence interval is shown. Find the margin of error.","Measure half the distance between the ends.","The centre is 52 and the margin is 4.",
    "Centre|Standard error|Multiplier;35|2|1.96","Find the lower confidence limit using this multiplier exactly.","31.08","Subtract the margin from the centre.","The margin is 3.92. The lower end is 31.08."
  ],
  stats_inference_differences:[
    "Which way round?","Difference|Lower|Upper;A minus B|2|7","Rewrite this interval for B minus A.","Negating reverses the order of the endpoints.","The new interval runs from −7 to −2.",
    "Difference|Lower|Upper;North minus South|−3|5","Give the lower endpoint for South minus North.","-5","The old upper limit becomes the new lower limit after negation.","Negate 5 to get −5."
  ],
  stats_inference_interval_problems:[
    "Design a sample","Population SD|Multiplier|Max margin;10|2|4","Find the smallest independent sample size meeting this margin.","The square root of n must be at least $20/4$.","Square 5 to get 25.",
    "Population SD|Multiplier|Max margin;9|2|4","Using the stated multiplier, find the smallest sample size that keeps the margin at or below 4.","21","Round the required sample size upwards.","$n$ must be at least $4.5^2=20.25$, so take 21."
  ],
  stats_inference_choose_test:[
    "Same people or different groups?","Visit|People;First|A B C D;Second|A B C D","How many independent changes can four independent patients supply?","Match the letters across visits.","Four pairs supply four changes, despite eight readings.",
    "Visits|Same patients|Missing;2|12|0","Use a paired t test with one difference per patient. How many degrees of freedom are there?","11","Count complete pairs before subtracting one.","Twelve paired differences give 11 degrees of freedom."
  ],
  stats_inference_mixed:[
    "Compare evidence with the level","Test|p-value;A|0.032;B|0.008","Which tests reject at 1%?","Use 0.01 as the threshold for each test.","Only B falls below it.",
    "Test|p-value;X|0.049;Y|0.06;Z|0.012","Each test is considered separately. How many reject at 5% but fail to reject at 1%?","2","Locate values between the two thresholds.","X and Z lie between 0.01 and 0.05. Y exceeds both."
  ],
  stats_chi2_introduction:[
    "Which cell matters more?","Cell|Observed|Expected;A|8|5;B|23|20","Both gaps are 3. Compare their contributions.","Divide each squared gap by its expected count.","A contributes 1.8 and B contributes 0.45. The smaller denominator amplifies A.",
    "Cell|Observed|Expected;R|18|12;S|14|20","Find the contribution from R only.","3","Use the expected count in the denominator.","The gap is 6. Its square divided by 12 is 3."
  ],
  stats_chi2_pooling:[
    "Join neighbouring classes","Count|0|1|2+;Expected|2|6|22;Observed|1|7|22","Combine the first two classes before calculating their contribution.","Add expected counts and observed counts separately.","The merged class has both counts equal to 8. Its contribution is zero.",
    "Count|0|1|2+;Expected|3|5|32;Observed|1|3|36","Merge counts 0 and 1. Find the contribution of the merged class.","2","Recalculate the gap after combining.","The observed total is 4 against 8 expected, giving $16/8=2$."
  ],
  stats_chi2_specified:[
    "A fixed model","Colour|Red|Blue|Gold;Probability|0.5|0.3|0.2","In 80 draws, how many blue results are expected?","Multiply the sample size by the specified probability.","$80(0.3)=24$.",
    "Colour|Red|Blue|Gold;Expected|42|30|12","The model probabilities were fixed before sampling. How many degrees of freedom does the goodness-of-fit test have?","2","Only the total count is fixed.","Three classes minus one total give 2."
  ],
  stats_chi2_estimated:[
    "Pay for a fitted parameter","Classes after pooling|Parameters fitted;6|1","Find the goodness-of-fit degrees of freedom.","Start with one fewer than the number of retained classes.","Estimating one parameter leaves $6-1-1=4$.",
    "Original classes|Pairs merged|Parameters fitted;10|2|2","Two disjoint pairs of classes were merged. Find the degrees of freedom.","5","Each pair becomes one class.","Eight classes remain. Subtract one total and two fitted parameters."
  ],
  stats_chi2_continuous:[
    "Convert boundaries to expected counts","x|2|5;CDF|0.1|0.65","In 100 observations, find the expected count between 2 and 5.","Use a difference of cumulative probabilities.","$100(0.65-0.1)=55$.",
    "x|4|10;CDF|0.35|0.8","A continuous model is used for 60 observations. Find the expected count outside the interval from 4 to 10.","33","Both tails are outside.","The two tail areas are 0.35 and 0.2. Multiply 0.55 by 60."
  ],
  stats_chi2_normal:[
    "Account for two estimated values","Quantity|Mean|SD;Source|Sample|Sample","A normal model uses seven retained classes. Find the degrees of freedom.","Both parameters were fitted to these data.","$7-1-2=4$.",
    "Quantity|Mean|SD;Source|Specified|Sample","A normal model uses seven retained classes. Its mean was fixed in advance. Find the degrees of freedom.","5","Only the fitted SD costs an extra degree of freedom.","$7-1-1=5$."
  ],
  stats_chi2_contingency:[
    "Use both margins","Team|Bus|Walk;A|8|12;B|7|3","Under independence find the expected number of walkers in A.","Half of all 30 pupils walk.","Apply this fraction to the 20 pupils in A to get 10.",
    "Group|Yes|No;X|11|9;Y|4|16","Under independence find the expected yes count in Y.","15/2","Use the overall proportion answering yes.","The column has 15 out of 40. Multiply by the row total 20 to get 7.5."
  ],
  stats_chi2_merging:[
    "Combine whole rows","Area|Yes|No;East|2|3;West|9|6;South|16|4","East and West form one district. How many no responses does it contain?","Keep the columns aligned.","Add 3 and 6 to get 9.",
    "Rows|Columns;5|4","Two entire rows are merged into one before testing independence. Find the new degrees of freedom.","9","Recount the rows after merging.","Four rows and four columns give $3(3)=9$ degrees of freedom."
  ],
  stats_chi2_interpretation:[
    "Evidence against independence","Statistic|5% cutoff;4.8|5.99","Does this result establish independence?","First decide whether the statistic reaches the right tail.","It does not. There is insufficient evidence of association. Independence has not been proved.",
    "Study|Statistic|Cutoff;A|6.2|5.99;B|8.3|9.49;C|11|7.81","How many studies reject independence at their stated levels?","2","Compare each row with its own cutoff.","A and C exceed their cutoffs. B does not."
  ],
  stats_chi2_mixed:[
    "Rebuild a missing count","Class|A|B|C;Observed|18|25|17;Expected|20|?|15","Find the missing expected frequency.","Expected and observed totals must agree.","The total is 60. Subtract 35 to get 25.",
    "Class|A|B|C;Observed|16|23|21;Expected|20|20|20","Compute the full chi-squared statistic.","13/10","Add the three contributions, including the smallest one.","The squared gaps are 16, 9 and 1. Divide their total by 20."
  ],
  stats_nonparam_introduction:[
    "Does size affect the sign?","Change|A|B|C;Value|−8|1|2","How many changes are positive?","The sign test ignores magnitudes.","B and C count once each. The result is 2.",
    "Change|A|B|C|D;Value|−2|0|5|−1","After omitting zero differences, how many observations enter a sign test?","3","Omit ties at zero only.","Three nonzero changes remain."
  ],
  stats_nonparam_sign:[
    "An exact upper tail","Signs|Positive|Negative;Count|4|0","Under independent equally likely signs, find the chance of four positives.","All four signs must agree with the specified direction.","The probability is $1/16$.",
    "Signs|Positive|Negative;Count|4|1","For five independent fair signs, find the probability of at least four positives.","3/16","Include five positives as well.","There are five ways to place one negative and one all-positive outcome out of 32."
  ],
  stats_nonparam_paired_sign:[
    "Subtract in one direction","Player|Before|After;A|7|9;B|5|5;C|6|3","How many positive after-minus-before differences remain?","Pair each player with the same player. Ignore a zero difference.","Only A increased. B is omitted and C decreased.",
    "Player|Before|After;A|3|4;B|8|6;C|2|7","For a test of decreasing scores, how many signs support the alternative?","1","Identify rows in which the second score is lower.","Only B decreased."
  ],
  stats_nonparam_signed:[
    "Restore signs after ranking","Change|A|B|C;Value|−7|2|4","Find the sum of positive ranks.","Rank absolute values 2, 4 and 7 from smallest to largest.","The positive changes have ranks 1 and 2. Their sum is 3.",
    "Change|A|B|C|D;Value|−1|6|−4|3","Find the sum of the ranks attached to negative changes. Enter a positive total.","4","Rank magnitudes, then find the two negative entries.","Magnitudes 1 and 4 have ranks 1 and 3. Their sum is 4."
  ],
  stats_nonparam_paired:[
    "Tied magnitudes","Change|A|B|C;Value|2|−2|7","Using average ranks, find the rank attached to −2.","The two equal magnitudes occupy positions 1 and 2.","Each receives rank 1.5.",
    "Change|A|B|C|D;Value|−3|1|3|0","Drop zero differences and use average ranks for ties. Find the positive rank sum.","7/2","The two absolute threes share positions 2 and 3.","The positive entries receive ranks 1 and 2.5. Their total is 3.5."
  ],
  stats_nonparam_signed_normal:[
    "Centre of the positive rank sum","Pairs|Zero differences|Ties;20|0|0","Under random independent signs, find the expected sum of positive ranks.","Each rank has a half chance of entering the sum.","Half of 210 is 105.",
    "Pairs|Zero differences|Ties;24|0|0","For a normal approximation to the positive rank sum under fair independent signs, find its mean.","150","Add all ranks before halving.","The ranks total 300. The mean is 150."
  ],
  stats_nonparam_rank_sum:[
    "Pool before assigning ranks","Group|Scores;A|3, 8;B|1, 5, 9","Find the rank sum for A, with rank 1 for the smallest score.","Sort all five scores together.","Scores 3 and 8 occupy ranks 2 and 4. Their sum is 6.",
    "Group|Scores;A|2, 6, 7;B|1, 4, 9","Find the rank sum for B in the combined sample, smallest first.","10","Mark B as you sort the six scores.","The B ranks are 1, 3 and 6. Add them to get 10."
  ],
  stats_nonparam_rank_normal:[
    "Expected rank in a pooled list","Group|A|B;Size|12|17","Under exchangeability find the expected rank sum of A.","There are 29 ranks. Their average is 15.","Twelve times 15 gives 180.",
    "Group|A|B;Size|15|24","For a normal approximation under exchangeability find the expected rank sum for B.","480","The pooled ranks run from 1 to 39.","Each observation has expected rank 20. B has 24 observations."
  ],
  stats_nonparam_comparison:[
    "What can be paired?","Study|Before|After;Same pupils|8|8","How many independent differences are available if pupils are independent?","Each pupil supplies one change.","There are eight differences, not sixteen.",
    "Study|Class A|Class B;Distinct pupils|7|9","The two classes are independent. How many scores enter the pooled ranking for a rank-sum test?","16","Use all pupils once.","Combine the two groups to rank 16 observations."
  ],
  stats_nonparam_mixed:[
    "Recover the other sum","Nonzero pairs|Positive rank sum;8|23","With no ties, find the negative rank sum as a positive number.","All ranks total 36.","The remaining sum is $36-23=13$.",
    "Group|Size|Rank sum;A|4|15;B|6|?","Two independent samples are ranked together. Find the missing rank sum.","40","Count the pooled ranks first.","Ranks 1 to 10 total 55. Subtract 15 to obtain 40."
  ],
};

const artwork:Record<string,[string,string]>={
  "stats_pgf_construct": [
    "pgf-points",
    "pgf-tokens"
  ],
  "stats_pgf_transform": [
    "pgf-shift",
    "pgf-reverse"
  ],
  "stats_pgf_modelling": [
    "pgf-shared",
    "pgf-device"
  ],
  "stats_crv_cdf": [
    "crv-rise",
    "crv-gap"
  ],
  "stats_crv_quantiles": [
    "crv-linear",
    "crv-upper"
  ],
  "stats_crv_piecewise_pdf": [
    "crv-split",
    "crv-conditional"
  ]
};

function visual(data:string,image?:string) {
  const [head,...body]=data.split(";").map(row=>row.split("|"));
  if(!body.length||body.some(row=>row.length!==head.length)) throw Error("Invalid statistics table");
  const columns=head.map(cell=>'<th scope="col">'+cell+'</th>').join("");
  const rows=body.map(([name,...cells])=>'<tr><th scope="row">'+name+'</th>'+cells.map(cell=>'<td>'+cell+'</td>').join("")+'</tr>').join("");
  const figure=image ? '<p><img src="/assets/study/statistics/'+image+'.svg" width="360" height="190" alt="Diagram of the values in the data table" /></p>' : "";
  return figure+'<div class="table-scroll"><table><thead><tr>'+columns+'</tr></thead><tbody>'+rows+'</tbody></table></div>';
}
const paragraph=(s:string)=>"<p>"+s.replace(/\$([^$]+)\$/g,"\\($1\\)")+"</p>";

export function statisticsCard(id:string,version?:string) {
  const card=cards[id];
  if(!card || version && version!==(id.startsWith("stats_")?"1.2.0":"1.1.0")) return;
  const [title,given,ask,step,answer,data,task,key,hint,reason]=card;
  const check:AuthoredCheck={
    kind:"check",id:"stats-transfer-"+id,title:"Try a different case",
    prompt:visual(data,artwork[id]?.[1])+paragraph(task),hint:paragraph(hint),
    field:{key:"value",label:"Exact answer",type:"number",expected:key},solution:paragraph(reason),
  };
  return {check,example:{title,question:visual(given,artwork[id]?.[0])+paragraph(ask),solution:[paragraph(step),paragraph(answer)]}};
}

export function withStatisticsCard(lesson:AuthoredLesson,card:NonNullable<ReturnType<typeof statisticsCard>>):AuthoredLesson {
  return {...lesson, examples:[...lesson.examples,card.example],
    sections:[...lesson.sections,{
      id:"statistics-transfer",label:"Read the data",title:card.example.title,level:"core",minutes:4,
      intro:"Read the headings first. Make a prediction before you reveal the steps.",
      blocks:[{kind:"example",index:lesson.examples.length,tryFirst:true},card.check],
    }]};
}
