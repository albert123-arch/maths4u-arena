"""Complete owner 9231 Inferential Statistics teaching edition, without changing exam tasks."""
from fs_owner_learning import *
import fs_owner_learning as F
import mpmath as mp
from functools import lru_cache
mp.mp.dps=35
SOURCE,raw,text,PARSED=source('inference',2)
text=text.replace('M=1.48037','M=1.4804').replace(r's^2=10\mathrm{SE}^2\approx6.4',r's^2=10\mathrm{SE}^2\approx6.40').replace(r'$s^2\approx9$',r'$s^2\approx9.00$').replace(r's^2=12\mathrm{SE}^2\approx4$',r's^2=12\mathrm{SE}^2\approx4.00$').replace(r'$s_y=4$ (3 s.f.)',r'$s_y=4.00$ (3 s.f.)')
PARSED=parse_review_source(text,2)
PARSED[4]['stopSolution']+='\n\nEach independent sample uses one degree of freedom to estimate its own mean.'
BASE=json.loads((OUT/'inference-v1.json').read_text(encoding='utf8'))
MANIFEST,IMAGES=images('inference',raw)
CELLS={};HINTS={};STOPS={};CHECKS=[];FRESH_LEDGER=[];VARIANTS={};SOURCE_LEDGER=[];ERRATA=[dict(source='2.10.1',reason='The exact half-width of the printed rounded interval is 1.4804; displayed equality 1.48037 was inconsistent with those endpoints.'),dict(source='2.10.2, 2.10-Y2, 2.12-P6, 2.12-P9',reason='Retain terminal zeroes for explicitly stated three-significant-figure recovered summaries: 6.40, 9.00 and 4.00.') ]
Q=S.Rational
def q(v):return S.Rational(str(v))
def V(tag,actual,expected,tol=None):
 if tol is None:assert S.simplify(S.sympify(actual)-S.sympify(expected))==0,(tag,actual,expected)
 else:assert abs(float(actual)-float(expected))<=tol,(tag,actual,expected,tol)
 CHECKS.append(tag)
def phi(z):return (1+mp.erf(mp.mpf(str(z))/mp.sqrt(2)))/2
def zcrit(p):return mp.sqrt(2)*mp.erfinv(2*mp.mpf(str(p))-1)
def tcdf(t,df):
 t=mp.mpf(str(t));df=mp.mpf(str(df));half=mp.betainc(df/2,mp.mpf('0.5'),0,df/(df+t*t),regularized=True)/2
 return 1-half if t>=0 else half
@lru_cache(None)
def tcrit(p,df):
 p=mp.mpf(str(p));assert mp.mpf('.5')<p<1 and 1<=df<=1000
 lo=mp.mpf(0);hi=mp.mpf(2)
 while tcdf(hi,df)<p:hi*=2
 for _ in range(105):
  mid=(lo+hi)/2
  if tcdf(mid,df)<p:lo=mid
  else:hi=mid
 return (lo+hi)/2
def sf(v):return S.Float(str(v),30)
N=Approx;E=Exact;Pr=Probability
def stat(n,mean,variance):return dict(n=n,mean=q(mean),variance=q(variance),ss=(n-1)*q(variance))
def sums(n,total,squares):
 total=q(total);squares=q(squares);return stat(n,total/n,(squares-total*total/n)/(n-1))
def data(values):
 values=[q(a)for a in values];return sums(len(values),sum(values),sum(a*a for a in values))
def pool(A,B):
 df=A['n']+B['n']-2;variance=(A['ss']+B['ss'])/df
 return dict(groups=(A,B),estimate=A['mean']-B['mean'],variance=variance,se=S.sqrt(variance*(Q(1,A['n'])+Q(1,B['n']))),df=df,method='Pooled two-sample t-test',parameter=r'\mu_A-\mu_B')
def one(A,paired=False):
 return dict(sample=A,estimate=A['mean'],variance=A['variance'],se=S.sqrt(A['variance']/A['n']),df=A['n']-1,method='Paired t-test'if paired else'One-sample t-test',parameter=r'\mu_d'if paired else r'\mu')
def normal(A,B=None,known=False):
 estimate=A['mean']-(B['mean']if B else 0);se=S.sqrt(A['variance']/A['n']+(B['variance']/B['n']if B else 0))
 return dict(groups=(A,B)if B else(A,),estimate=estimate,se=se,df=None,method='Normal test (known variances)'if known else'Normal approximation (large samples)',parameter=r'\mu_A-\mu_B'if B else r'\mu')
def critical(model,alpha,tail):
 p=1-mp.mpf(str(alpha))/(2 if tail=='two'else 1);return tcrit(p,model['df'])if model['df']else zcrit(p)
def result(model,null=0,tail='two',alpha=.05):
 null=q(null);z=(model['estimate']-null)/model['se'];c=critical(model,alpha,tail);num=float(z)
 reject=abs(num)>float(c)if tail=='two'else num>float(c)if tail=='right'else num<-float(c)
 return z,c,reject
def method_field(value):
 return MC('method','Statistical procedure',value,*[a for a in ['One-sample t-test','Paired t-test','Pooled two-sample t-test','Normal test (known variances)','Normal approximation (large samples)']if a!=value])
def hypotheses(model,null,tail):
 p=model['parameter'];symbol={'two':r'\ne','right':'>','left':'<'}[tail];other='<'if tail!='left'else'>'
 return MC('hypotheses','Population hypotheses in the stated contrast order',rf'$H_0:{p}={tex(q(null))},\quad H_1:{p}{symbol}{tex(q(null))}$',rf'$H_0:{p}={tex(q(null))},\quad H_1:{p}{other}{tex(q(null))}$'if tail=='two'else rf'$H_0:{p}={tex(q(null))},\quad H_1:{p}\ne{tex(q(null))}$',rf'$H_0:\bar x={tex(q(null))},\quad H_1:\bar x{symbol}{tex(q(null))}$')
def decision(reject,key='decision',label='Decision with this significance level'):
 return MC(key,label,'Reject the null hypothesis.'if reject else'Do not reject the null hypothesis.','Do not reject the null hypothesis.'if reject else'Reject the null hypothesis.','The null hypothesis has been proved true.')
def test_fields(model,null=0,tail='two',alpha=.05,include_summary=True):
 z,c,reject=result(model,null,tail,alpha);fs=[method_field(model['method']),hypotheses(model,null,tail)]
 if include_summary:fs+=[N('estimate','Sample estimate of the named parameter',model['estimate'])]
 if 'variance'in model:fs+=[N('variance','Unbiased variance estimate (pooled for independent samples)',model['variance'])]
 if include_summary:fs+=[N('se','Standard error',model['se'])]
 if model['df']:fs+=[E('df','Degrees of freedom',model['df'])]
 fs+=[N('statistic','Signed test statistic',z),N('critical','Positive critical magnitude',sf(c)),decision(reject)]
 return fs
def interval(model,confidence):
 p=(1+mp.mpf(str(confidence)))/2;c=tcrit(p,model['df'])if model['df']else zcrit(p);centre=model['estimate'];margin=sf(c)*model['se']
 return centre-margin,centre+margin,c
def interval_fields(model,confidence,include_summary=True):
 lo,hi,c=interval(model,confidence);fs=[method_field(model['method'])]
 if include_summary:
  fs+=[N('estimate','Point estimate at the interval centre',model['estimate']),N('se','Standard error',model['se'])]
 if model['df']:fs+=[E('df','Degrees of freedom',model['df'])]
 fs+=[N('critical','Positive central critical magnitude',sf(c))]
 # Also accept the directly supplied three-decimal MF19 multiplier. The model
 # and the final 3-s.f. rounding stay distinct from intermediate approximation.
 for key,label,value in [('lower','Lower confidence limit',lo),('upper','Upper confidence limit',hi)]:
  base=N(key,label,value);base['absolute_tolerance']=max(base['absolute_tolerance'],float(model['se'])*.00051+1e-10);fs.append(base)
 return fs

def NormalP(key,label,z,tails=2,percent=False,complement=False):
 z=mp.mpf(str(S.N(S.sympify(z),32)));true=tails*(1-phi(abs(z)))
 z_table=mp.mpf(format(float(abs(z)),'.2f'));table=tails*(1-mp.nint(phi(z_table)*10000)/10000)
 if complement:true=1-true;table=1-table
 if percent:true*=100;table*=100
 f=N(key,label,sf(true));f['minimum']=0;f['maximum']=100 if percent else 1
 if 0<table<f['maximum']:
  final_rounding=mp.mpf('0.5')*10**int(mp.floor(mp.log10(table))-2)
  f['absolute_tolerance']=max(f['absolute_tolerance'],float(abs(table-true)+final_rounding)+1e-12)
 return f

def add(n,key,fs,hint,instruction=''):
 group=PARSED[n-1]['yt']if isinstance(key,str)else PARSED[n-1]['practice'];j=int(key[2:])if isinstance(key,str)else key
 if instruction:group[j]['prompt']+='\n\n**Checking note.** '+instruction
 assert len(fs)<=12,(n,key,len(fs));CELLS[n,key]=fs;HINTS[n,key]=hint
 SOURCE_LEDGER.append(dict(id=f'2.{n}-'+('Y'+key[2:]if isinstance(key,str)else'P'+str(key)),fields=[f['key']for f in fs]))
