import test from "node:test";
import assert from "node:assert/strict";
import {renderContent}from "../src/lib/content";
import map from "../content/original/9231-fp2/hyperbolic-math-display-v2.json";
test("reviewed hyperbolic quotients display as real mathematical fractions without altering stored answer descriptors",()=>{
 for(const [source,tex]of Object.entries(map)){const rendered=renderContent("\\("+source+"\\)");assert(!rendered.includes("katex-error"),source);assert(rendered.includes("<mfrac>"),source);assert(rendered.includes(tex.replace(/&/g,"&amp;")),source);}
 const code=renderContent("<p>Type 1/2 in the answer field.</p>");assert(code.includes("Type 1/2"));
});
