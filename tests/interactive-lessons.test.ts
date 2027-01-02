import test from "node:test";
import assert from "node:assert/strict";
import {books,findLessons,lessonCount,libraryChapters,resumeLesson} from "../src/lib/interactive-lessons";
import {lowerLessons} from "../src/lib/public-lower-lessons";
import {course,lessonReader} from "../src/lib/public-lesson";
import {advancedBooks,advancedLessons,sharedPure2} from "../src/lib/public-advanced-lessons";
import {inPure2,lessonBook} from "../src/lib/public-lesson";
import {p3ModulusGraphsDeck} from "../src/lib/public-p3-modulus-graphs-deck";
import {p3RootAccuracyDeck} from "../src/lib/public-p3-root-accuracy-deck";
import {additionalLessons} from "../src/lib/public-additional-lessons";

test("9709 P2 and P3 share the cubic proof with each residual rounded once",()=>{
  const p2=inPure2(p3RootAccuracyDeck),q=p2.fullLesson[6];
  assert.notEqual(p2,p3RootAccuracyDeck);
  assert.equal(q,p3RootAccuracyDeck.fullLesson[6]);
  assert.equal(q.answer,"1.379");
  for(const x of [1.3785,1.3795]){
    const value=(x**3+x-4).toFixed(8);
    assert.ok(q.steps[0].includes("~"+value+"~"));
  }
});

test("every published book entry has a unique contents link and its own 60-minute route",()=>{
  const chapters=libraryChapters.filter(g=>g.book.code!=="9709"&&g.book.code!=="9231");
  const lessons=chapters.flatMap(g=>g.chapter.lessons);
  assert.deepEqual(lessons,[...lowerLessons,...course,...additionalLessons].map(l=>({
    name:l.name,section:l.section,contents:l.path+"#contents",start:l.path+"#"+l.anchor+"/60",practice:lessonReader(l)+"#practice"
  })));
  const all=libraryChapters.flatMap(g=>g.chapter.lessons);
  assert.equal(lessonCount,lowerLessons.length+course.length+additionalLessons.length+advancedLessons.length+2);
  for(const [paper,catalogue] of Object.entries(advancedBooks)){
    const entries=books.find(b=>b.store===catalogue.store)!.chapters.flatMap(c=>c.lessons);
    const units=advancedLessons.filter(l=>l.paper===paper);
    assert.ok(units.every(l=>l.programme===catalogue.code&&l.path.startsWith("/lessons/"+l.programme+"/"+paper+"/")));
    const shared=paper==="p2"?sharedPure2.length:0;
    assert.equal(entries.length,units.length+shared+(paper==="p1"||paper==="s1"?1:0));
    assert.equal(new Set(entries.map(l=>l.section)).size,entries.length);
    for(const u of units)assert.deepEqual(entries.find(e=>e.section===u.section),{
      section:u.section,name:u.name,contents:u.path+"#contents",start:u.path+"#show/60",practice:lessonReader(u)+"#practice"
    });
  }
  assert.equal(all.length,lessonCount+sharedPure2.length);
  assert.equal(new Set(all.map(l=>l.start)).size,all.length);
  assert.equal(new Set(all.map(l=>l.contents)).size,all.length);
  assert.equal(new Set(all.map(l=>l.sourcePath?l.sourcePath+"#contents":l.contents)).size,lessonCount);
  assert.equal(new Set(all.map(l=>l.sourcePath?l.sourcePath+"#show/60":l.start)).size,lessonCount);
  assert.equal(new Set(libraryChapters.map(c=>c.hash)).size,libraryChapters.length);
  assert.ok(libraryChapters.every(({chapter})=>chapter.title&&chapter.lessons.length>0));
  assert.ok(all.every(l=>!l.start.includes("/presentations")&&!l.contents.includes("/presentations")));
});