def stop(n,fs):STOPS[n]=fs
def hint(n,key):return STOP_HINTS[n-1]if key=='stop'else HINTS[n,'yt'+key.removeprefix('your-turn-')if key.startswith('your-turn-')else int(key.removeprefix('practice-'))]
# 1. Estimates and the distribution of a sample mean.
stop(1,[MC('se','Effect of quadrupling sample size','The standard error halves; the population mean and SD stay fixed.','The standard error quarters.','The population SD halves.')])
A=data([8,10,11,7,9]);add(1,'yt1',[N('mean','Unbiased mean estimate',A['mean']),N('variance','Unbiased variance estimate',A['variance']),N('se','Estimated standard error',S.sqrt(A['variance']/A['n']))],'The mean is based on five values; correct the sum of squares and divide by four for the variance.')
add(1,'yt2',[N('variance','Unbiased variance estimate',Q(55,2)),N('se','Estimated standard error',S.sqrt(Q(5,2)))],'Convert the descriptive variance with divisor 11 into the unbiased estimate with divisor 10.')
A=data([31,33,37,29,30,32,35]);add(1,1,[N('mean','Population mean estimate',A['mean']),N('variance','Unbiased variance estimate',A['variance'])],'Use the sum 227 and the corrected sum of squares; the variance has six degrees of freedom.')
A=sums(15,195,2695);add(1,2,[N('ss','Corrected sum of squares',A['ss']),N('variance','Unbiased variance estimate',A['variance'])],'Subtract the correction term before dividing the corrected sum by 14.')
add(1,3,[E('total','Sum of observations',160),E('squares','Sum of squared observations',1451)],'Recover the total from the mean, then add the correction term back to the within-sample sum of squares.')
add(1,4,[N('variance','Variance of the sample mean',Q(16,25)),N('z','Standardised upper bound',Q(3,2)),Pr('probability','Upper-tail probability',sf(1-phi('1.5')))],'The SD of the individual item is 4, while the SD of a mean of 25 items is 0.8.')
add(1,5,[N('mean','Mean of the sample mean',80),N('se','Standard error',Q(3,2)),MC('reason','Reason for the approximation','The independent random sample is sufficiently large and the population variance is finite.','Every sample mean is exactly normal.','The population mean is large enough.')],'The variance of an average divides by 100; the mean does not change.')
add(1,6,[E('divisor','Divisor for the unbiased estimate',9),MC('why','Reason','Estimating the sample mean leaves nine independent deviations.','Ten observations must always give divisor ten.','The sample SD is itself unbiased.')],'There are ten observations, but estimating their mean uses one degree of freedom.')
# 2. Hypotheses, tail choice and p-values.
stop(2,[MC('tail','Should the tail be changed after a negative statistic?','No: the claim sets the tail before the data are examined.','Yes: always choose the side of the observed statistic.','Yes: a negative statistic is automatically significant.')])
c=zcrit('.995');add(2,'yt1',[Pr('cumulative','Cumulative probability for the positive critical value',Q(199,200)),N('lower','Lower critical value',sf(-c)),N('upper','Upper critical value',sf(c))],'A two-tailed 1% test puts 0.5% in each tail.')
add(2,'yt2',test_fields(normal(stat(16,'104.2',36),known=True),100,'right'),'The known population SD is 6, so the SE is 1.5; use the upper tail specified by increase.')
model=normal(stat(1,12,1),known=True);c=zcrit('.95')
add(2,1,[hypotheses(model,12,'two'),N('lower','Lower critical value',sf(-c)),N('upper','Upper critical value',sf(c))],'A change means a two-sided alternative; a 10% test leaves 5% in each tail.')
add(2,2,[N('critical','Signed left critical value',sf(-zcrit('.975'))),decision(False)],'Compare -1.83 with the negative 2.5% normal quantile, not with a positive cutoff.')
add(2,3,[NormalP('p','Two-sided p-value','-2.12'),MC('levels','Which levels reject?','5% and 10%, but not 1%.','Only 1%.','All three levels.')],'Double the lower-tail probability at -2.12, then compare that one p-value with each significance level.')
add(2,4,test_fields(normal(stat(25,'78.8',25),known=True),80,'two'),'The known-variance SE is 1. Test the signed difference from 80 using two tails.')
add(2,5,[MC('conclusion','Corrected interpretation','There is insufficient evidence for the alternative; the null is not proved.','The mean must equal the null value.','The alternative is now impossible.')],'A non-rejection expresses a limitation of the evidence, not proof of exact equality.')
add(2,6,[MC('ten','Could it fail to reject at 10%?','No: the rejection region is larger at 10%.','Yes: it is smaller at 10%.'),MC('one','Could it fail to reject at 1%?','Yes: 1% is a stricter significance threshold.','No: every 5% result is also a 1% result.')],'Use the same statistic and fixed alternative; only the significance threshold changes.')
# 3. One-sample t tests.
stop(3,[E('df','Correct degrees of freedom',7),Pr('cumulative','Correct cumulative probability',Q(39,40)),N('critical','Positive critical magnitude',sf(tcrit('.975',7)))])
add(3,'yt1',test_fields(one(stat(7,'33.8',4)),32,'right'),'There are six degrees of freedom; estimate the SE from variance 4 and compare with the upper 5% t quantile.')
add(3,'yt2',test_fields(one(data([13,12,16,14,13,15])),15,'left',.1),'Use all six observations and five degrees of freedom. Below 15 gives a left-tailed 10% test.')
add(3,1,[N('upper_a','Upper critical value for part (a)',sf(tcrit('.975',11))),N('lower_b','Lower critical value for part (b)',sf(-tcrit('.99',8))),N('upper_b','Upper critical value for part (b)',sf(tcrit('.99',8)))],'Part (a) uses row 11 and probability 0.975; part (b) uses row 8 and probability 0.99.')
add(3,2,test_fields(one(sums(8,162,3300)),20,'two'),'First recover the unbiased variance from the summaries. The two-sided test uses seven degrees of freedom.')
add(3,3,test_fields(one(data([91,97,93,94,95,90,92,96,94])),96,'left',.01),'For the nine strengths use eight degrees of freedom and the negative 1% critical value.')
add(3,4,[decision(True,'left','Decision for the left-tailed test'),decision(False,'two','Decision for the two-tailed test')],'With 10 degrees of freedom the 5% left critical value is -1.812, while the two-sided magnitude is 2.228.')
c=sf(tcrit('.975',15));add(3,5,[N('lower','Lower non-rejection boundary',12-c),N('upper','Upper non-rejection boundary',12+c),MC('region','Non-rejection condition','The observed mean is between the boundaries, including them under the stated convention.','The observed mean must lie outside both boundaries.')],'The SE is 4 divided by the square root of 16, so it is 1; use 15 degrees of freedom.')
add(3,6,[MC('valid','Assessment of the proposed test','The normal-population assumption is not justified; small size alone does not justify t.','Every small sample is suitable for t.','Unknown variance guarantees normality.')],'Distinguish estimating a variance from assuming a normal population.')
# 4. Pooling estimates, not the raw groups about one combined mean.
stop(4,[MC('bounds','Can the pooled variance exceed both component estimates?','No: it is a weighted average with positive degrees-of-freedom weights.','Yes: adding sums of squares always increases variance.','Only if the sample means differ.')])
A,B=stat(9,20,16),stat(13,25,9);add(4,'yt1',[N('pooled','Pooled variance',pool(A,B)['variance'])],'The weights are 8 and 12; the different sample means do not prevent a common-variance estimate.')
A,B=sums(7,105,1603),sums(9,144,2344);add(4,'yt2',[N('pooled','Pooled variance',pool(A,B)['variance']),E('df','Degrees of freedom',14)],'Add the corrected within-group sums of squares 28 and 40, then divide by 14.')
p=pool(stat(8,0,25),stat(12,0,16));add(4,1,[N('pooled','Pooled variance',p['variance']),N('sd','Pooled standard deviation',S.sqrt(p['variance']))],'Square the two supplied SDs before using weights 7 and 11.')
p=pool(data([4,6,8,7,5]),data([8,10,9,6,11,7]));add(4,2,[N('pooled','Pooled variance',p['variance'])],'Centre each group around its own mean before combining its squared deviations.')
add(4,3,[N('pooled','Pooled variance',Q(46,7)),E('df','Degrees of freedom',14)],'The corrected sums can be added directly; their denominator is 9 + 7 - 2.')
add(4,4,[N('variance_y','Recovered second sample variance',7)],'Multiply the pooled variance by 14, subtract the first within-group contribution and divide by 10.')
add(4,5,[N('pooled','Pooled variance',Q(25,2)),MC('reason','Reason for the ordinary average','Equal sample sizes give equal degrees-of-freedom weights.','The population means must be equal.','Pooling always uses an unweighted average.')],'Both weights are n - 1, so they cancel from the weighted-average formula.')
add(4,6,[MC('error','Correct diagnosis','Use the signed differences; their variance depends on the pairing.','Use twice the ordinary average of the column variances.','Pairing matters only when the two sample sizes differ.')],'The covariance within an object affects the variability of its change.')
# 5. Independent two-sample t tests.
stop(5,[E('df','Degrees of freedom',14)])
add(5,'yt1',test_fields(pool(stat(9,'12.1','2.1'),stat(7,'10.3','2.5')),0,'right'),'Pool with weights 8 and 6; define the contrast A minus B and use its upper tail.')
add(5,'yt2',test_fields(pool(stat(6,'26.2',9),stat(10,28,4)),0,'left',.1),'Keep A minus B negative and use the lower 10% tail with 14 degrees of freedom.')
add(5,1,test_fields(pool(data([24,26,27,23,28,25]),data([27,28,30,26,29])),0,'two'),'There are separate independent groups. Recover both within-group variances and use nine pooled degrees of freedom.')
add(5,2,test_fields(pool(stat(10,'43.1','6.25'),stat(8,'41.7',4)),0,'right',.01),'The stated 2.5 and 2.0 are SDs, so pool their squares, then use the upper 1% quantile.')
add(5,3,test_fields(pool(stat(7,57,12),stat(9,53,10)),2,'right'),'The null difference is 2, not zero; subtract it from the observed difference before standardising.')
c=sf(tcrit('.975',18));add(5,4,[E('df','Degrees of freedom',18),N('lower','Lower critical value',-c),N('upper','Upper critical value',c)],'Use the combined sample size minus two, and divide the 5% significance level between both tails.')
m=pool(stat(9,0,9),stat(7,20,4));bound=20-sf(tcrit('.95',14))*m['se']
add(5,5,[N('boundary','Boundary for the mean of A',bound),MC('region','Significant means of A','Below the boundary.','Above the boundary.','Between 20 and the boundary.')],'Hold the SE fixed and solve the left-tail t inequality for the mean of A.')
add(5,6,[MC('se','Correct standard error',r'$s_p\sqrt{\frac1{n_x}+\frac1{n_y}}$',r'$\sqrt{\frac{s_x^2}{n_x}+\frac{s_y^2}{n_y}}$',r'$s_p\left(\frac1{n_x}+\frac1{n_y}\right)$')],'The given common unknown variance is estimated once by the pooled within-group variance.')
# 6. Signed matched differences.
stop(6,[MC('zero','Treatment of a zero difference','Keep it as one observed difference and retain the original number of pairs.','Discard it as in a signed-rank procedure.','Count it as half an observation.')])
add(6,'yt1',test_fields(one(data([1,3,2,0,4,-1]),True),0,'right'),'Use after minus before for all six pairs, including the zero and negative changes.')
add(6,'yt2',test_fields(one(stat(10,'-1.8','4.4'),True),-1,'left'),'Subtract the nonzero null value -1 from the observed mean -1.8 before dividing by the paired SE.')
add(6,1,test_fields(one(data([2,1,1,1,4,2,1]),True),0,'right'),'Define reduction as before minus after; a reduction is then a positive population mean difference.')
add(6,2,test_fields(one(data([1,2,3,0,-1,4,1,2]),True),0,'two'),'The independent sample consists of eight signed differences, not sixteen original measurements.')
add(6,3,test_fields(one(sums(12,42,202),True),2,'right',.025),'Use the unbiased difference variance 5 and 11 degrees of freedom; an upper 2.5% tail uses probability 0.975.')
add(6,4,[E('df','Degrees of freedom',8),N('critical','Signed lower critical value',sf(-tcrit('.99',8)))],'Nine pairs give eight degrees of freedom; the 1% alternative is on the left.')
add(6,5,[E('total','Sum of signed differences',16),E('squares','Sum of squared differences',56),N('mean','Mean difference',2),N('variance','Unbiased variance of differences',Q(24,7))],'Use both marginal sums of squares and subtract twice the paired cross-product.')
add(6,6,[MC('recover','Can the paired statistic always be recovered?','No: the paired cross-product or the actual signed differences are also needed.','Yes: the two marginal variances determine every paired variance.','Yes: pairing changes the mean only.')],'Two marginal summaries omit how the individual observations are matched.')
# 7. Independent means: exact known-variance normal or justified CLT.
stop(7,[MC('variance','Is equality of variances needed here?','No: the separate-variance normal procedure permits unequal population variances.','Yes: every difference of means uses a common variance.','Only if the sample sizes differ.')])
add(7,'yt1',test_fields(normal(stat(40,28,25),stat(55,30,16)),0,'two'),'Use the separate variance terms and the normal approximation; A minus B is -2.')
add(7,'yt2',test_fields(normal(stat(12,55,25),stat(16,51,36),True),1,'right'),'The variances are known and the populations normal, so no large-sample assumption is needed.')
add(7,1,test_fields(normal(stat(50,71,100),stat(64,74,81)),0,'left',.025),'A lower mean for A gives the negative tail; at 2.5% its cutoff is -1.960.')
add(7,2,test_fields(normal(stat(16,104,16),stat(25,102,25),True),0,'two',.01),'Square the supplied SDs. The known-variance SE is the square root of 2.')
p=1-phi('1.88');add(7,3,[NormalP('p','One-sided p-value','1.88',1),NormalP('boundary','Lower significance boundary in percent','1.88',1,True),MC('region','Significance levels that reject (strict convention)','Above the boundary, up to 100%.','Below or equal to the boundary.','Only at exactly the boundary.')],'Use one upper normal tail, then multiply its probability by 100 to express the threshold as a percentage.')
add(7,4,[E('multiplier','Variance multiplier when a variable is negated',1),MC('variance','Reason the terms add','Independence removes covariance and the coefficient -1 is squared.','Subtracting means subtracts variances.','A negative random variable has negative variance.')],'Apply the variance rule to the coefficients 1 and -1, then use independence.')
se=S.sqrt(Q(25,100)+Q(16,64));margin=sf(zcrit('.975'))*se
add(7,5,[N('lower','Lower rejection boundary',47-margin),N('upper','Upper rejection boundary',47+margin),MC('region','Means giving rejection','Outside the two boundaries.','Between the boundaries.','Only above 47.')],'Fix the SE and solve the two-sided standardised inequality for the observed mean of A.')
add(7,6,[MC('clt','Does the CLT automatically justify this test?','No: the small strongly skewed second sample is still a problem.','Yes: one sample above 30 is enough for both.','Yes: the total sample size exceeds 30.')],'Check the sampling distribution of each mean separately rather than the combined sample size.')
# 8. Confidence interval for a single population mean.
stop(8,[MC('meaning','What does this interval estimate?','The fixed population mean, using a procedure with 95% repeated-sampling coverage.','An interval containing 95% of individual observations.','A new random mean with 95% probability in the observed interval.')])
add(8,'yt1',interval_fields(one(stat(8,'15.4',4)),.9),'A 90% interval puts 5% in each tail; use seven t degrees of freedom.')
add(8,'yt2',interval_fields(normal(stat(64,76,25)),.99),'Use the large-sample normal reference with SE 5 divided by 8 and cumulative probability 0.995.')
add(8,1,interval_fields(one(data([47,49,52,48,50,51])),.95),'Estimate the variance with five degrees of freedom before multiplying the SE by the 95% t critical value.')
add(8,2,interval_fields(one(sums(10,212,4528)),.9),'Recover the variance from the summaries; nine degrees of freedom and central 90% give the 0.95 table column.')
add(8,3,interval_fields(normal(stat(49,'32.6',9),known=True),.95),'The population SD is known, so use the normal multiplier and SE 3 divided by 7.')
add(8,4,[decision(False,'hundred','Matching two-sided decision for a mean of 100'),decision(True,'hundred_three','Matching two-sided decision for a mean of 103')],'Check whether each proposed value belongs to the given interval; inclusion does not prove exact equality.')
add(8,5,[E('df','Degrees of freedom',11),N('ninety','90% critical magnitude',sf(tcrit('.95',11))),N('ninety_five','95% critical magnitude',sf(tcrit('.975',11))),N('ninety_nine','99% critical magnitude',sf(tcrit('.995',11))),MC('widest','Widest interval for the same sample','99%.','95%.','90%.')],'Central intervals use different cumulative columns in the same degrees-of-freedom row.')
add(8,6,[E('df','Degrees of freedom',6),N('critical','Correct critical magnitude',sf(tcrit('.975',6))),MC('reference','Correct reference distribution','Student t because the variance is estimated from a normal sample.','Standard normal because the confidence is 95%.','A t distribution with seven degrees of freedom.')],'Unknown population variance adds uncertainty; seven observations mean six t degrees of freedom.')
# 9. Independent or paired confidence interval for a contrast.
stop(9,[MC('df','Why does a paired interval use the number of pairs?','Each pair supplies one signed difference, forming one sample.','There are two independent samples with equal sizes.','The original marginal variances must be equal.')])
add(9,'yt1',interval_fields(pool(stat(7,17,6),stat(9,'15.8',5)),.9),'Keep the requested order A minus B; pool with weights 6 and 8 before forming the SE.')
add(9,'yt2',interval_fields(one(data([3,-1,0,2,4,1,5,2]),True),.95),'Use all eight signed differences as one normal sample, with seven degrees of freedom.')
add(9,1,interval_fields(pool(stat(10,'65.4',12),stat(12,'61.7',18)),.95),'Estimate the common variance using the two within-group weights, then use twenty degrees of freedom.')
add(9,2,interval_fields(normal(stat(80,'34.3',Q(711,79)),stat(60,'33.1',Q(944,59))),.99),'The corrected sums give sample variances 9 and 16. Large independent samples use a separate-variance normal interval.')
add(9,3,interval_fields(normal(stat(9,22,4),stat(16,'20.5',9),True),.95),'Both population variances are known, so a normal interval is valid even for these smaller samples.')
add(9,4,[N('lower','Lower endpoint for the reversed contrast',-Q(14,5)),N('upper','Upper endpoint for the reversed contrast',Q(8,5)),MC('equality','What does inclusion of zero establish?','Insufficient evidence of a difference; it does not prove equal means.','The means are proved equal.','Reversing the contrast makes the result significant.')],'Negate both endpoints and reverse their order.')
add(9,5,interval_fields(one(sums(10,28,116),True),.9),'Use the paired corrected sum of squares to obtain the SE and the 0.95 t quantile with nine degrees of freedom.')
add(9,6,[decision(True,'zero','Matching test of difference 0'),decision(False,'three','Matching test of difference 3'),decision(True,'six','Matching test of difference 6')],'The same central 95% interval gives matching two-sided decisions for any specified null difference.')
# 10. Recover summaries and change the confidence multiplier.
stop(10,[MC('width','Comparison for the same sample','99% is wider; the midpoint and standard error stay fixed.','99% is narrower because it is more reliable.','The midpoint changes with the confidence level.')])
se=Q(196,100)/sf(zcrit('.975'));model=normal(stat(1,13,se**2),known=True)
add(10,'yt1',[N('midpoint','Recovered midpoint',13),N('se','Recovered standard error',se)]+interval_fields(model,.9,False)[-2:],'Take the midpoint and half-width of the supplied interval. Divide its half-width by the old normal quantile before changing confidence.')
se=Q(2306,1000)/sf(tcrit('.975',8));add(10,'yt2',[N('mean','Recovered sample mean',11),N('variance','Recovered unbiased variance',9*se**2)],'The interval half-width is 2.306; use eight degrees of freedom and multiply the squared recovered SE by nine.')
se=Q(1467,1000)/sf(zcrit('.95'));model=normal(stat(1,27,se**2),known=True)
add(10,1,[N('se','Recovered standard error',se)]+interval_fields(model,.95,False)[-2:],'Retain the original midpoint 27; rescale the margin by the ratio of the new and old normal quantiles.')
se=Q(155528,100000)/sf(tcrit('.95',11));model=one(stat(12,30,12*se**2))
add(10,2,[N('se','Recovered standard error',se)]+interval_fields(model,.99,False),'Use the original 90% t multiplier with 11 degrees of freedom to recover the SE, then the 99% multiplier from the same row.')
least=int(mp.ceil((zcrit('.995')*5/mp.mpf('1.2'))**2));add(10,3,[E('n','Least whole sample size',least)],'The stated 1.2 is a half-width. Square the margin inequality and round the sample size upwards.')
add(10,4,[decision(True,'two','Decision for the two-sided 5% test'),decision(False,'left','Decision for the left-sided 5% test')],'The interval is wholly positive; this supports a two-sided difference but not a negative one-tailed claim.')
add(10,5,[MC('midpoint','Diagnosis','Changing only the confidence level cannot change the midpoint.','A higher confidence level increases both endpoints by the same amount.','The new midpoint is always more accurate.')],'The point estimate is fixed by the same sample; confidence changes only the multiplier.')
p=2*(1-phi('2.08'));add(10,6,[NormalP('p','Two-sided p-value','2.08'),NormalP('confidence','Upper boundary for confidence level in percent','2.08',2,True,True),MC('levels','Confidence levels excluding the null (strict convention)','Strictly below the boundary and above 0%.','Above or equal to the boundary.','All confidence levels.')],'Convert the two-sided p-value into the corresponding central confidence boundary; distinguish probability from percent.')
# 11. Method and assumptions, using choices only for genuinely assessable claims.
stop(11,[MC('common','Additional pooled-model assumption','The two population variances are equal.','The two observed sample variances are exactly equal.','The two sample sizes are equal.')])
add(11,'yt1',[method_field('Normal approximation (large samples)'),MC('assumptions','Conditions','Independent sufficiently large random samples with finite variances.','Normal populations with a known common variance.','Equal sample sizes and equal sample variances.'),MC('se','Standard error',r'$\sqrt{\frac{s_x^2}{45}+\frac{s_y^2}{55}}$',r'$s_p\sqrt{\frac1{45}+\frac1{55}}$',r'$\sqrt{\frac{s_x^2}{45}-\frac{s_y^2}{55}}$')],'Both sample sizes justify the CLT under the stated conditions; no common-variance assumption is needed.')
add(11,'yt2',[method_field('Paired t-test'),E('df','Degrees of freedom',5),MC('assumption','Distributional assumption','The population of signed differences is normal.','The two marginal populations have equal variances.','Each before and after column must separately have a known variance.'),MC('statistic','Statistic for after minus before',r'$\frac{\bar d}{\frac{s_d}{\sqrt6}}$',r'$\frac{\bar d}{s_d}$',r'$\frac{\bar d}{\frac{s_d}{6}}$')],'Six trees provide six linked differences; normal differences suffice without normal marginal measurements.')
add(11,1,[method_field('Normal test (known variances)'),MC('why','Why is this exact?','Independent normal population samples give normal sample means with known variances.','Any two samples smaller than 30 require t.','Equal sample sizes justify normality.')],'Known population variances and normal sampling distributions decide the reference, not size alone.')
add(11,2,[MC('equality','Do the close sample variances prove equality?','No: they are estimates subject to sampling variation.','Yes: 8.2 and 8.4 are close enough to prove equal populations.','Yes: rounding makes them identical.')],'Separate an assumption about populations from observed estimates.')
add(11,3,[MC('importance','Practical interpretation','The effect may be too small to justify the cost despite statistical evidence.','A significant result must be large in practical terms.','A narrow interval proves causation.')],'Statistical significance measures evidence against a null, not the practical size or cost of a change.')
add(11,4,[E('lost','Total estimated-mean constraints',2),MC('df','Correct degrees of freedom',r'$n_x+n_y-2$',r'$n_x+n_y$',r'$n_x+n_y-1$')],'Each independent group uses one degree of freedom to estimate its own mean.')
add(11,5,[MC('alternative','Alternative for d = old minus new',r'$H_1:\mu_d>0$',r'$H_1:\mu_d<0$',r'$H_1:\bar d>0$')],'A reduction makes old minus new positive; hypotheses concern the population mean difference.')
add(11,6,[MC('design','What invalidates the population claim?','The sample was deliberately selected for improvement and is biased.','A small p-value removes any selection bias.','Eight observations always guarantee a valid t model.')],'The sampling design must justify generalisation before the p-value can be interpreted.')
# 12. Preserve all parts of the mixed problems.
stop(12,[MC('first','What should be identified first?','The sampling design and population parameter.','Whichever sample size is largest.','The sign of the observed mean difference.')])
m=one(stat(9,'6.7','1.44'));add(12,'yt1',test_fields(m,6,'right')+interval_fields(m,.9,False)[-2:],'Use eight degrees of freedom. The upper 5% test and central 90% interval share the same critical magnitude.')
m=normal(stat(50,82,36),stat(45,80,49));add(12,'yt2',test_fields(m,0,'two'),'Use the CLT for both independent large samples and retain the separate variance estimates.')
m=one(data([3,-1,3,5,4,3,2,0]),True)
add(12,1,test_fields(m,0,'right')+interval_fields(m,.95,False)[-2:]+[MC('assumption','Required distributional assumption','The population of signed gains is normal and pairs are independently sampled.','The two original columns have equal variances.','All paired gains must be positive.')],'The same pupils are measured twice. Keep the negative and zero changes, and distinguish the one-tailed test from the central 95% interval.')
m=pool(sums(10,306,9420),sums(8,232,6784));add(12,2,test_fields(m,0,'two')+interval_fields(m,.95,False)[-2:],'Recover both corrected sums of squares, pool with 16 degrees of freedom and keep A minus B as the contrast.')
m=normal(stat(48,'103.2',16),stat(64,'105.4',36));lo,hi,c=interval(m,.95)
add(12,3,test_fields(m,0,'left',.025)+interval_fields(m,.95,False)[-2:]+[N('reverse_lower','Lower endpoint for B minus A',-hi),N('reverse_upper','Upper endpoint for B minus A',-lo)],'Use separate large-sample variance terms. Reversing the contrast negates both interval limits and swaps their order.')
A=data(['7.6','8.2','7.8','8.4','7.7','8.1',8]);m=one(A)
add(12,4,interval_fields(m,.99)+[N('variance','Unbiased sample variance',A['variance']),decision(False,'claim','Corresponding two-sided 1% decision for mean 8')],'Seven normal observations give six degrees of freedom. Check whether 8 belongs to the central 99% interval.')
m=one(sums(6,8,20),True);add(12,5,[E('total','Sum of signed differences',8),E('squares','Sum of squared differences',20)]+test_fields(m,1,'right'),'Recover the squared differences using the paired cross-product. The null mean change is 1, not zero.')
se=Q(127074,100000)/sf(tcrit('.975',11));m=one(stat(12,24,12*se**2))
add(12,6,[N('mean','Recovered sample mean',24),N('variance','Recovered unbiased variance',12*se**2)]+interval_fields(m,.9,False)+[decision(False,'claim','Two-sided 10% decision for mean 23')],'Use the old 95% multiplier to recover the SE, then change to central 90% using the same 11 degrees of freedom.')
m=normal(stat(60,42,25),stat(80,'40.4',36));z=m['estimate']/m['se'];p=2*(1-phi(str(S.N(abs(z),30))))
add(12,7,[N('statistic','Signed normal statistic',z),NormalP('p','Two-sided p-value',z),NormalP('boundary','Upper non-rejection boundary k in percent',z,2,True),MC('region','Non-rejection significance levels (strict convention)','0 < k <= the boundary.','k is strictly above the boundary.','All positive k values.')],'Calculate the two-tailed p-value, convert it to percent and use the stated strict rejection convention.')
m=pool(stat(8,0,16),stat(10,76,25));bound=78+sf(tcrit('.95',16))*m['se']
add(12,8,[N('pooled','Pooled variance',m['variance']),E('df','Degrees of freedom',16),N('boundary','Boundary for k',bound),MC('region','Significant values of k','Strictly above the boundary.','Strictly below the boundary.','Between 76 and 78.')],'The numerator is k - 76 - 2. Keep the sample variances fixed and solve the upper-tail inequality.')
variance=(23*q('13.2609')-9*9)/14
add(12,9,[N('sd','Recovered second sample SD',S.sqrt(variance)),MC('equality','What equality does the model assume?','Equal population variances, not identical observed estimates.','Identical realised sample variances.','Equal sample means.')],'Recover the second variance from its 14-degree-of-freedom contribution, then take its square root.')
m=normal(stat(9,24,'6.25'),stat(16,21,9),True)
add(12,10,test_fields(m,1,'right')+interval_fields(m,.9,False)[-2:]+[MC('relation','Interval evidence about the claimed difference 1','The lower 90% limit exceeds 1, agreeing with the upper 5% test.','A 90% interval corresponds to a two-tailed 5% test.','The interval proves an exact difference of 3.')],'Known variances justify the normal reference. Subtract the null difference 1 and compare it with the lower endpoint of the central 90% interval.')
add(12,11,[MC('design','Sampling design','The groups are independent; equal sizes do not create matching.','Six observations automatically create six pairs.','Treatment and control must always be paired.'),MC('distribution','Distributional difficulty','Small strongly skewed samples do not justify the required normal reference automatically.','The CLT holds whenever the total sample size is twelve.','Skewness guarantees equal variances.'),MC('interpretation','Meaning of a non-significant result','Insufficient evidence of a difference; not proof of equal effectiveness.','The treatments are proved equal.','The treatment has no possible effect.'),MC('improvement','A suitable improvement','Increase independent random samples, or consider a suitable non-parametric procedure under its own assumptions.','Pair unrelated patients after examining their outcomes.','Discard observations until both samples look normal.')],'Assess sampling design, distributional conditions and interpretation separately before suggesting a better investigation.')
m=one(data([2,3,0,1,4,2,-1,3,2]),True)
add(12,12,test_fields(m,0,'right')+interval_fields(m,.95,False)[-2:]+[decision(False,'above_one','Matching two-sided 5% decision for mean gain 1')],'Use all nine signed gains. The interval includes 1 even though the one-tailed test gives evidence of a positive mean gain.')
def fmt(value,digits=6):return format(float(value),'.'+str(digits)+'g')
def details(model):
 if 'sample'in model:
  A=model['sample'];n=A['n'];symbol='d'if model['method']=='Paired t-test'else'x'
  return rf'Using the {n} observations, $$\sum {symbol}={tex(n*A["mean"])},\qquad \sum {symbol}^2={tex(A["ss"]+n*A["mean"]**2)}.$$ The corrected sum of squares is ${tex(A["ss"])}$. Divide by {n-1} to obtain $s^2={tex(A["variance"])}$, then $\mathrm{{SE}}=\sqrt{{\frac{{{tex(A["variance"])}}}{{{n}}}}}={fmt(model["se"])}$.'
 if model['method']=='Pooled two-sample t-test':
  A,B=model['groups'];df=model['df']
  return rf'For the two independent groups, $\bar x={tex(A["mean"])}$ and $\bar y={tex(B["mean"])}$. Pool the within-group estimates: $$s_p^2=\frac{{{A["n"]-1}({tex(A["variance"])})+{B["n"]-1}({tex(B["variance"])})}}{{{df}}}={tex(model["variance"])}.$$ Thus $$\mathrm{{SE}}=\sqrt{{{tex(model["variance"])}\left(\frac1{{{A["n"]}}}+\frac1{{{B["n"]}}}\right)}}={fmt(model["se"])}.$$'
 groups=model['groups'];terms='+'.join(r'\frac{'+tex(A['variance'])+'}{'+str(A['n'])+'}'for A in groups)
 return rf'The required sample estimate is ${tex(model["estimate"])}$. The known or separately estimated variance terms give $$\mathrm{{SE}}=\sqrt{{{terms}}}={fmt(model["se"])}.$$'
