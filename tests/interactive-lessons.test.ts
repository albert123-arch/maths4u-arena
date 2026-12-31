import test from "node:test";
import assert from "node:assert/strict";
import {books,findLessons,lessonCount,libraryChapters} from "../src/lib/interactive-lessons";
import {lowerLessons} from "../src/lib/public-lower-lessons";
import {course} from "../src/lib/public-lesson";
import {advancedBooks,advancedLessons} from "../src/lib/public-advanced-lessons";
import {additionalLessons} from "../src/lib/public-additional-lessons";

test("every published book entry has a unique contents link and its own 60-minute route",()=>{
  const chapters=libraryChapters.filter(g=>g.book.code!=="9709"&&g.book.code!=="9231");
  const lessons=chapters.flatMap(g=>g.chapter.lessons);
  assert.deepEqual(lessons,[...lowerLessons,...course,...additionalLessons].map(l=>({
    name:l.name,section:l.section,contents:l.path+"#contents",start:l.path+"#"+l.anchor+"/60"
  })));
  const all=libraryChapters.flatMap(g=>g.chapter.lessons);
  assert.equal(lessonCount,lowerLessons.length+course.length+additionalLessons.length+advancedLessons.length+2);
  for(const [paper,catalogue] of Object.entries(advancedBooks)){
    const entries=books.find(b=>b.store===catalogue.store)!.chapters.flatMap(c=>c.lessons);
    const units=advancedLessons.filter(l=>l.paper===paper);
    assert.ok(units.every(l=>l.programme===catalogue.code&&l.path.startsWith("/lessons/"+l.programme+"/"+paper+"/")));
    assert.equal(entries.length,units.length+(paper==="p1"||paper==="s1"?1:0));
    assert.equal(new Set(entries.map(l=>l.section)).size,entries.length);
    for(const u of units)assert.deepEqual(entries.find(e=>e.section===u.section),{
      section:u.section,name:u.name,contents:u.path+"#contents",start:u.path+"#show/60"
    });
  }
  assert.equal(new Set(all.map(l=>l.start)).size,lessonCount);
  assert.equal(new Set(all.map(l=>l.contents)).size,lessonCount);
  assert.equal(new Set(libraryChapters.map(c=>c.hash)).size,libraryChapters.length);
  assert.ok(libraryChapters.every(({chapter})=>chapter.title&&chapter.lessons.length>0));
  assert.ok(all.every(l=>!l.start.includes("/presentations")&&!l.contents.includes("/presentations")));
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
