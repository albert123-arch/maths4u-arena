import test from "node:test";
import assert from "node:assert/strict";
import {collectingReviewDeck as deck} from "../src/lib/public-s7-collecting-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {sampleTime} from "../src/lib/public-s7-taking-samples-tools";

test("Stage 7 collecting data review from trial records to a sampling plan",()=>{
  checkLesson(deck,[
    [1,1],[2,3],[3,2],[2,2,2],
    "Team label|Number of successful throws|Distance of each throw","Sample comparable sessions at random from the same recent period","Under 20 and from 20 to 60 inclusive",
    "How clear were the instructions for today's throwing event?","Record it separately and report how many ratings were used",[16,3,3,10],
    "Frequent users are more likely to be included","18 interviews",[6,50,24],"Sample at random across classes|Ask one neutral question about the same week|Record missing replies",
    [3,2],[75,70,5],[10,5,26]
  ],[1,5,8,11,15],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],8);
});

test("Rating frequencies and timing are consistent with the pilot",()=>{
  const cards=deck.fullLesson,r=cards[9].seed.slice(0,5).flatMap((count,i)=>Array(count).fill(i));
  assert.equal(r.length,16);
  assert.equal((r[7]+r[8])/2,3);
  assert.equal(r.filter(n=>n>=3).length,10);
  assert.equal(sampleTime(cards[11].seed).count,18);
});