def test_solution(model,null=0,tail='two',alpha=.05):
 z,c,reject=result(model,null,tail,alpha);parameter=model['parameter'];comp={'right':'>','left':'<','two':r'\ne'}[tail]
 comparison=(r'|t|'if model['df']else r'|z|')if tail=='two'else('t'if model['df']else'z')
 relation='>'if reject else r'\le'
 if tail=='left':relation='<'if reject else r'\ge'
 critical_value=-c if tail=='left'else c
 observed=abs(float(z))if tail=='two'else float(z)
 return ('Use **'+model['method']+'** under its stated random-sampling and population assumptions.\n\n'+details(model)+
 rf'\n\nThe population hypotheses are $H_0:{parameter}={tex(q(null))}$ and $H_1:{parameter}{comp}{tex(q(null))}$. The signed statistic is $$\frac{{{tex(model["estimate"])}-({tex(q(null))})}}{{{tex(model["se"])}}}={fmt(z)}.$$'+
 ('\n\nThe t reference has '+str(model['df'])+' degrees of freedom.'if model['df']else'\n\nUse the standard normal reference (an approximation only in the stated large-sample case).')+
 rf' The positive critical magnitude for this {100*alpha:g}% '+('two-sided'if tail=='two'else'one-sided')+rf' test is ${float(c):.3f}$. The comparison is ${comparison}={fmt(observed)}{relation}{fmt(critical_value)}$.'+
 (' Reject the null hypothesis: there is sufficient evidence for the stated population alternative at this level.'if reject else' Do not reject the null hypothesis: there is insufficient evidence for the stated population alternative at this level. This does not prove the null value.'))
