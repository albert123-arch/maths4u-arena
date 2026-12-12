import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import examples from "../content/original/0862/stage7-worked-geometry.json";
import { studyLayout } from "../src/lib/authored-study";
import { validatePackageSvg } from "../src/lib/content-package-svg";

test("all forty Stage 7 chapter three worked examples show figures before the solution steps", () => {
  let total = 0;
  let added = 0;
  for (const [lesson, entries] of Object.entries(examples)) {
    const before = studyLayout(lesson, "1.1.2")!;
    const after = studyLayout(lesson, "1.1.3")!;
    assert.equal(after.examples.length, before.examples.length);
    assert.equal(after.examples.length, entries.length);
    for (const [index, example] of after.examples.entries()) {
      total++;
      assert.match(example.question, /<img\b/);
      assert.equal(example.title, before.examples[index].title);
      assert.deepEqual(example.steps, before.examples[index].steps);
      if (!entries[index]) {
        assert.equal(example.question, before.examples[index].question);
        continue;
      }
      added++;
      assert(!before.examples[index].question.includes("/worked-geometry-"));
      const asset = entries[index]!.match(/src="(\/assets\/study\/0862\/stage-7\/worked-geometry-[^"]+)" alt="[^"]+" width="(\d+)" height="(\d+)"/)!;
      validatePackageSvg(readFileSync("public" + asset[1]), Number(asset[2]), Number(asset[3]));
    }
  }
  assert.equal(total, 40);
  assert.equal(added, 34);
  const logo = studyLayout("lower-0862-s7-polygons-symmetry", "1.1.3")!.examples[4];
  assert.match(logo.question, /4 equal sectors/);
  assert.match(logo.question, /polygons-symmetry-5.svg/);
});
