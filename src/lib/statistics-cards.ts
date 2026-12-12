import type { AuthoredLesson, AuthoredCheck } from "./authored-study";

// Independent examples and transfer checks. Only reviewed, static cells enter this renderer.
type Card = [title:string, exampleTable:string, question:string, firstStep:string, conclusion:string,
  practiceTable:string, task:string, key:string, hint:string, explanation:string];
const cards:Record<string,Card>={
  stats_pgf_construct:[
    "Which outcome is missing?","Points|0|1|3;Chance|0.4|0.1|0.5","Which power between 0 and 3 is absent from the PGF?","A power records an outcome, even when the outcomes have gaps.","No score of 2 occurs. The coefficient of $t^2$ is zero.",
    "Tokens|0|2|5;Weight|2|3|5","Draw one ticket at random. Each ticket shows how many tokens you win, $X$. The weight is the number of tickets for each prize. Find the coefficient of $t^2$ in the PGF of $X$.","3/10","Which outcome is represented by the power 2? Count the tickets for that prize.","The coefficient is $P(X=2)$. Exactly 3 of the 10 tickets award 2 tokens, so it is $3/10$."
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
    "x|3|9;F(x)|0.5|1","Between $x=3$ and $x=9$, the cumulative distribution function is linear. Find the upper quartile.","6","Locate height 0.75 between the two readings.","The height is halfway up, so the quartile is halfway from 3 to 9."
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
    "n|Mean|Population SD;64|?|16","Testing a population mean of 70 gives $z=-1.5$. Find the sample mean.","67","The mean is below 70.","Multiply −1.5 by standard error 2 and add 70."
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
    "Quantity|Mean|SD;Source|Specified|Sample","A chi-squared goodness-of-fit test uses seven classes after pooling. The normal mean is given and the standard deviation is estimated from the sample. Find the degrees of freedom.","5","Only the fitted SD costs an extra degree of freedom.","$7-1-1=5$."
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
    "Change|A|B|C|D;Value|−1|6|−4|3","Rank the absolute changes from smallest to largest. Add the ranks of the negative changes. Enter a positive total.","4","Rank magnitudes, then find the two negative entries.","Magnitudes 1 and 4 have ranks 1 and 3. Their sum is 4."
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
  orig_9709_s1_norm_normal_areas:[
    "Two scales on one curve","Mean|Variance|Reading;50|16|54","A normal measurement has the given mean and variance. Find the standardised reading.","Take the square root of the variance. One standard deviation is 4 units.","The reading is 4 above the mean, so $z=1$.",
    "Mean|Variance|Reading;70|25|60","A normally distributed reading is below the mean. What is its signed z score?","-2","Measure the distance in standard deviations.","The signed distance is −10. The standard deviation is 5. Their ratio is −2."
  ],
  orig_9709_s1_norm_inverse_normal:[
    "Read a percentile backwards","Mean|SD|z;80|5|1.2","Which measurement marks this percentile?","Each unit of z spans 5 measurement units.","Add $1.2(5)$ to 80 to get 86.",
    "Mean|SD|z;40|8|−0.75","Find the measurement on the lower side of the mean.","34","A negative z moves left.","Move 6 below 40 to get 34."
  ],
  orig_9709_s1_norm_normal_models:[
    "From area to count","Readings|Probability below the cut-off;500|0.12","In this normal model, how many of the 500 readings do you expect above the cut-off?","The upper area is the complement.","Multiply 500 by 0.88 to get 440.",
    "Readings|Chance below a|Chance below b;300|0.2|0.75","The table gives probabilities for a normally distributed reading X. How many of the 300 readings do you expect between a and b?","165","Subtract the cumulative areas.","The strip has area 0.55. Its expected count is 165."
  ],
  orig_9709_s1_norm_binomial_approximation:[
    "Place the boundary between counts","Last excluded|First included;19|20","A normal curve approximates a count. Where does the region for at least 20 begin?","Split the distance between the last excluded and first included integers.","The region begins at 19.5.",
    "Model|Trials|Success chance;Binomial|100|0.4","Use a continuity correction for more than 42 successes. Give the lower boundary of the normal region.","42.5","Does the event include exactly 42?","The first included count is 43. The boundary is 42.5."
  ],
  orig_9709_s1_norm_mixed_inverse:[
    "Two percentiles fix the scale","z|−1|1;Reading|14|22","Find the standard deviation.","The two readings are two standard deviations apart.","Split the gap of 8 into two parts. The standard deviation is 4.",
    "z|−2|1;Reading|31|46","Find the mean of the normal distribution.","41","Find the unit step in z and move back from the upper reading.","The gap 15 spans three steps. One step below 46 is 41."
  ],
  orig_9709_s1_count_distinct_arrangements:[
    "What changes if the names swap?","People|A, B, C, D, E;Roles|Lead, deputy","Explain why swapping two people changes the result. Then count the appointments.","A leads and B assists is different from B leads and A assists.","There are five choices for lead and four for deputy. This gives 20 assignments.",
    "People|A, B, C, D, E;Team size|2","Choose two people for a team with no captain. How many different teams can you form?","10","Compare AB with BA when there are no roles.","Each pair is counted twice in the 20 ordered choices. Divide by 2."
  ],
  orig_9709_s1_count_repeated_objects:[
    "Remove duplicate arrangements","Tile|A|B;Copies|2|1","How many different rows use all tiles?","Place the single B. The two A tiles cannot be distinguished.","B has three positions, giving three rows.",
    "Tile|R|G|B;Copies|2|2|1","How many distinct rows use all five tiles?","30","Account separately for the identical reds and greens.","Divide 120 by 2 for each repeated pair to get 30."
  ],
  orig_9709_s1_count_selections:[
    "Count by the person left out","Group|Pupils;Team|A, B, C, D","How many committees of three are possible?","Each committee leaves out exactly one pupil.","Four choices to leave out give four committees.",
    "Pool|Available;Singers|5;Drummers|3","Choose two singers and one drummer from separate pools, with no roles among the singers. Count the groups.","30","Combine the two selections by multiplication.","Ten singer pairs can each join one of three drummers."
  ],
  orig_9709_s1_count_allocations:[
    "Keep the boxes labelled","Item|Possible boxes;A|Red, blue;B|Red, blue","How many ways can you place the two distinct items? A box may stay empty.","Each item can go to either box independently.","There are four allocations, including both in red and both in blue.",
    "Items|Boxes;A, B, C|Red, blue","Put each item in exactly one box. Both boxes must be used. How many allocations are allowed?","6","Remove the two cases that leave a box empty.","There are eight unrestricted allocations. Remove two to get six."
  ],
  orig_9709_s1_count_mixed_counting:[
    "Keep two friends together","Row|A, B, C, D;Together|A and B","How many rows put A next to B?","Treat the pair as a block, then count both internal orders.","Three units give six orders. The pair doubles this to 12.",
    "Row|A, B, C, D, E;Apart|A and B","How many rows keep A and B from standing next to each other?","72","Subtract adjacent arrangements from all arrangements.","There are 120 rows. The pair forms a block in 48, leaving 72."
  ],
  orig_9709_s1_bg_binomial_models:[
    "Locate the first included bar","X|0|1|2|3;Mass|1/8|3/8|3/8|1/8","For three independent fair tosses X counts heads. Find the probability of at least two heads.","Include the bar at 2 and everything to its right.","Add $3/8$ and $1/8$ to get $1/2$.",
    "X|0|1|2|3;Mass|1/8|3/8|3/8|1/8","For this distribution find the probability of more than one but fewer than three successes.","3/8","Do either of the endpoints count?","Only the bar at 2 is included. Its mass is $3/8$."
  ],
  orig_9709_s1_bg_inverse_binomial:[
    "Recover the success chance","Trials|Mean successes;20|7","An experiment follows a binomial model. Find the success probability.","The mean is the number of trials times the success chance.","Divide 7 by 20 to get 0.35.",
    "Mean|Variance;6|4.5","A binomial variable has these moments. Find the number of trials.","24","The variance divided by the mean gives the failure probability.","The failure chance is 0.75, so divide 6 by 0.25 to obtain 24."
  ],
  orig_9709_s1_bg_mixed_binomial:[
    "Count failures instead","Trials|Success chance;4|0.5","Find the probability of at least one success in independent trials.","The opposite is four failures.","Subtract $1/16$ from 1 to get $15/16$.",
    "Trials|Success chance;3|0.8","Independent trials are repeated three times. What is the probability of exactly one failure?","48/125","Count the positions of the failure.","Three positions each have probability $0.2(0.8)^2$. The total is 0.384."
  ],
  orig_9709_s1_bg_geometric:[
    "Stop at the first success","Trial|1|2|3;Result|Fail|Fail|Pass","Independent trials have pass probability 0.4. Find the probability of this exact stopping time.","The two failures must precede the pass.","Multiply $0.6^2$ by 0.4 to get 0.144.",
    "Trial|1|2|3;Target outcome|Fail|Fail|Fail","Each independent trial has a success probability of 0.25. Before you start, what is the probability that you will need more than three trials to get the first success?","27/64","No restriction is placed on trial four.","Three failures give $(3/4)^3=27/64$."
  ],
  orig_9709_s1_bg_success_sequences:[
    "Restart after a failure","Trial|1|2|3;Result|Fail|?|?","Independent trials have success probability 0.5. Given the first failed, what is the chance the next two both succeed?","Conditioning fixes the first outcome. Only the next two trials remain random.","The chance is $1/4$.",
    "Trial|1|2|3|4;Result|Fail|Fail|?|?","Independent trials have success probability 0.4. Given the two failures, find the chance of a first success by trial four.","16/25","Exclude two more failures.","Use $1-0.6^2=0.64$."
  ],
  orig_9709_s1_rep_stem_reading:[
    "Keep the key in view","Stem|Leaves;2|1 4 8;3|0 2","The key is 2 followed by 1 means 21. Find the median.","Read the five observations in order.","The third value is 28.",
    "Stem|Leaves;4|0 2 8;5|1 5 7","The key is 4 followed by 2 means 42. Find the range.","17","Locate both extremes before subtracting.","The largest observation is 57 and the smallest is 40. Their difference is 17."
  ],
  orig_9709_s1_rep_stem_comparison:[
    "Compare two groups","West|Stem|East;6 2|1|3 4;1|2|7","Use stems as tens. Which group has the larger maximum?","Read outwards from the stem.","The maxima are 21 and 27. East has the larger maximum.",
    "West|Stem|East;9 4 1|1|2 6;3|2|0 2","Stems are tens. Find the median for West only.","33/2","Read the left-hand leaves from the stem outwards.","West has 11, 14, 19 and 23. Average 14 and 19 to get 16.5."
  ],
  orig_9709_s1_rep_histograms:[
    "Width changes the count","Interval|0 to 2|2 to 6;Density|4|3","Which class has more observations?","Use areas. The first width is 2 and the second is 4.","The areas are $2(4)=8$ and $4(3)=12$. The second class has more observations even though its bar is shorter.",
    "Interval|0 to 3|3 to 7;Density|2|5","The vertical scale is frequency density. Find the total frequency.","26","Multiply each height by its own width.","The areas are 6 and 20. Together they represent 26 observations."
  ],
  orig_9709_s1_rep_cumulative:[
    "Recover an interval count","Below|10|20|30;Count|4|13|18","How many observations are at least 10 but below 20?","The second total includes the first.","Subtract 4 from 13 to get 9.",
    "Below|5|15|25;Count|6|?|40","Exactly 14 values are at least 15 but below 25. How many are below 15?","26","Work backwards from the last total.","Remove the last class from 40 to leave 26."
  ],
  orig_9709_s1_rep_boxplots:[
    "Use the box edges","Quartile|Lower|Median|Upper;Time|12|17|21","Find the interquartile range.","The box edges mark the first and third quartiles.","The box spans 9 time units.",
    "Quartile|Lower|Median|Upper;Score|8|13|18","Use the upper outlier fence of 1.5 interquartile ranges above the upper quartile. Find this fence.","33","Measure the width of the box first.","Add 15 to 18 to obtain 33."
  ],
  orig_9709_s1_ct_centre_raw:[
    "Locate both middle values","Position|1|2|3|4;Sorted values|3|5|9|15","Find the median.","With four values, average positions 2 and 3.","The middle pair gives 7.",
    "Position|1|2|3|4;Scores|4|6|7|23","Move the highest score from 23 to 43. By how much does the mean increase?","5","Only the sum changes by 20. The count stays fixed.","Divide the increase by four to get 5. The median stays 6.5."
  ],
  orig_9709_s1_ct_coding:[
    "Undo a code","Code|Mean code;Y = X − 20|3","Find the mean of X.","Undo the shift on the mean.","Add 20 to 3 to get 23.",
    "Code|Mean code;Y = 2X − 5|13","Recover the original mean.","9","Undo the subtraction before the multiplication.","Add 5 and then divide by 2."
  ],
  orig_9709_s1_ct_frequency:[
    "Count every observation","Value|2|5;Frequency|3|1","Find the mean.","The first value occurs three times.","The sum is 11 and the count is 4. The mean is 2.75.",
    "Value|1|4|7;Frequency|2|3|1","Find the mean.","7/2","Sum the products of the two rows.","The sum is 21. Divide by 6 to get 3.5."
  ],
  orig_9709_s1_ct_combining:[
    "Avoid averaging two averages","Class|Size|Mean;A|10|6;B|20|9","Find the combined mean.","Recover totals 60 and 180.","Divide 240 by 30 to get 8.",
    "Class|Size|Mean;A|12|5;B|8|?","The overall mean is 7. Find the mean for B.","10","Subtract A’s total from the combined total.","B contributes $140-60=80$ over eight pupils."
  ],
  orig_9709_s1_ct_changes:[
    "Replace a faulty reading","Count|Mean|Error;5|8|12 for 7","A reading of 7 was recorded as 12. Find the corrected mean.","The recorded total is 40. Remove 12 and insert 7.","The new total is 35. The mean is 7.",
    "Original count|Mean|New mean;4|9|11","One observation is added. Find its value.","19","The new mean covers five observations.","The total rises from 36 to 55. The added observation is 19."
  ],
  orig_9709_s1_var_raw_moments:[
    "Same centre, different spread","A|4|5|6;B|2|5|8","Which list has the larger variance?","Both means are 5. Compare the outer distances from 5.","B has distances 3 instead of 1, so its variance is larger.",
    "Position|1|2|3;Data|2|5|8","Treat the three numbers as the population. Find the variance.","6","Square deviations from 5 and divide their sum by 3.","The squared deviations total 18. The population variance is 6."
  ],
  orig_9709_s1_var_coded_totals:[
    "Shifts and scales","Code|SD of X;Y = 3X + 4|2","Find the standard deviation of Y.","Shifting moves every observation equally.","Only the multiplier matters. The SD becomes 6.",
    "Code|Variance of Y;Y = 5 − 2X|36","Find the variance of X.","9","Use the square of the multiplier.","Divide 36 by 4. The negative sign has no effect on variance."
  ],
  orig_9709_s1_var_reconstruction:[
    "Rebuild a sum of squares","Count|Mean|Population variance;4|3|2","Find the sum of squares.","The mean square is variance plus squared mean.","Multiply 11 by 4 to get 44.",
    "Count|Sum|Sum of squares;5|20|100","Find the population standard deviation.","2","Find the variance before taking a square root.","The variance is $100/5-4^2=4$. Its square root is 2."
  ],
  orig_9709_s1_var_changes_combining:[
    "Two groups with zero spread","Group|Values;A|2, 2;B|6, 6","Why is the combined variance positive?","The group centres differ even though each group is constant.","Every observation is 2 from the combined mean. The population variance is 4.",
    "Group|Values;A|1, 1;B|7, 7","Find the population variance after combining the groups.","9","Measure each distance from the overall mean.","Each distance from 4 is 3. All squared deviations are 9."
  ],
  orig_9709_s1_var_frequency_synthesis:[
    "Weight each squared distance","Value|2|4|6;Frequency|1|2|1","Find the population variance.","The mean is 4. Two observations lie at the mean.","The sum of squared deviations is 8 over four observations. The variance is 2.",
    "Value|1|3|5;Frequency|2|4|2","Add 10 to every observation. Find the new population variance.","2","Shifting changes the centre by the same amount as each value.","Four outer observations contribute 16 in total. Divide by 8."
  ],
  orig_9709_s1_prob_sample_spaces:[
    "Keep outcomes equally likely","Spinner|1|2|3;Red|R1|R2|R3;Blue|B1|B2|B3","Choose red or blue at random, then spin a fair spinner numbered 1, 2 and 3. How many outcomes in the table show a 2?","Scan one column, across both colours.","R2 and B2 give two outcomes.",
    "Spinner|1|2|3;Head|H1|H2|H3;Tail|T1|T2|T3","Toss a fair coin and independently spin a fair spinner numbered 1, 2 and 3. What is the probability of a head or a 3 or both?","2/3","Count H3 once only.","Use the head row and T3, giving four cells out of six."
  ],
  orig_9709_s1_prob_finite_sequences:[
    "Exactly one win","Game|1|2;Win chance|0.4|0.5","Find the chance of one win in two independent games.","Use win then loss or loss then win.","The two chances are 0.2 and 0.3. Add them to get 0.5.",
    "Game|1|2;Win chance|0.3|0.6","Find the chance of at least one win if the results are independent.","18/25","Exclude two losses.","The chance is $1-0.7(0.4)=0.72$."
  ],
  orig_9709_s1_prob_tables_conditioning:[
    "Choose the denominator","Team|Walk|Ride;A|4|6;B|8|2","A randomly chosen pupil walks. What is the chance they are in A?","Restrict the sample to the walk column.","Four of twelve walkers are in A, giving $1/3$.",
    "Team|Walk|Ride;A|4|6;B|8|2","A pupil is picked at random from team A. What is the chance they walk?","2/5","Now restrict attention to the first row.","Four of ten members of A walk."
  ],
  orig_9709_s1_prob_tree_mixtures:[
    "Trace both routes","Box|Chosen|Red given box;A|0.4|0.5;B|0.6|0.2","Select a box and draw a ball. Find the probability of red.","Multiply along each branch before adding.","The red paths give $0.2+0.12=0.32$.",
    "Box|Chosen|Red given box;A|0.6|0.5;B|0.4|0.25","A red ball was drawn. Find the probability that it came from A.","3/4","Use only the two paths ending in red.","Divide the A-red chance 0.3 by the total red chance 0.4."
  ],
  orig_9709_s1_prob_changing_samples:[
    "Remove the first ball","Colour|Red|Blue;Start|3|2","After one red is removed, what is the probability of red on the next random draw?","Remove one red from both the red count and total.","Two reds remain among four balls. The chance is 0.5.",
    "Colour|Red|Blue;Start|4|3","Draw two balls at random without replacement. Find the probability of two blues.","1/7","Both the blue count and total decrease after a blue.","Multiply $3/7$ by $2/6$ to get $1/7$."
  ],
  orig_9709_s1_dist_tables_parameters:[
    "Fill a probability gap","Value|0|2|5;Mass|0.2|?|0.3","Find the missing probability.","All three masses must total 1.","Subtract 0.5 from 1 to get 0.5.",
    "Value|0|2|5;Mass|0.2|0.5|0.3","Find the expected value.","5/2","Multiply each outcome by its mass.","The contributions are 0, 1 and 1.5. Add to get 2.5."
  ],
  orig_9709_s1_dist_finite_experiments:[
    "Group equal totals","Tosses|HH|HT|TH|TT;Heads|2|1|1|0","Two fair independent coins are tossed. Find the probability of one head.","Collect both cells with a total of 1.","Two of four equally likely cells give one head.",
    "Roll|1|2|3|4;Score|0|1|1|3","A fair four-sided die gives the indicated scores. Find the expected squared score.","11/4","Square each score before averaging.","The four squares sum to 11. Divide by 4."
  ],
  orig_9709_s1_dist_without_replacement:[
    "Count pairs in a sample","Colour|Gold|Grey;Number|2|3","Choose two counters uniformly without replacement. How likely are two gold counters?","Only one of the ten possible pairs contains both golds.","The probability is $1/10$.",
    "Colour|Gold|Grey;Number|2|3","Draw two without replacement. Find the probability of exactly one gold.","3/5","Pair each gold with each grey.","There are six mixed pairs among ten."
  ],
  orig_9709_s1_dist_conditional_processes:[
    "A second draw depends on the first","First|Chance|Extra points;Win|0.4|3;Loss|0.6|0","Find the expected extra points.","Weight the extra points by the branch probabilities.","Only a win contributes, giving 1.2.",
    "First|Chance|Chance of bonus;Win|0.4|0.5;Loss|0.6|0.25","A bonus is worth two points. Find the expected number of bonus points.","7/10","First find the overall chance of a bonus.","The bonus has probability $0.2+0.15=0.35$. Its expected value is 0.7."
  ],
  orig_9709_s1_dist_inverse_applications:[
    "Design a fair reward","Prize|0|6;Chance|0.75|0.25","Find the entry fee that gives zero expected net gain.","Set the fee equal to the expected prize.","One quarter of 6 is 1.5.",
    "Prize|0|a;Chance|0.8|0.2","A fee of 3 gives zero expected net gain. Find the prize a.","15","Use the fee as the expected prize.","Solve $0.2a=3$ to obtain 15."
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
  ],
  "orig_9709_s1_norm_normal_areas": [
    "s1-above",
    "s1-below"
  ],
  "orig_9709_s1_count_distinct_arrangements": [
    "s1-roles",
    "s1-pair"
  ],
  "orig_9709_s1_bg_binomial_models": [
    "s1-toss",
    "s1-toss"
  ],
  "orig_9709_s1_rep_histograms": [
    "s1-width",
    "s1-total"
  ],
  "orig_9709_s1_dist_finite_experiments": [
    "s1-coins",
    "s1-die"
  ],
  "orig_9709_s1_var_raw_moments": [
    "s1-spread",
    "s1-deviations"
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