raw_test_solution=test_solution
def test_solution(*args,**kwargs):return raw_test_solution(*args,**kwargs).replace(r'\n\n','\n\n')

def interval_solution(model,confidence):
 lo,hi,c=interval(model,confidence)
 return ('Use **'+model['method']+'** for the interval reference.\n\n'+details(model)+
 (rf'\n\nUse $t_{{{fmt((1+confidence)/2)},{model["df"]}}}$.'if model['df']else rf'\n\nUse $z_{{{fmt((1+confidence)/2)}}}$.')+
 rf' Its positive magnitude is ${float(c):.3f}$ to table precision. With the requested contrast, $$\widehat\theta\pm c\,\mathrm{{SE}}={tex(model["estimate"])}\pm {float(c):.3f}\times {fmt(model["se"])}.$$'+
 rf'\n\nKeeping the quantile unrounded gives limits $({fmt(lo)},{fmt(hi)})$. Equivalent MF19-table rounding is accepted. The interval estimates the fixed population mean or mean contrast, not the range of individual observations.')
raw_interval_solution=interval_solution
def interval_solution(*args,**kwargs):return raw_interval_solution(*args,**kwargs).replace(r'\n\n','\n\n')

def fresh(n,j,v,prompt,fields,solution,hint,model=None,facts=()):
 uid=f'2.{n}-fresh-{j}-'+('variant'if v else'practice');verified=[]
 for label,a,b in facts:V(uid+' '+label,a,b);verified.append(label)
 if model:
  assert model['se']>0 and('variance'not in model or model['variance']>=0)
  if model['df']:assert model['df']>=1
  if model['method']=='Pooled two-sample t-test':
   A,B=model['groups'];V(uid+' pooled within sums',model['variance']*model['df'],A['ss']+B['ss'])
  if 'sample'in model:
   A=model['sample'];V(uid+' unbiased variance',A['variance']*(A['n']-1),A['ss'])
  V(uid+' SE finite',S.Integer(S.N(model['se']).is_finite),1)
  verified+=['sampling model, degrees of freedom and finite positive SE']
 assert len(fields)<=12
 VARIANTS[n,j,v]=dict(prompt=prompt,fields=fields,solution=solution.replace(r'\n\n','\n\n'),hint=hint)
 FRESH_LEDGER.append(dict(id=uid,verified=verified or['Reviewed design, parameter and assumptions']))
def sample_text(A):
 return rf'$n={A["n"]},\ \bar x={tex(A["mean"])},\ s^2={tex(A["variance"])}$'
def independent_text(A,B):
 return rf'Group A has $n_A={A["n"]},\ \bar x={tex(A["mean"])},\ s_A^2={tex(A["variance"])}$; group B has $n_B={B["n"]},\ \bar y={tex(B["mean"])},\ s_B^2={tex(B["variance"])}$.'
