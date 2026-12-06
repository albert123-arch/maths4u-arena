import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync}from"node:fs";
import {renderContent}from"../src/lib/content";
test("reviewed owner FP2 graph panels survive rendering while private, external and unreviewed paths remain blocked",()=>{
 const manifest=JSON.parse(readFileSync("content/original/9231-fp2/hyperbolic-owner-verification-v2.json","utf8"));
 const paths=manifest.illustrations.flatMap((r:{files:{src:string}[]})=>r.files.map(f=>f.src));
 for(const path of paths)assert(renderContent('<p><img src="'+path+'" alt="Reviewed hyperbolic graph"></p>').includes('<img'),path);
 for(const path of["https://example.com/private.svg","/assets/study/9231/unknown/figure.svg","/assets/study/9231/fp2-hyperbolic-v2/../private.svg","/assets/study/9231/fp2-hyperbolic-v2/test.svg?token=1","/exam-archive/files/secret.svg"])assert(!renderContent('<img src="'+path+'" alt="Rejected">').includes("<img"),path);
});
