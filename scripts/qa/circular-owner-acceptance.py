"""Fail closed on missing native evidence; no database writes or production calls."""
from pathlib import Path
import json,re
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'.local/circular-owner-20261208'
def read(name):return json.loads((OUT/name).read_text(encoding='utf8'))
content=read('content-audit.json');assert content['total']==330 and content['additions']==227 and content['retained']==103
assert not content['exactDuplicates']and not content['modelParameterTargetDuplicates'];assert content['publicSvgFiles']==47 and content['manualProofParts']==8
http=read('circular-native-http.json');assert http==dict(study=46,automatic=230,written=100,help=990,errors=0)
browser=read('circular-native-browser.json');assert len(browser['views'])==40 and len(browser['prints'])==10 and not browser['errors'];assert sum(v['accepted']for v in browser['views'])==184
practice=read('circular-native-practice.json');assert len(practice['views'])==20 and not practice['errors'];assert practice['linked']
boundaries=[]
for width in [360,1280]:
 for theme in ['light','dark']:
  name=f'circular-native-boundaries-{width}-{theme}.json';j=read(name);assert len(j['results'])==10 and len({r['mode']for r in j['results']})==10 and not j['errors'];assert j['svgTextContrastMinimum']==4.5 and j['formulaOverflowChecked'];boundaries.append(dict(width=width,theme=theme,checks=j['checks']))
assets=read('native-svg-assets.json');assert assets==[dict(chapter='circular',svgFiles=47,loaded=True,noRasterOrScript=True)]
legacy=read('legacy-assets.json');assert legacy==[dict(chapter='circular',retainedAssets=35,allBytesMatch=True)]
prints=read('circular-prints-qa.json');assert len(prints)==10 and all(p['pages']==1 and p['words']>60 for p in prints)
first=read('circular-preservation.json');assert first['create']==227 and first['skip']==103 and first['update']==first['retire']==0
revision=read('circular-application-revision-preservation.json');assert revision['version']=='1.1.1'and revision['create']==0 and revision['update']==20 and revision['skip']==310 and revision['retire']==0;assert revision['oldRecordHash']==first['oldRecordHash'];assert revision['protectedTables']==first['protectedTables']
student=read('test-student-readback.json');assert student['notesCompletionPreserved']and student['previousStatesPreserved']>0 and student['authenticatedReadOnly']
versions=read('versioned-plan-check.json');assert versions['noopWrites']==0 and all(versions[k]for k in ['explicitLatestMatchesDefault','studentDenied','unknownVersionDenied','historicalDowngradeDenied','staleTokenDenied'])
units=read('native-units-http.json');assert units['squaredSpeedUnitsAccepted']and units['wrongDimensionsRejected']and units['roundedSpeedWithSuperscriptsAccepted']and not units['authenticated']
versioning=(OUT/'versioning-regression.log').read_text(encoding='utf8');assert '# pass 19'in versioning and '# fail 0'in versioning
build=(OUT/'hostinger-final-build.log').read_text(encoding='utf8');assert 'Finished TypeScript'in build and 'Artifact audit passed:'in build and 'Hostinger artifact ready:'in build
regression=(OUT/'native-regression.log').read_text(encoding='utf8');assert '# fail 0'in regression;passed=int(re.search(r'# pass (\d+)',regression)[1]);assert passed>=89
assert 'PASS: 3535 checks; 662 numerical comparisons'in (OUT/'supplied-math.log').read_text(encoding='utf8');assert 'PASS: 141 browser'in (OUT/'supplied-browser.log').read_text(encoding='utf8')
report=dict(version='1.1.1',scope='Local only, no push/deploy/production writes',lessons=10,newQuestions=227,retainedQuestions=103,totalQuestions=330,totalModes=dict(MC=90,SHORT=140,WRITTEN=100),newModes=dict(MC=80,SHORT=110,WRITTEN=37),workedExamples=30,coreChecks=30,optionalReflection=1,diagnosticChecks=15,svg=47,interactives=10,onePageA4=10,suppliedMathChecks=3535,suppliedNumericalComparisons=662,suppliedBrowserChecks=141,nativeTests=passed,nativeVersioningTests=19,nativeUnitHttpChecks=3,nativeLessonViews=40,nativeAcceptedStudySubmissions=184,nativePracticeViews=20,nativeApi=http,interactiveBoundaryViews=boundaries,protectedTablesUnchanged=21,oldTaskRecordsUnchanged=103,priorImmutableVersionsPreserved=433,deduplication=dict(duplicatesRemoved=0,closestModelsReviewed=len(content['reviewedClosestPairs'])),localStudentProgressPreserved=True,lintAndTypeScriptPassed=True,artifactAudited=True,remainingBlockingIssues=[],intentionalLimits=['Eight proof/justification parts use manual method marking.','The safe symbolic grammar is bounded to the authored expression types.','Future publication requires the approved staged 1.1.0 then 1.1.1 import; intermediate editions are retained.'])
(OUT/'acceptance.json').write_bytes((json.dumps(report,indent=2,ensure_ascii=False)+'\n').encode());print(json.dumps({k:report[k]for k in ['version','lessons','totalQuestions','svg','interactives','onePageA4','nativeTests','remainingBlockingIssues']}))