for v in [0,1]:
 # Sampling estimates, probabilities and reverse summaries.
 values=[[6,8,7,9,10],[12,15,13,16,14,14]][v];A=data(values);m=one(A)
 fresh(1,1,v,'An independent random sample gives '+', '.join(map(str,values))+'. Find the mean, unbiased variance and estimated SE.',[N('mean','Mean estimate',A['mean']),N('variance','Unbiased variance',A['variance']),N('se','Estimated SE',m['se'])],details(m),'Correct the sum of squares before dividing by one less than the sample size.',m,[('mean from total',sum(values)/Q(len(values)),A['mean'])])
 mu,sd,n,cut=[(60,12,36,63),(75,10,25,79)][v];z=Q(cut-mu)*S.sqrt(n)/sd;prob=sf(1-phi(str(S.N(z,30))))
 fresh(1,2,v,rf'Independent observations come from $N({mu},{sd**2})$. For a sample of {n}, find the variance of its mean and $P(\bar X>{cut})$.',[N('variance','Variance of sample mean',Q(sd*sd,n)),N('z','Standardised boundary',z),Pr('probability','Upper-tail probability',prob)],rf'The sampling mean is normal with mean {mu} and variance ${tex(Q(sd*sd,n))}$. Its SD is ${tex(sd/S.sqrt(n))}$, giving $z={tex(z)}$. The upper area is $1-\Phi({fmt(z)})={fmt(prob)}$.','Divide the individual variance by n, and take its square root before standardising.',facts=[('sampling variance',Q(sd*sd,n),Q(4)if v==0 else Q(4))])
 n,mean,variance=[(8,12,4),(10,15,6)][v];total=n*mean;squares=(n-1)*variance+n*mean**2
 fresh(1,3,v,rf'A sample has $n={n}$, mean {mean} and unbiased variance {variance}. Recover $\sum x$ and $\sum x^2$.',[E('total','Sum of observations',total),E('squares','Sum of squared observations',squares)],rf'Use $\sum x=n\bar x={total}$. The corrected sum is $(n-1)s^2={tex((n-1)*variance)}$. Adding back $n\bar x^2$ gives $\sum x^2={squares}$.','Reverse the unbiased-variance formula; the correction term is the square of the total divided by n.',facts=[('recovered variance',(Q(squares)-Q(total*total,n))/(n-1),variance)])
 # Hypotheses, p-value decisions and inverse significance.
 null,obs,sd,n=[(20,'19.2',2,25),(40,'38.9',3,36)][v];m=normal(stat(n,obs,sd*sd),known=True)
 fresh(2,1,v,rf'A normal population has known SD {sd}. A random sample of {n} has mean {obs}. Test at 5% whether the population mean is below {null}.',test_fields(m,null,'left'),test_solution(m,null,'left'),'Choose the lower tail from the claim before looking at the signed statistic.',m)
 z=q(['1.92','2.31'][v]);p=sf(2*(1-phi(str(z))))
 fresh(2,2,v,rf'A two-tailed normal test gives $z={tex(z)}$. Calculate its p-value and decide at 1% and 5%.',[NormalP('p','Two-sided p-value',z),decision(False,'one','Decision at 1%'),decision(float(p)<.05,'five','Decision at 5%')],rf'By symmetry $p=2\{{1-\Phi({tex(z)})\}}={fmt(p)}$. Compare this with 0.01 and 0.05: '+('reject at 5% but not at 1%.'if float(p)<.05 else'do not reject at either level.')+rf'','Both tails count; compare the single resulting p-value with each significance level.',facts=[('positive p-value',S.Integer(0<float(p)<1),1)])
 z=q(['1.64','2.05'][v]);p=sf(1-phi(str(z)))
 fresh(2,3,v,rf'An upper-tailed normal test gives $z={tex(z)}$. Find the lower significance boundary in percent and state which levels reject, using strict rejection.',[NormalP('boundary','Significance boundary in percent',z,1,True),MC('region','Rejection levels','Strictly above the boundary, up to 100%.','At or below the boundary.','Only when the percentage equals the boundary.')],rf'The p-value is $1-\Phi({tex(z)})={fmt(p)}$. Reject when $\alpha>p$, so the significance percentage must exceed ${fmt(100*p)}$.','Use one upper tail and convert its area into percent.',facts=[('percentage conversion',100*p,100*p)])
 # One-sample t: raw, summary/nonzero null, threshold.
 values=[[12,14,13,15,16,14],[23,25,24,26,22,27,25,24]][v];null=[12,23][v];m=one(data(values))
 fresh(3,1,v,'Independent normal measurements with unknown variance are '+', '.join(map(str,values))+rf'. Test for a mean above {null} at 5%.',test_fields(m,null,'right'),test_solution(m,null,'right'),'Treat the population variance as unknown and use the sample degrees of freedom.',m)
 A=stat([7,10][v],['18.5','27.4'][v],[4,9][v]);null=[20,29][v];m=one(A)
 fresh(3,2,v,'An independent normal sample of unknown variance has '+sample_text(A)+rf'. Test at 5% for a mean below {null}.',test_fields(m,null,'left'),test_solution(m,null,'left'),'Keep the signed observed difference and use the negative critical boundary.',m)
 n,mu,sd=[(9,30,3),(16,50,4)][v];m=one(stat(n,mu,sd*sd));c=tcrit('.95',n-1);bound=mu+sf(c)*m['se']
 fresh(3,3,v,rf'For a normal sample of size {n}, hold the sample SD fixed at {sd}. Find the boundary sample mean for an upper 5% test of $\mu={mu}$ and state which side rejects.',[N('boundary','Boundary sample mean',bound),MC('region','Reject for means','Strictly above the boundary.','Strictly below the boundary.','Inside the interval up to the boundary.')],rf'The SE is ${tex(m["se"])}$ and there are {n-1} degrees of freedom. Solve $\frac{{\bar x-{mu}}}{{{tex(m["se"])}}}>t_{{0.95,{n-1}}}$. Thus $\bar x>{fmt(bound)}$ approximately.','Keep the variance fixed and undo the standardisation using the appropriate t quantile.',m)
 # Pooled variance: raw data, supplied SDs and a missing contribution.
 AA=[[8,10,9,11,12],[15,17,14,16,18,16]][v];BB=[[9,12,10,11,13,11],[14,18,16,19,17]][v];m=pool(data(AA),data(BB))
 fresh(4,1,v,'Independent normal groups have a common unknown variance. A: '+', '.join(map(str,AA))+'. B: '+', '.join(map(str,BB))+'. Find the pooled variance and degrees of freedom.',[N('pooled','Pooled variance',m['variance']),E('df','Degrees of freedom',m['df'])],details(m)+' The combined degrees of freedom are '+str(m['df'])+'.','Centre the groups separately and combine their corrected within-group sums.',m)
 n1,n2,s1,s2=[(6,10,2,3),(8,12,3,4)][v];m=pool(stat(n1,0,s1*s1),stat(n2,0,s2*s2))
 fresh(4,2,v,rf'Independent normal groups share an unknown variance. Their sizes are {n1} and {n2}, and their sample SDs are {s1} and {s2}. Find the pooled variance and pooled SD.',[N('variance','Pooled variance',m['variance']),N('sd','Pooled standard deviation',S.sqrt(m['variance']))],details(m)+rf' Take a square root only at the end: $s_p={tex(S.sqrt(m["variance"]))}$.','The weights multiply squared SDs, not SDs.',m)
 n1,n2,v1,v2=[(5,9,4,9),(7,11,3,6)][v];pooled=Q((n1-1)*v1+(n2-1)*v2,n1+n2-2)
 fresh(4,3,v,rf'Two independent normal samples of sizes {n1} and {n2} share a variance. Their pooled estimate is ${tex(pooled)}$ and the first sample variance is {v1}. Recover the second variance.',[N('variance','Second sample variance',v2)],rf'Rearrange $${tex(pooled)}=\frac{{{n1-1}({v1})+{n2-1}s_B^2}}{{{n1+n2-2}}}.$$ Hence $s_B^2={v2}$. Check that the pooled value lies between the two estimates.','Undo the degrees-of-freedom weighted average.',facts=[('weighted recovery',Q((n1-1)*v1+(n2-1)*v2,n1+n2-2),pooled)])
 # Independent t tests: upper, two-tailed and nonzero contrasts.
 A,B=[(stat(7,20,4),stat(9,16,9)),(stat(8,31,9),stat(10,29,16))][v];m=pool(A,B)
 fresh(5,1,v,'Independent normal groups share an unknown variance. '+independent_text(A,B)+' Test whether A has the greater mean at 5%.',test_fields(m,0,'right'),test_solution(m,0,'right'),'Use the common-variance estimate and the upper tail in the stated A minus B order.',m)
 A,B=[(stat(6,12,4),stat(8,14,9)),(stat(9,41,9),stat(7,45,4))][v];m=pool(A,B)
 fresh(5,2,v,'Independent normal groups have a common unknown variance. '+independent_text(A,B)+' Test for a difference at 5%.',test_fields(m,0,'two'),test_solution(m,0,'two'),'The observed sign does not change this two-sided alternative.',m)
 A,B=[(stat(8,25,4),stat(10,21,4)),(stat(6,33,9),stat(9,30,9))][v];m=pool(A,B)
 fresh(5,3,v,'Independent normal groups share an unknown variance. '+independent_text(A,B)+' Test at 5% whether A exceeds B in population mean by more than 2.',test_fields(m,2,'right'),test_solution(m,2,'right'),'Subtract the hypothesised difference 2 before dividing by the pooled SE.',m)
 # Paired tests: retain zero/negative changes and use cross-products.
 before=[[20,22,18,25,24,21],[30,28,35,31,27,33,29,32]][v];gains=[[2,1,3,0,-1,2],[1,3,2,0,4,-1,2,3]][v];after=[a+b for a,b in zip(before,gains)];m=one(data(gains),True)
 prompt='The same units are measured before and after training. Independently sampled pairs have normal population differences.\n\n| Before | After |\n|---|---|\n'+'\n'.join(f'| {a} | {b} |'for a,b in zip(before,after))+'\n\nUsing after minus before, test at 5% for a mean increase.'
 fresh(6,1,v,prompt,test_fields(m,0,'right'),'The signed differences are '+', '.join(map(str,gains))+'.\n\n'+test_solution(m,0,'right'),'Each row is one independent sampling unit; keep both the zero and negative differences.',m)
 A=stat([8,10][v],[3,'2.4'][v],[4,9][v]);null=[1,2][v];m=one(A,True)
 fresh(6,2,v,'Independent paired gains have a normal population distribution. Their summaries are '+sample_text(A)+rf'. Test at 5% whether the population mean gain exceeds {null}.',test_fields(m,null,'right'),test_solution(m,null,'right'),'This is a one-sample test on differences with a nonzero null mean.',m)
 before=list(range([10,20][v],[10,20][v]+[6,7][v]));gains=[[1,0,2,1,-1,3],[2,1,0,3,2,-1,1]][v];after=[a+b for a,b in zip(before,gains)];n=len(before);sx=sum(before);sy=sum(after);sxx=sum(a*a for a in before);syy=sum(a*a for a in after);sxy=sum(a*b for a,b in zip(before,after));m=one(data(gains),True)
 fresh(6,3,v,rf'For {n} independent pairs with normal differences, $\sum x={sx}$, $\sum y={sy}$, $\sum x^2={sxx}$, $\sum y^2={syy}$ and $\sum xy={sxy}$. Test for a nonzero mean change Y minus X at 5%.',test_fields(m,0,'two'),rf'First obtain $\sum d={sy}-{sx}={sum(gains)}$ and $\sum d^2={syy}+{sxx}-2({sxy})={sum(a*a for a in gains)}$.'+'\n\n'+test_solution(m,0,'two'),'Use the cross-product to recover the squared signed differences before calculating their variance.',m,[('difference sum',sy-sx,sum(gains)),('squared differences',syy+sxx-2*sxy,sum(a*a for a in gains))])
 # Normal tests: known populations, large separate variances, inverse significance.
 A,B=[(stat(9,53,9),stat(16,50,16)),(stat(16,21,4),stat(9,20,9))][v];m=normal(A,B,True)
 fresh(7,1,v,'Independent samples are drawn from normal populations. '+independent_text(A,B).replace('s_A^2','\\sigma_A^2').replace('s_B^2','\\sigma_B^2')+' The displayed variances are known population values. Test at 5% whether A has the greater mean.',test_fields(m,0,'right'),test_solution(m,0,'right'),'Known population variances make the reference normal even at these sample sizes.',m)
 A,B=[(stat(49,18,25),stat(64,20,36)),(stat(81,'32.5',36),stat(100,33,49))][v];m=normal(A,B)
 fresh(7,2,v,'Independent sufficiently large random samples have finite population variances and the following unbiased estimates. '+independent_text(A,B)+' Test at 5% whether the mean for A is smaller.',test_fields(m,0,'left'),test_solution(m,0,'left'),'Use both separate variance estimates in the SE; do not pool merely because both samples are large.',m)
 A,B=[(stat(60,'40.8',9),stat(80,40,16)),(stat(100,24,16),stat(64,23,9))][v];m=normal(A,B);z=m['estimate']/m['se'];p=sf(2*(1-phi(str(S.N(abs(z),30)))))
 fresh(7,3,v,'For independent large random samples, '+independent_text(A,B)+' A two-tailed test of equal means is performed at k%. Find the p-value and non-rejection boundary for k.',[N('statistic','Normal statistic',z),NormalP('p','Two-sided p-value',z),NormalP('boundary','Upper non-rejection boundary in percent',z,2,True),MC('region','Non-rejection condition','0 < k <= the boundary under strict rejection.','k is strictly above the boundary.','Only k = 5.')],details(m)+rf' The statistic is $z={fmt(z)}$ and $p=2\{{1-\Phi(|z|)\}}={fmt(p)}$. Non-rejection is $0<k\le {fmt(100*p)}$, with k measured in percent.','Compute the two-tailed area before converting it to a significance percentage.',m)
 # Single-mean intervals: small normal sample, known variance and large-sample CLT.
 values=[[8,10,9,12,11,10],[22,25,24,23,26,24,25]][v];m=one(data(values))
 fresh(8,1,v,'An independent normal sample of unknown variance is '+', '.join(map(str,values))+'. Find the 95% confidence interval for the population mean.',interval_fields(m,.95),interval_solution(m,.95),'Estimate the unbiased variance, then use the central t quantile and the sample SE.',m)
 A=stat([25,36][v],[44,62][v],[9,16][v]);m=normal(A,known=True)
 fresh(8,2,v,rf'A normal population has known variance {A["variance"]}. A random sample of size {A["n"]} has mean {A["mean"]}. Find a 90% interval for its population mean.',interval_fields(m,.9),interval_solution(m,.9),'A central 90% normal interval uses cumulative probability 0.95.',m)
 A=stat([64,100][v],[120,87][v],[36,25][v]);confidence=[.99,.95][v];m=normal(A)
 fresh(8,3,v,'A sufficiently large independent random sample from a finite-variance population has '+sample_text(A)+rf'. Use a normal approximation to find a {100*confidence:g}% interval for the population mean and identify what it estimates.',interval_fields(m,confidence)+[MC('meaning','Interval interpretation','A repeated-sampling procedure for estimating the fixed population mean.','The range containing the stated proportion of individual observations.','Proof that the population mean equals the midpoint.')],interval_solution(m,confidence),'A confidence interval concerns the parameter, while the sample SD describes individual observations.',m)
 # Mean-contrast intervals, preserving order.
 A,B=[(stat(6,31,4),stat(8,28,9)),(stat(10,48,9),stat(12,45,16))][v];m=pool(A,B)
 fresh(9,1,v,'Independent normal populations have a common unknown variance. '+independent_text(A,B)+' Find the 95% confidence interval for A minus B.',interval_fields(m,.95),interval_solution(m,.95),'Pool the within-group variance and keep the requested contrast at the centre.',m)
 gains=[[2,1,4,0,3,2,-1,5],[-1,2,0,3,1,4,2]][v];confidence=[.9,.95][v];m=one(data(gains),True)
 fresh(9,2,v,'Independent matched differences from a normal population are '+', '.join(map(str,gains))+rf'. Find the {100*confidence:g}% confidence interval for their population mean.',interval_fields(m,confidence),interval_solution(m,confidence),'A paired interval is an interval for one sample of signed differences.',m)
 A,B=[(stat(9,14,4),stat(16,12,9)),(stat(16,31,9),stat(25,28,16))][v];m=normal(A,B,True);lo,hi,c=interval(m,.9)
 fresh(9,3,v,'Independent normal populations have known variances. '+independent_text(A,B).replace('s_A^2','\\sigma_A^2').replace('s_B^2','\\sigma_B^2')+' Find a 90% interval for A minus B and then the interval for B minus A.',interval_fields(m,.9)+[N('reverse_lower','Reversed lower endpoint',-hi),N('reverse_upper','Reversed upper endpoint',-lo)],interval_solution(m,.9)+rf' Negating and swapping the limits gives the reverse interval $({fmt(-hi)},{fmt(-lo)})$.','Reverse a contrast by negating both endpoints and reversing their order.',m)
 # Reverse confidence calculations use the actual printed rounded endpoints.
 centre,se0=[(30,Q(4,5)),(50,Q(6,5))][v];c0=zcrit('.95');L=q(format(float(centre-sf(c0)*se0),'.4f'));U=q(format(float(centre+sf(c0)*se0),'.4f'));se=(U-L)/(2*sf(c0));m=normal(stat(1,centre,se**2),known=True);lo,hi,c=interval(m,.99)
 fresh(10,1,v,rf'A normal-based 90% interval is $({tex(L)},{tex(U)})$. Recover its standard error, then construct the 99% interval from the same sample. Treat the given endpoints as rounded.',[N('centre','Midpoint',centre),N('se','Recovered standard error',se),N('lower','New lower limit',lo),N('upper','New upper limit',hi)],rf'The midpoint is {centre} and the margin is ${tex((U-L)/2)}$. Divide by $z_{{0.95}}$ to recover $\mathrm{{SE}}\approx {fmt(se)}$. Keep that SE and midpoint; use $z_{{0.995}}\approx {float(c):.3f}$. The new limits are $({fmt(lo)},{fmt(hi)})$.','Confidence changes the multiplier, not the point estimate or SE.',facts=[('midpoint',(L+U)/2,centre)])
 n,centre,svar=[(9,12,9),(12,27,4)][v];se0=S.sqrt(Q(svar,n));L=q(format(float(centre-sf(tcrit('.975',n-1))*se0),'.5f'));U=q(format(float(centre+sf(tcrit('.975',n-1))*se0),'.5f'));se=(U-L)/(2*sf(tcrit('.975',n-1)));variance=n*se**2;m=one(stat(n,centre,variance));lo,hi,c=interval(m,.9)
 fresh(10,2,v,rf'A 95% t interval from {n} independent normal observations is $({tex(L)},{tex(U)})$. Recover the sample mean and unbiased variance, then find a 90% interval.',[N('mean','Recovered sample mean',centre),N('variance','Recovered unbiased variance',variance),N('lower','90% lower limit',lo),N('upper','90% upper limit',hi)],rf'The midpoint gives $\bar x={centre}$. There are {n-1} degrees of freedom, so $\mathrm{{SE}}=\frac{{{tex((U-L)/2)}}}{{t_{{0.975,{n-1}}}}}\approx {fmt(se)}$. Recover $s^2={n}\mathrm{{SE}}^2\approx {fmt(variance)}$. Using the new central multiplier $t_{{0.95,{n-1}}}$ gives $({fmt(lo)},{fmt(hi)})$. Rounded input endpoints make the recovered summaries approximate.','Use the old multiplier to recover SE before applying the new confidence level.',m,[('midpoint',(L+U)/2,centre)])
 sd,confidence,width=[(6,.95,Q(5,2)),(4,.99,2)][v];c=zcrit((1+mp.mpf(str(confidence)))/2);minimum=int(mp.ceil((2*c*sd/mp.mpf(str(width)))**2))
 fresh(10,3,v,rf'A normal population has known SD {sd}. Find the least sample size for a {100*confidence:g}% confidence interval of total width at most ${tex(width)}$.',[E('n','Least sample size',minimum)],rf'Total width is twice the margin. Solve $$2z_{{{fmt((1+confidence)/2)}}}\frac{{{sd}}}{{\sqrt n}}\le {tex(width)}.$$ This gives $n\ge {fmt((2*c*sd/mp.mpf(str(width)))**2)}$, so the least integer is {minimum}.','Halve the total width to find the margin, and round the final sample size upwards.',facts=[('minimum satisfies width',S.Integer(2*float(c)*sd/minimum**.5<=float(width)),1),('previous size fails',S.Integer(2*float(c)*sd/(minimum-1)**.5>float(width)),1)])
 # Model choice is assessed with varied contexts, not the same answers with shifted data.
 contexts=[
  [('Eight independent normal observations, variance unknown.','One-sample t-test'),('Ten matched before/after differences are normal and independently sampled.','Paired t-test'),('Two small independent normal samples share an unknown variance.','Pooled two-sample t-test')],
  [('Two small independent normal samples have known population variances.','Normal test (known variances)'),('Independent normal samples of sizes 7 and 11 share an unknown variance.','Pooled two-sample t-test'),('Independent random samples of sizes 60 and 70 have finite, possibly unequal variances.','Normal approximation (large samples)')]
 ][v];fields=[]
 for j,(context,method)in enumerate(contexts):
  f=method_field(method);f['key']='method_'+str(j+1);f['label']='Procedure for case '+str(j+1);fields.append(f)
 fresh(11,1,v,'Choose the appropriate procedure and justify the assumptions for each case.\n\n'+'\n'.join(f'{j+1}. {a}'for j,(a,b)in enumerate(contexts)),fields,'\n\n'.join(f'**Case {j+1}.** Use {b}. Identify the sampling units, normality or CLT basis, and whether population variances are known or assumed common.'for j,(a,b)in enumerate(contexts)),'Identify the design and variance information before looking at sample size.')
 if v==0:
  prompt='Explain why each claim is unjustified: a six-item strongly skewed sample automatically permits t; two close sample variances prove equality; choosing the best improvers gives representative inference.'
  fs=[MC('normal','Small skewed sample','Normality is not automatically justified.','Every sample of six is approximately normal.'),MC('variance','Close sample variances','They do not prove equality of population variances.','They prove the common-variance assumption.'),MC('selection','Selected best improvers','The sampling design is biased.','A small p-value removes the bias.')]
  sol='A small skewed sample does not automatically meet the normal-population model. Realised sample variances are estimates, not proof of population equality. Selecting the largest improvers invalidates general population inference even if the arithmetic is correct.'
 else:
  prompt='Assess three valid model choices: a paired t-test on normal independent differences; a pooled t-test assuming common unknown population variance; a normal test for small independent normal samples with known variances.'
  fs=[MC('normal','Paired normality requirement','Normal differences are the relevant population assumption.','Both original marginal populations must have equal variance.'),MC('variance','Pooled model requirement','The population variances are assumed common.','The sample estimates must be identical.'),MC('selection','Known-variance reference','The normal reference is exact under the stated normal sampling assumptions.','Small sample size always requires t.')]
  sol='For paired t the normal sample consists of differences. The pooled model assumes a common population variance without requiring identical estimates. Known variances and independent normal sampling means give an exact normal contrast even for small samples.'
 fresh(11,2,v,prompt,fs,sol,'Separate sampling-design assumptions, population assumptions and the meaning of an estimate.')
 n=[7,9][v];definition=['before minus after','after minus before'][v];alternative='right'if v==0 else'left';m=one(stat(n,0,1),True)
 fresh(11,3,v,rf'A treatment is intended to reduce a measurement. There are {n} independently sampled pairs with normal differences. Define d as {definition}. Choose the population hypotheses, degrees of freedom and correct tail for a reduction.',[hypotheses(m,0,alternative),E('df','Degrees of freedom',n-1),MC('tail','Should observed data determine the tail?','No: use the claim and the signed-difference definition.','Yes: switch to whichever side contains the observed statistic.')],rf'A reduction makes {definition} '+('positive'if v==0 else'negative')+rf'. Thus the population alternative is $\mu_d'+('>0'if v==0 else'<0')+rf'$, with null $\mu_d=0$. Use {n-1} degrees of freedom and retain this direction even if the observed statistic points the other way.','Determine the sign of a reduction under the specified definition before selecting a tail.',m)
 # Mixed problems link a test, interval and interpretation.
 gains=[[1,2,0,3,-1,2,4],[3,2,4,1,0,5,2,3]][v];m=one(data(gains),True);lo,hi,c=interval(m,.95)
 fresh(12,1,v,'Independent paired gains are '+', '.join(map(str,gains))+'. Assume normal population differences. Test for a positive mean at 5%, find a 95% interval, and assess a mean of 1 with the corresponding two-sided test.',test_fields(m,0,'right')+interval_fields(m,.95,False)[-2:]+[decision(bool(lo>1 or hi<1),'claim','Two-sided 5% decision for mean 1')],test_solution(m,0,'right')+'\n\n'+interval_solution(m,.95)+'\n\nFor the matching two-sided test of 1, '+('reject because 1 lies outside the interval.'if lo>1 or hi<1 else'do not reject because 1 lies inside the interval.'),'The one-tailed 5% test and the central 95% interval have different critical magnitudes.',m)
 A,B=[(stat(7,28,4),stat(9,25,9)),(stat(8,46,16),stat(10,44,9))][v];m=pool(A,B)
 fresh(12,2,v,'Independent normal populations share an unknown variance. '+independent_text(A,B)+' Test at 5% whether A has the higher mean, then construct the matching 90% interval for A minus B.',test_fields(m,0,'right')+interval_fields(m,.9,False)[-2:],test_solution(m,0,'right')+'\n\n'+interval_solution(m,.9),'The matching one-sided 5% and central 90% procedures use the same positive multiplier.',m)
 A,B=[(stat(50,'13.6',16),stat(64,'12.2',25)),(stat(81,35,25),stat(100,33,36))][v];m=normal(A,B);z=m['estimate']/m['se'];p=sf(2*(1-phi(str(S.N(abs(z),30)))))
 fresh(12,3,v,'Independent sufficiently large random samples have finite population variances and these estimates. '+independent_text(A,B)+' Test for a difference at 5%, give a 95% interval and find the upper non-rejection significance boundary in percent.',test_fields(m,0,'two')+interval_fields(m,.95,False)[-2:]+[NormalP('p','Two-sided p-value',z),NormalP('alpha','Non-rejection boundary in percent',z,2,True)],test_solution(m,0,'two')+'\n\n'+interval_solution(m,.95)+rf'\n\nThe two-tailed p-value is ${fmt(p)}$, so with strict rejection the non-rejection significance percentages satisfy $0<k\le {fmt(100*p)}$.','Keep separate variance estimates and distinguish a confidence percentage from a significance percentage.',m)

