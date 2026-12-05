import test from "node:test";import assert from "node:assert/strict";
import {splitIndependentMatrixDisplays,matrixStudyPresentation} from "../src/lib/matrix-display";
test("new owner matrix solutions separate independent displayed equations without changing any assignment",()=>{
 const a=String.raw`<p>\[A^2=\begin{pmatrix}3&4\\-4&3\end{pmatrix},\quad AB=\begin{pmatrix}6&-3\\-3&4\end{pmatrix}\]</p>`;
 const b=splitIndependentMatrixDisplays(a);assert.equal((b.match(/\\\[/g)??[]).length,2);assert(b.includes("AB="));
 assert.equal(splitIndependentMatrixDisplays(String.raw`\[A\begin{pmatrix}1&2\\3&4\end{pmatrix}=I\]`),String.raw`\[A\begin{pmatrix}1&2\\3&4\end{pmatrix}=I\]`);
 const original={html:a,fields:[{expected:a,left_zero:a}]};const copy=structuredClone(original),result=matrixStudyPresentation(original);
 assert.deepEqual(original,copy);assert.equal(result.html,b);assert.deepEqual(result.fields,copy.fields);
});