test("Pure 2 positions share one source and remain searchable by either paper",()=>{
  const p2=books.find(b=>b.store==="9709.p2")!.chapters.flatMap(c=>c.lessons);
  assert.equal(new Set(sharedPure2.map(e=>e.id)).size,sharedPure2.length);
  for(const e of sharedPure2){
    const source=advancedLessons.find(l=>l.path===e.sourcePath)!;
    assert.equal(source.id,e.id);
    assert.equal(source.paper,"p3");
    assert.equal(source.topic,e.topic);
    assert.equal(e.path,source.path+"?book=9709.p2");
    assert.deepEqual(p2.find(l=>l.section===e.section),{
      name:e.name,section:e.section,sourcePath:e.sourcePath,contents:e.path+"#contents",start:e.path+"#show/60",practice:lessonReader(source)+"#practice"
    });
    const search=(query:string,store?:string)=>findLessons(query,store).flatMap(g=>g.lessons.map(l=>l.start));
    const original=source.path+"#show/60",shared=e.path+"#show/60";
    assert.deepEqual(search("9709 P2 "+e.section,"9709.p3"),[shared]);
    assert.deepEqual(search("9709 P3 "+source.section,"9709.p2"),[original]);
    for(const store of [undefined,"9709.p2","9709.p3"]){
      assert.deepEqual(search(e.name,store).filter(h=>h===original||h===shared),[store==="9709.p2"?shared:original]);
    }
  }
  const d=inPure2(p3ModulusGraphsDeck);
  assert.equal(lessonBook(d).store,"9709.p2");
  assert.equal(lessonBook(p3ModulusGraphsDeck).store,"9709.p3");
  for(const key of ["reader","id","fullLesson","examples","hour","intro","groups"] as const){
    assert.equal(d[key],p3ModulusGraphsDeck[key]);
  }
  assert("paper" in p3ModulusGraphsDeck);
  const unlisted={...p3ModulusGraphsDeck,id:"unlisted"};
  assert.equal(inPure2(unlisted),unlisted);
});

test("the index keeps introductions, reviews, projects and the two public 9709 formats",()=>{
  const first=(hash:string)=>libraryChapters.find(c=>c.hash===hash)!.chapter.lessons[0];
  assert.equal(first("#0862.s9/3").section,"3.0");
  assert.equal(first("#0580/1").start,"/lessons/0580#different-types-of-numbers/60");
  assert.equal(first("#0606/2").start,"/lessons/0606#show/60");
  assert.equal(first("#9709.p1/1").start,"/courses/maths4u-9709-p1/topics/orig_quadratics_factorisation#present-roots-product");
  assert.equal(first("#9709.p3/1").start,"/lessons/9709/p3/modulus-and-its-graph#show/60");
  assert.equal(findLessons("9709 P3 1.1")[0].lessons[0].name,"Modulus and its graph");
  assert.equal(first("#9709.m1/1").start,"/lessons/9709/m1/force-diagrams#show/60");
  assert.equal(findLessons("9709 M1 1.1")[0].lessons[0].name,"Force diagrams, models and Newton's third law");
  assert.equal(first("#9709.s1/8").start,"/courses/maths4u-9709-s1/topics/orig_9709_s1_norm_normal_areas#present-area-notation");
  assert.equal(first("#9231.fp1/6").start,"/lessons/9231/fp1/vector-fundamentals#show/60");
  assert.equal(findLessons("9231 FP1 6.1")[0].lessons[0].name,"Vector fundamentals and scalar product");
  assert.equal(first("#9231.fp2/1").start,"/lessons/9231/fp2/exponential-definitions#show/60");
  assert.equal(findLessons("9231 FP2 1.1")[0].lessons[0].name,"Exponential definitions and exact values");
  assert.equal(first("#9231.fs/1").start,"/lessons/9231/fs/probability-density#show/60");
  assert.equal(findLessons("9231 FS 1.1")[0].lessons[0].name,"Continuous random variables and probability density");
  assert.equal(first("#9231.fm/6").start,"/lessons/9231/fm/restitution-and-direct-impacts#show/60");
  assert.equal(findLessons("9231 FM 6.1")[0].lessons[0].name,"Momentum, Restitution and Direct Impacts");
  assert.equal(books.filter(b=>b.code==="0862").length,3);
  assert.equal(findLessons("stage 7 1.P")[0].lessons[0].section,"1.P");
  assert.equal(findLessons("0862 30.R")[0].lessons[0].name,"Section 3 review");
  assert.equal(findLessons("  9709 NORMAL   areas ")[0].book.store,"9709.s1");
  assert.equal(findLessons("missing-lesson-xyz").length,0);
});

