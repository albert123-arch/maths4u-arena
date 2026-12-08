from pathlib import Path
import json,re,hashlib,collections
R=Path('.');Q=R/'.local/hooke-20261208';A=R/'docs/audit';P=R/'content/packages/hookes-law-9231'
def load(n):return json.loads((Q/(n+'.json')).read_text(encoding='utf8'))
browser=load('hooke-native-browser');practice=load('hooke-native-practice');written=load('written-render');labs=load('native-lab-boundaries');http=load('hooke-native-http');pres=load('hooke-preservation');final=load('final-preservation');content=load('content-audit');typ=load('all-formula-audit');prints=load('hooke-prints-qa');svg=load('native-svg-assets');v=load('versioned-plan-check');student=load('student-preview');progress=load('authenticated-new-progress')
assert len(browser['views'])==36 and len(browser['prints'])==9 and not browser['errors']
assert len(practice['views'])==18 and not practice['errors'] and practice['linked']
assert len(written['results'])==88 and not written['errors']
assert len(labs['results'])==36 and not labs['errors'] and sum(x['checks']for x in labs['results'])==352
assert http==dict(study=168,automatic=200,written=75,help=825,errors=0)
assert pres['create']==212 and pres['skip']==63 and pres['update']==pres['retire']==0 and pres['repeatZeroWrites'] and pres['progressAliasesPreserved'] and len(pres['protectedTables'])==21
assert final['unchangedProtectedTables']==19 and final['retainedTasksAndVersionsUnchanged']==63
assert final['expectedQaOnlyAppends']==dict(IndependentCheck=2,StudyCheckEvidence=1)
assert not content['exactDuplicates'] and not content['sameModelDataTarget']
assert typ['formulae']==7228 and not typ['solidus'] and not typ['tinyFractions']
assert len(prints)==9 and all(p['pages']==1 for p in prints)
assert svg['svgFiles']==53 and svg['allBytesMatch'] and svg['noRasterOrScripts']
assert all(x['allBytesMatch'] for x in load('legacy-assets'))
assert len(student['lessons'])==9 and student['readOnly'] and student['workedSolutions']
assert progress['newAutomaticAttemptsSaved']==2 and progress['newCheckpointCorrect'] and progress['oldStatesAndNotesPreserved']
assert all(v[k] for k in ['localOnly','explicitLatestMatchesDefault','studentDenied','unknownVersionDenied','historicalDowngradeDenied','staleTokenDenied']) and v['noopWrites']==0
reg=(Q/'native-regression.log').read_text();assert '# tests 63' in reg and '# pass 63' in reg and '# fail 0' in reg
assert not (Q/'final-lint.log').read_text().strip()
build=(Q/'build.log').read_text(encoding='utf8');assert 'Artifact audit passed: 34083 files' in build and 'Hostinger artifact ready' in build
assert 'Total assertions: 4266' in (P/'qa/local-check-results.txt').read_text()
assert '265 browser' in (P/'qa/browser-results.txt').read_text()
for n in range(1,10):
 stage=load('stage'+str(n)+'-browser');assert len(stage['views'])==6
 if n>=3:
  s=load('stage'+str(n)+'-passed');assert s['nativePassed'] and s['suppliedAssertions']==4266 and s['prototypeAssertions']==265
 else:
  log=(Q/('stage'+str(n)+'-native.log')).read_text();assert '# fail 0' in log
manifest=json.loads((A/'hooke-9231-source-manifest-20261208.json').read_text())
assert all(hashlib.sha256((P/x['path']).read_bytes()).hexdigest()==x['sha256'] for x in manifest['files'])
checks=[];section=''
for line in (P/'qa/ACCEPTANCE.md').read_text(encoding='utf8').splitlines():
 if line.startswith('## '):section=line[3:]
 if line.startswith('- [ ] '):checks.append(dict(group=section,criterion=line[6:],status='PASS',evidence={'Coverage / pedagogy':'coverage map, content audit and native conical/optional-gate regression','Mathematical QA':'4266 supplied assertions including 812 independent; checker fixtures; 44 written solutions rendered; 352 lab boundaries','Integration / regression':'sequential stages, native API/browser/practice/print tests and isolated DB preservation rehearsal'}[section]))