KEYS=['sampling','hypotheses','one_sample','pooling','pooled','paired','normal','intervals','differences','interval_problems','choose_test','mixed']
IDS=['stats_inference_'+k for k in KEYS]
DESCRIPTIONS=[
'Understand sample means, unbiased estimates, standard errors and the central limit theorem before inference in Cambridge 9231 Further Statistics.',
'Choose population hypotheses, one or two tails and critical regions. Interpret normal-test p-values and conclusions without claiming proof of equality.',
'Use Student t for a small independent normal sample with unknown variance. Select degrees of freedom, critical values and contextual conclusions.',
'Pool within-group sums of squares with degrees-of-freedom weights. Recover missing sample variances and distinguish independent from paired designs.',
'Compare independent normal means with a common unknown variance. Use pooled t tests, unequal sample sizes and nonzero hypothesised differences.',
'Use signed matched differences for paired t tests. Retain zero changes, use cross-products and justify the normal-difference assumption.',
'Test independent mean differences with known variances or a justified large-sample normal approximation using separate variance estimates.',
'Build t or normal confidence intervals for one population mean. Choose the central quantile and interpret repeated-sampling coverage correctly.',
'Construct confidence intervals for independent or paired mean differences. Preserve contrast order and relate reference values to two-sided tests.',
'Recover sample summaries from confidence intervals, change confidence levels, find sample sizes and link matching intervals and tests.',
'Choose statistical procedures from design and assumptions. Distinguish known, common and separate variances and evaluate unjustified inference.',
'Combine statistical test selection, hypotheses, estimates, confidence intervals and reverse calculations in original Cambridge 9231 practice.']
assert all(len(d)<=160 for d in DESCRIPTIONS)
HEADINGS=[
('What changes from sample to sample?','Am I using a population variance, sample variance or standard error?'),
('What population claim am I testing?','Which tail and probability match the alternative?'),
('Why does estimating variance lead to t?','Have I selected the right row and cumulative column?'),
('What information should be pooled?','Have I combined within-group variation with the correct weights?'),
('Which contrast and null difference are being tested?','Do the independent common-variance assumptions apply?'),
('What is one independent sampling unit?','Have I kept the signs and all matched differences?'),
('Are variances known or separately estimated?','Is the normal reference exact or an approximation?'),
('What does this confidence procedure estimate?','Which central multiplier matches the sample?'),
('Am I estimating the requested mean contrast?','How do pairing and contrast order change the interval?'),
('What can the interval reveal about its sample?','Which quantity changes when confidence changes?'),
('Which design and assumptions decide the method?','Does the conclusion follow from the investigation?'),
('Can I choose the method without a title clue?','Do all calculations and conclusions fit the same model?')]
STOP_HINTS=[
'The SE divides by the square root of sample size; multiplying size by four multiplies that divisor by two.',
'The alternative sets the rejection direction before observing the statistic.',
'Eight observations give seven degrees of freedom; a two-tailed 5% test uses cumulative probability 0.975.',
'A pooled variance is a positive weighted average of the two unbiased estimates.',
'Independent common-variance samples lose one degree of freedom for each estimated mean.',
'A zero is a valid signed difference; retain it in the number of independent pairs.',
'Known or separately estimated variance terms need not be equal for the normal contrast procedure.',
'The interval concerns a fixed population mean, not a stated fraction of individual observations.',
'One pair supplies one difference; a paired interval is a one-sample interval for those differences.',
'The same point estimate and SE stay fixed, while greater confidence requires a larger multiplier.',
'Close observed sample variances do not establish equality of the two population variances.',
'Identify the experimental units and population parameter before choosing a formula.']
TERMS=[
[('Population parameter',r'A fixed population quantity such as $\mu$ or $\sigma^2$.'),('Sample statistic','A quantity that changes as a new sample is taken.'),('Unbiased estimate','An estimator whose expectation equals the target parameter.'),('Standard error','The SD of an estimator, distinguished from the SD of individual observations.'),('Central limit theorem','A normal approximation for an average under suitable independent finite-variance sampling.')],
[('Null hypothesis','The specified population equality used to calculate the test reference.'),('Alternative hypothesis','The population change or difference being investigated.'),('Significance level','The rejection probability under a true null in the specified continuous model.'),('p-value','Under the null, the probability of evidence at least as extreme in the stated direction or directions.'),('Critical region','Statistic values that lead to rejection.')],
[('Student t','A symmetric reference distribution accounting for estimated normal-population variance.'),('Degrees of freedom','The independent deviation information left after estimating the mean.'),('Cumulative quantile',r'$t_{p,\nu}$ has cumulative probability p in its degrees-of-freedom row.'),('Normality assumption','The exact small-sample reference requires a normal population.'),('Signed statistic','The estimate minus its null value, divided by its estimated SE.')],
[('Within-group sum of squares','Squared deviations measured around that group own mean.'),('Pooled variance','The combined estimate of a common unknown population variance.'),('Weight',r'Each sample contributes $n-1$ degrees of freedom.'),('Common variance','An assumption about the two populations, not equality of their realised estimates.'),('Pooled SD','The positive square root of the pooled variance.')],
[('Independent samples','Sampling one group does not determine the observations in the other.'),('Mean contrast',r'A specified difference such as $\mu_A-\mu_B$.'),('Null difference','The proposed population difference, which need not be zero.'),('Pooled SE','The common-variance estimate scaled for both sample sizes.'),('Contextual conclusion','An evidence statement about the actual population claim at the stated level.')],
[('Matched pair','Two linked observations from one experimental unit or valid match.'),('Signed difference','A consistently ordered change; negative and zero changes are retained.'),('Independent pairs','The experimental sampling units are independent of each other.'),('Normal differences','The distributional assumption for the exact paired t procedure.'),('Cross-product','The sum of paired products used to recover the squared-difference sum.')],
[('Known variance','A specified population variance, rather than an estimate from the current sample.'),('Separate variance estimates','Each independent mean retains its own estimated variance term.'),('Exact normal reference','Valid when the independent means are normal and their variances known.'),('Normal approximation','A reference justified by sufficiently large independent finite-variance sampling.'),('Significance boundary','The p-value separating rejection levels from non-rejection levels.')],
[('Confidence interval','An interval estimate for a fixed unknown population parameter.'),('Confidence level','The repeated-sampling coverage of the stated procedure.'),('Point estimate','The sample value at the interval centre.'),('Margin of error','The positive critical magnitude multiplied by the standard error.'),('Central interval','An interval with equal probability in both reference tails.')],
[('Contrast order','The population difference requested by the problem.'),('Paired interval','A one-sample interval for signed matched differences.'),('Pooled t interval','An interval for independent normal means with common unknown variance.'),('Reversed contrast','Negate both limits and reverse their order.'),('Reference value','A proposed parameter value checked against the corresponding central interval.')],
[('Midpoint','The point estimate recovered by averaging the interval endpoints.'),('Half-width','The margin of error, half the total interval width.'),('Recovered SE','The old margin divided by its original confidence multiplier.'),('Matching test','A test using the same reference and SE, with the corresponding tail convention.'),('Minimum sample size','The least whole sample count satisfying a required margin inequality.')],
[('Sampling design','How observations are collected and whether they are independent or matched.'),('Model assumption','A condition needed to justify a statistical reference distribution.'),('Selection bias','A sampling mechanism that favours particular outcomes.'),('Practical importance','The useful size or cost of an effect, distinct from statistical evidence.'),('Population conclusion','An inference justified only under the investigation assumptions.')],
[('Method selection','Choose from the parameter, design and variance information before calculating.'),('Linked evidence','A statistic, interval and contextual conclusion from one consistent model.'),('Inverse calculation','Recover an unknown summary or threshold by reversing an inference formula.'),('Non-rejection','Insufficient evidence for the alternative, rather than proof of exact equality.'),('Rounding discipline','Keep working values unrounded; equivalent printed-table final rounding is accepted.')]]
METHODS=[
'Define the population and estimator. Calculate the sample mean, corrected squared-deviation sum and unbiased variance. Divide the SD by the square root of sample size for the SE; justify any normal approximation.',
'Define the population parameter and hypotheses before viewing the observed sign. Allocate the significance probability to one or two tails, calculate the statistic or p-value and conclude in context.',
'Check independent normal sampling and unknown population variance. Calculate the unbiased estimate and SE, use one fewer degrees of freedom than observations and select the cumulative table probability from the alternative.',
'Centre each independent sample at its own mean. Add the within-group corrected sums, divide by the combined degrees of freedom and take a square root only if a pooled SD is requested.',
'Fix the population contrast and null difference. Pool under the common-variance model, calculate the SE for independent means, standardise the observed contrast and compare with the correct t quantile.',
'Define one signed difference per independent pair. Retain all signs and zeroes. Estimate the mean and variance of those differences, apply a one-sample t procedure and interpret the chosen difference direction.',
'Check whether the mean sampling distributions are normal exactly or approximately. Add the separate variance terms for the contrast SE, subtract the null difference and use the appropriate normal tail or tails.',
'Identify the point estimate, correct SE and reference distribution. Use the central confidence quantile and state both limits with parameter and units. Interpret coverage as a property of the repeated-sampling procedure.',
'Define the contrast and design. Use a pooled, separate-variance or paired SE as appropriate, select the central multiplier and form the limits around the requested estimate. Reverse the limits correctly for the opposite contrast.',
'Recover midpoint and half-width. Divide by the old multiplier before changing confidence. Recover variance from sample size where needed, and solve a margin inequality before rounding sample size upwards.',
'Start with one mean, independent groups or matched differences. Check random sampling, population conditions and variance information. Choose a justified method and distinguish evidence, practical importance and causation.',
'Plan every part before calculating. State assumptions and population hypotheses, recover estimates, use one consistent contrast, calculate the statistic or interval and communicate its contextual implication.']
REVISION=[
r'''## Estimates and standard errors
For n independent observations,
$$\bar x=\frac{\sum x}{n},\quad s^2=\frac{\sum x^2-\frac{(\sum x)^2}{n}}{n-1},\quad \widehat{\mathrm{SE}}=\frac{s}{\sqrt n}.$$
The variance of an average is $\frac{\sigma^2}{n}$; its mean remains $\mu$. A normal population gives an exactly normal mean. A suitable independent large sample with finite variance permits a CLT approximation; there is no universal sample-size cutoff.
**Illustration.** The curves show the same population mean with samples of size 1, 4 and 16. Increasing n by four halves the SE.
**Check.** Distinguish population SD, sample SD and standard error.''',
r'''## Decide the tail before observing the sign
Define a population parameter. State an equality under $H_0$ and the investigated direction under $H_1$. Calculate the statistic under the null and compare it with the specified tail.
**Example shown below.** Normal packet masses have known SD 2. With 25 independent observations and mean 49.1, test below 50:
$$\mathrm{SE}=0.4,\quad z=\frac{49.1-50}{0.4}=-2.25<-1.645.$$
The statistic is below the negative 5% cutoff. Reject: there is evidence that the population mean is below 50.
**Check.** A p-value assumes the null; it is not the probability the null is true.''',
r'''## Small normal sample, unknown variance
$$t=\frac{\bar x-\mu_0}{\frac{s}{\sqrt n}},\qquad \nu=n-1.$$
A one-tailed test uses $t_{1-\alpha,\nu}$; a two-tailed test uses $t_{1-\frac\alpha2,\nu}$. A left tail has a negative cutoff.
**Example shown below.** Eight normal measurements give $\bar x=19.6$ and $s^2=0.06$. Against a mean of 20,
$$t=\frac{-0.4}{\sqrt{\frac{0.06}{8}}}=-4.62.$$
With 7 df, the left 5% cutoff is -1.895; reject in favour of a lower population mean.
**Check.** Small size alone does not justify normality.''',
r'''## Pool within-group variation
For independent normal populations with a common unknown variance,
$$s_p^2=\frac{(n_A-1)s_A^2+(n_B-1)s_B^2}{n_A+n_B-2}.$$
Use corrected within-group sums, not deviations about one combined mean. Square supplied SDs before pooling.
**Example shown below.** Sample sizes 6 and 16 with variances 4 and 12 give weights 5 and 15:
$$s_p^2=\frac{5(4)+15(12)}{20}=10.$$
The estimate lies between the component estimates.
**Check.** Equality is a population assumption, not a requirement that the two observed estimates coincide.''',
r'''## Independent means with common unknown variance
For the stated contrast $\Delta=\mu_A-\mu_B$,
$$t=\frac{(\bar x-\bar y)-\delta_0}{s_p\sqrt{\frac1{n_A}+\frac1{n_B}}},\quad \nu=n_A+n_B-2.$$
**Example shown below.** The two independent score groups have sizes 6 and 7, means 18.5 and 15.5714, and pooled variance 3.20130. The SE is 0.995429 and $t=2.94202$ for equal means. With 11 df the upper 5% cutoff is 1.796: reject in favour of a higher mean for A.
**Check.** A nonzero null difference must also be subtracted. Independent groups are not matched merely because their sizes are equal.''',
r'''## One difference per independent pair
Define the direction before calculating. Keep negative and zero differences.
$$t=\frac{\bar d-d_0}{\frac{s_d}{\sqrt n}},\qquad \nu=n-1.$$
Assume normal population differences and independent random pairs. Equal variances of the original columns are not needed.
**Example shown below.** The eight training gains sum to 23 and their squares to 107. Thus $\bar d=2.875$, $s_d^2=\frac{327}{56}$ and $t=3.36514$. The upper 5% cutoff is 1.895, giving evidence of a positive mean gain.
**Check.** Marginal summaries alone do not determine the variance of paired differences.''',
r'''## Known variances or a justified normal approximation
For independent means,
$$\mathrm{SE}=\sqrt{\frac{\sigma_A^2}{n_A}+\frac{\sigma_B^2}{n_B}},\quad z=\frac{(\bar x-\bar y)-\delta_0}{\mathrm{SE}}.$$
Use known population variances for an exact normal reference; for suitable large samples use separate unbiased estimates and the CLT. Equal population variances are not required.
**Example shown below.** Sizes 64 and 50, means 42.8 and 45.5, and variances 36 and 49 give SE 1.24197 and $z=-2.17396$. Reject in the lower 5% tail.
**Check.** Variances add even though the mean contrast subtracts.''',
r'''## A confidence interval estimates a parameter
$$\bar x\pm c\,\mathrm{SE}.$$
For a small independent normal sample with unknown variance, $c=t_{1-\frac\alpha2,n-1}$. For a normal known-variance or justified large-sample procedure, use the normal quantile.
**Example shown below.** Seven normal observations give mean 12.7143, variance 0.908095 and SE 0.360178. Use 6 df and $t_{0.975,6}=2.447$. The 95% interval is approximately (11.833, 13.5956).
**Check.** The confidence level describes repeated-sampling coverage of the fixed population mean, not the proportion of individual observations in this interval.''',
r'''## Build an interval for the actual contrast
$$(\bar x-\bar y)\pm c\,\mathrm{SE}$$
for independent groups; use $\bar d\pm c\,\frac{s_d}{\sqrt n}$ for paired differences. Keep the requested contrast order.
**Example shown below.** Common-variance normal samples have sizes 8 and 10, means 24 and 21.5, and variances 4 and 9. Pooling gives $s_p^2=6.8125$, SE 1.23807 and 16 df. The 95% interval is approximately (-0.124587, 5.12459), including zero: insufficient two-sided 5% evidence of a difference.
**Check.** To reverse a contrast, negate both endpoints and reverse their order.''',
r'''## Recover, then change the multiplier
$$\widehat\theta=\frac{L+U}{2},\quad M=\frac{U-L}{2},\quad \mathrm{SE}=\frac{M}{c_{\mathrm{old}}}.$$
Keep the same centre and SE when changing confidence.
**Example shown below.** A normal procedure centred at 8.5 with SE 0.9 has a 90% interval approximately (7.0196, 9.9804). Using the 99% normal multiplier widens it to approximately (6.18175, 10.8182).
For known population SD, require $n\ge\left(\frac{c\sigma}{M}\right)^2$ and round upwards.
**Check.** A central interval matches a two-sided test; a one-tailed test needs the correct direction and confidence level.''',
r'''## Choose from design and assumptions
**One small normal sample, variance unknown:** one-sample t.

**Independent matched differences, normal:** paired t.

**Two small independent normal samples, common unknown variance:** pooled t.

**Known variances and normal means:** normal reference.

**Suitable large independent samples, finite variances:** separate-variance normal approximation.
The illustration distinguishes unlinked independent groups from matched observations. One pair supplies one difference.
**Check.** Equal sample sizes do not create pairing. Close variance estimates do not prove a common population variance. Statistical significance does not establish practical importance or causation.''',
r'''## One model across all linked parts
Define the population parameter, design and assumptions first. State the null and alternative; calculate estimates and a suitable SE; choose the reference and conclude in context.
**Example shown below.** Independent normal groups of sizes 7 and 9 have means 24 and 21 and variances 12 and 7.5. Under common variance,
$$s_p^2=\frac{66}{7},\quad \mathrm{SE}=1.54744,\quad t=1.93869.$$
With 14 df, the upper 5% cutoff is 1.761. The matching central 90% interval is approximately (0.274485, 5.72551), supporting a positive difference.
**Check.** Non-rejection is insufficient evidence, not proof of equality.''']
FIGURES=['sampling_means','normal_observed_left','t_lower_diameter','pooling_weights','pooled_raw','paired_training','large_normal_left','ci_one_raw','ci_pooled_contrast','ci_confidence_widths','sampling_design','mixed_pooled_interval']
for i,stem in enumerate(FIGURES):REVISION[i]+='\n\n'+next('![Revision illustration]('+row['source']+')'for row in MANIFEST['illustrations']if Path(row['source']).stem==stem)
bridge=r'Lessons 1 and 2 recap the necessary 9709 Statistics 2 foundations. Recall independent sampling, normal probabilities, means, variances and conditional reasoning. Population hypotheses refer to parameters, not observed sample statistics. Keep working precision; unless exact values or another precision are requested, final results accept 3 significant figures or consistent MF19-table rounding.'
PARSED[0]['main']='### Before you begin\n\n'+bridge+'\n\n'+PARSED[0]['main']
PARSED[-1]['main']+='\n\n### Chapter formula reference\n\n'+text.split('## Revision Sheet',1)[1].split('## Teacher solutions',1)[0]
REVISION_CHECKS=[
'Use $n-1$ for the unbiased variance, then divide the sample SD by the square root of n for the estimated SE. State whether the sampling mean is normal exactly or approximately.',
'Define a population parameter and choose the alternative before calculating. Allocate $\\alpha$ to the correct tail or tails, and distinguish non-rejection from proof of equality.',
'Check normal independent observations, unknown population variance, $n-1$ degrees of freedom and the correct signed cutoff. The statistic uses the estimated SE, not the sample SD.',
'Correct each group about its own sample mean. Weight the unbiased estimates by $n_A-1$ and $n_B-1$; divide by their sum. The pooled estimate lies between the two component estimates.',
'State the contrast order and null difference. Use common population variance, pooled SE and $n_A+n_B-2$ degrees of freedom; conclude about the population difference.',
'Keep one signed difference per independent pair, including zeroes. Check normal differences, use $n-1$ degrees of freedom and interpret the chosen difference direction.',
'Add the separate variance terms for independent means. Distinguish known population variances from large-sample estimates and justify the normal reference before interpreting the tail.',
'Check the point estimate, SE, central critical probability and both confidence limits. The confidence level describes repeated-sampling coverage, not a probability distribution for the fixed mean.',
'Choose paired or independent sampling first. Use the SE for that design and preserve the requested contrast order; negate and reverse both bounds for the opposite contrast.',
'Recover midpoint and half-width from the printed endpoints, then divide by the old multiplier. Change confidence with the same SE; round a required minimum sample size upwards.',
'Identify the experimental units, pairing and variance information before selecting a test. Check normality or an appropriate approximation; statistical significance does not remove selection bias.',
'Use one consistent model across test, interval and inverse parts. Check the parameter, design, assumptions, contrast, estimates, reference and contextual conclusion.'
]
CONFIG=dict(preservePreamble=True,preserveInsetTail=True,name='inference',edition='v1',prefix='fs-inference-v1',code='FS-INF-V2',title='Inferential statistics',courseKey='maths4u-9231-statistics',source=SOURCE,base=BASE,parsed=PARSED,cells=CELLS,stops=STOPS,variants=VARIANTS,checks=CHECKS,hints=STOP_HINTS,hint=hint,images=IMAGES,workedParser=worked_review,ids=IDS,keys=KEYS,descriptions=DESCRIPTIONS,headings=HEADINGS,terms=TERMS,revision=REVISION,revisionChecks=REVISION_CHECKS,mistakes=[[STOP_HINTS[i],'The null hypothesis concerns a population parameter, not the sample mean.','A correct statistic alone does not establish a complete test or interval.']for i in range(12)],prerequisites=[bridge]+['Use the preceding sampling and inference methods. Preserved mixed authored examination tasks may require later confidence-interval methods in this chapter.']*11,methods=METHODS)

if __name__=='__main__':
 assert(len(PARSED),len(CELLS),len(VARIANTS),len(STOPS))==(12,102,72,12)
 from verify_fs_inference_owner import verify_source
 source_report=verify_source(globals())
 report=build(CONFIG);report.update(independentFreshChecks=FRESH_LEDGER,sourceErrata=ERRATA,diagrams=MANIFEST['illustrations'],**source_report)
 study=json.loads((OUT/'inference-study-v1.json').read_text(encoding='utf8'));writejson('inference-study-v1.json',compact(study))
 writejson('inference-learning-v1-verification.json',report)
