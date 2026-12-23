import test from "node:test";
import assert from "node:assert/strict";
import {takingSamplesDeck as deck} from "../src/lib/public-s7-taking-samples-deck";
import {checkLesson} from "./public-lesson-checks";
import {dieCounts,drawSample,monthCounts,pages,sampleTime} from "../src/lib/public-s7-taking-samples-tools";

test("Stage 7 taking a sample and improving a survey design",()=>{
  checkLesson(deck,[
    "All 48 Stage 7 learners","The order favours volunteers from one class","Shuffle all 48 names and take the first 12",[16,32],"One preferred activity",[60,50,10],[100,45],"Non-members still have no chance of selection","Their yes proportions usually vary less",
    "Use less than 30, then 30 to 60 inclusive",[30,5],[9,17],"Sample from a list of all school events","Tally the twelve named months",[3,2,2],[4,5,1],[1,2],
    "How satisfied were you with the performance?","No response","Randomly select ticket numbers from both performances",[20,12,60],
    "Random pages from throughout the story with a fixed rule for choosing lines","One complete line",[30,60,30],"The choice of page can affect the estimate",[6,12,9],[8,8.5,6],"Choose lines from several ordinary chapters as well",
    [12,2,5],[60,8,13],[5,5,5],[100,5,9],"Repeat many throws under the same conditions and record every face",
    "Sample customers across the whole lunch period",[1260,28],"Median",[8,4,21],"Check the time record and keep it if accurate",
    "Use the same question with random samples from each session","How clearly could you hear the speakers?","Seat location may affect what people hear",[60,80,20],[30,18,36],[18,30],[6,6,2,6],
    "Include learners outside the club using a full school list",[21,30],[6,4]
  ],[1,10,18,22,29,34,39,46],[1,3,4,6,7,9,10,12,14,16,17,18,20,21,22,24,26,27,29,31,32,33,34,35,37,38,39,41,42,44,45,46,47,48],11);
});

test("Sample draws keep people distinct and include all 48 on a census",()=>{
  for(let i=1;i<=30;i++){
    const {chosen,yes,classes}=drawSample([48,1,i]);
    assert.equal(new Set(chosen).size,48);
    assert.equal(yes,24);
    assert.equal(classes,4);
    assert.deepEqual(drawSample([6,1,i]).chosen,chosen.slice(0,6));
  }
  assert.equal(drawSample([8,0,1]).yes,8);
  assert.deepEqual(monthCounts(24),[2,3,1,4,1,2,1,1,5,2,1,1]);
});

test("Pages wrap, die experiments are separate and the time plan uses complete replies",()=>{
  assert.equal(pages([3,2]).median,8.5);
  assert.deepEqual(pages([4,3]).rows,[3,0,1]);
  assert.deepEqual(dieCounts.map(row=>row.reduce((s,n)=>s+n)),[12,60,120,600]);
  assert.deepEqual(sampleTime([20,3,55]),{usable:1020,count:18,spare:30});
  assert.equal(sampleTime([10,10,20]).count,0);
});