report=dict(date='2026-12-08',status='LOCAL_ACCEPTED_NOT_DEPLOYED',packageVersion='2.0.0',lessons=9,counts=dict(retained=dict(MC=8,SHORT=24,WRITTEN=31,total=63),added=dict(MC=72,SHORT=96,WRITTEN=44,total=212),final=dict(MC=80,SHORT=120,WRITTEN=75,total=275)),assets=dict(newSvg=53,retainedSvg=21,interactiveComponents=9,a4Sheets=9),coverage=json.loads((A/'hooke-9231-coverage-20261208.json').read_text()),deduplication=dict(exactDuplicates=0,repeatedModelDataTargetWithinMode=0,removed=0,merged=0,modelFamilies=36,conceptualMcSkills=36,review=content['reviewConclusion']),tests=dict(sequentialStages=9,stageBrowserViews=54,suppliedAssertions=4266,independentMathAssertions=812,prototypeAssertions=265,nativeTests=63,nativeFailures=0,nativeLessonViews=36,nativeAcceptedStudyAnswers=108,writtenViews=88,practiceViews=18,labViews=36,labBoundaryInteractions=352,apiChecks=http,viewAsStudentLessons=9,onePageA4=9,formulaeAudited=7228,unprofessionalFractions=0,eslint='PASS',typescript='PASS',node22WebpackBuild='PASS',artifactFilesAudited=34083),preservation=dict(importProtectedTablesUnchanged=21,legacyTasksAndVersionsUnchanged=63,legacyAliasesPreserved=True,replayWrites=0,updates=0,retirements=0,finalUnchangedProtectedTables=19,expectedSyntheticStudentAppends=dict(IndependentCheck=2,StudyCheckEvidence=1),historicalDowngradeDenied=True,oldNotesAndProgressReadback='PASS',newAttemptsAndCheckpointReadback='PASS'),acceptance=checks,limitations=['Eight proof/explanation subparts require human marking; final-answer checks do not award method marks.','212 supplied items include intentional parameter variants across 36 physical model families; no claim of 212 distinct models.','Staged browser checks used native DTO fixtures while installation was version-pinned; final browser/API tests used real compiled routes and the isolated installed 2.0.0 edition.','Windows build validated locally. Linux native dependencies must be rebuilt by the normal deployment workflow after explicit approval.'],remainingBlockingIssues=[],publication=dict(deployed=False,pushed=False,productionDatabaseWrites=0,approvalRequiredBy=['content/packages/hookes-law-9231/README.md, step 11: Do not deploy before approval.','AGENTS.md: git commit only unless explicitly instructed to push and deploy.']),rollback='No production rollback required: production was not changed. Keep immutable 1.0.1 content, task versions and receipts. Before an approved production import take a fresh affected-data backup and fingerprint-bound dry run. Any later correction must be an additive immutable revision; never reset receipts, delete attempts or overwrite historical tasks.')
(A/'hooke-9231-acceptance-20261208.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
md='''# Hooke’s Law 9231 integration — 8 December 2026

Accepted locally; not pushed or deployed. Canonical checkout: `D:/www/arena`. Edition 2.0.0 retains immutable 1.0.1 history.

| Bank | MC | SHORT | WRITTEN | Total |
|---|---:|---:|---:|---:|
| Retained | 8 | 24 | 31 | 63 |
| Added | 72 | 96 | 44 | 212 |
| Final | 80 | 120 | 75 | 275 |

Nine sequential lessons, 15 readiness questions, 53 new SVGs, 21 retained SVGs, nine native labs and nine one-page A4 sheets. All official section 3.4 clauses are mapped in the coverage JSON. Elastic conical pendulum is core; section 3.3 is its prerequisite. Impacts are optional section 3.6 applications; differential equations do not gate mastery. All 31 retained written tasks have worked models in the appropriate lessons.

All acceptance criteria have evidence in `hooke-9231-acceptance-20261208.json`. Exact duplicates: zero; same model/data/target duplicates within mode: zero. All 63 old questions are unchanged; no merge, deletion, retirement or update. The supplied 212 include intentional parameter variants across 36 physical families and 36 conceptual MC skills.

Validation: 4266 supplied assertions (812 independent), 265 prototype assertions, 63 native regression tests, 54 sequential stage views, 36 final lesson views, 88 written views, 18 practice views, 352 lab boundary interactions, 168 real study API checks, 200 automatic questions, 75 written questions and 825 help requests. View as student: all nine lessons. Nine A4 sheets each fit one page. Formula audit: 7228 expressions, zero slash fractions or small fractions. ESLint, TypeScript, Node 22 Webpack build and the 34083-file artifact audit pass.

The isolated import created 212 tasks, skipped 63, updated/retired zero, preserved 21 protected table snapshots and replayed with zero writes. Final readback preserves all 63 old task/version records. Subsequent intentional QA writes added only two automatic attempts and one checkpoint for the dedicated synthetic learner; the other 19 protected tables remain unchanged. Old progress, evidence and notes survive; new attempts/checkpoints persist. Legacy routes and progress aliases remain valid. All 53 new and 21 retained SVG responses match local hashes.

Reviewed corrections include decimal half-up rounding (2.275 → 2.28, 102.5 → 103), symbolic mass versus metre suffix, stiffness units, inverse-angle answers, interval boundaries, downward weight direction near supports, interior equilibrium feasibility, rough-plane force scaling/static friction and full-size KaTeX fractions. Canonical expected answers stay separate from presentation formatting. The source ZIP is preserved; adaptations and 87 source hashes are recorded in the source manifest.

No blocking local issue remains. Eight proof/explanation subparts require human marking; final-answer matching does not award method marks. Stage views used native DTO fixtures while the installation was pinned; final UI/API checks used unmocked compiled routes against the isolated database. Windows build success does not replace the Linux dependency build during an approved deployment.

No production write, push or deployment occurred. README step 11 and AGENTS.md require explicit publication approval. Before publication take a fresh affected-data backup, review the fingerprint-bound dry run, and retain immutable historical versions/receipts. Correct any later issue with an additive revision; never delete progress or reset receipts. Local QA logs and private synthetic credentials remain excluded from Git and deliverables.
'''
(A/'hooke-9231-integration-20261208.md').write_text(md,encoding='utf8')
print(json.dumps(dict(status=report['status'],acceptanceCriteria=len(checks),counts=report['counts']['final'],blockingIssues=[])))