test("search distinguishes the stage from the course code and the exact section from a suffix",()=>{
  for(const stage of [7,8,9]){
    const matches=findLessons("0862 Stage   "+stage).flatMap(g=>g.lessons.map(l=>l.contents));
    assert.deepEqual(matches,lowerLessons.filter(l=>l.stage===stage).map(l=>l.path+"#contents"));
  }
  assert.equal(findLessons("stage7 1.1").length,1);
  assert.deepEqual(findLessons("0580 1.1").flatMap(g=>g.lessons.map(l=>l.section)),["1.1"]);
});

test("classroom directions narrow the book, paper, chapter and section without matching FP1 as P1",()=>{
  for(const query of ["Year 7 symmetry","Stage7 sym","Grade 7 8.1","Y7 chapter 8","Yr 7 Ch. 08","Year 7 симметрия"]){
    const results=findLessons(query);
    assert.deepEqual(results.map(g=>g.hash),["#0862.s7/8"]);
    assert.equal(results[0].lessons[0].section,"8.1");
    assert.equal(results[0].lessons[0].practice,"/courses/maths4u-0862-stage-7/topics/lower-0862-s7-polygons-symmetry#practice");
  }
  for(const paper of ["p1","p2","p3","m1","s1","s2","fp1","fp2","fm","fs"]){
    const matches=findLessons(paper);
    assert.ok(matches.length);
    assert.ok(matches.every(g=>g.book.store.endsWith("."+paper)));
  }
  assert.equal(findLessons("1.1","9231.fp2")[0].book.store,"9231.fp2");
  assert.equal(findLessons("1.1","0862.s7",true).length,1);
  assert.deepEqual(findLessons("FP2","0862.s7",true),[]);
  assert.equal(findLessons("Add Maths 2.1")[0].book.code,"0606");
  assert.equal(findLessons("Further maths FP1 6.1")[0].book.code,"9231");
  assert.deepEqual(findLessons("Year 7 8").map(group=>group.hash),["#0862.s7/8"]);
  assert.equal(findLessons("Year 8 0.01")[0].lessons[0].section,"3.1");
});

test("every listed lesson is discoverable independently by title and by its full book reference",()=>{
  for(const {book,chapter} of libraryChapters)for(const l of chapter.lessons){
    const paper=book.code==="0862"?book.title:book.store.includes(".")?book.label:"";
    const ref=[book.code,paper,l.section].join(" ");
    const results=findLessons(ref).flatMap(g=>g.lessons.map(item=>item.contents));
    assert.deepEqual(results,[l.contents],ref);
    assert.ok(findLessons(l.name,book.store).some(g=>g.lessons.includes(l)),l.name);
  }
});

test("topic practice and return links use only the published catalogue and keep shared P2 positions",()=>{
  for(const {book,chapter} of libraryChapters)for(const l of chapter.lessons){
    assert.match(l.practice,/^\/(?:courses\/maths4u-[\w-]+\/topics\/[\w-]+|lessons\/9709\/(?:p2|s2)\/[\w-]+\/read)#practice$/);
    if(l.start.includes("#present-")){
      assert.equal(l.practice,l.contents.split("#")[0]+"#practice");
      continue;
    }
    for(const mode of ["60","full"]){
      const next=resumeLesson(book,l.section+"/"+mode+"/2");
      assert.equal(next?.href,l.start.replace(/60$/,mode)+"/2");
      assert.equal(next?.hash,"#"+book.store+"/"+chapter.number);
    }
  }
  for(const value of ["","1.1/full/0","1.1/60/5?x","//external","1.1/60/1#bad","9999.11/60/4"]){
    assert.equal(resumeLesson(books[0],value),undefined);
  }
});
