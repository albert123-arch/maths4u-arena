import test from 'node:test';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import path from 'node:path';

test('all integrated circular motion explorations: real React SSR, unique IDs, labelled controls and valid SVG markers',async()=>{
 assert(!readFileSync('src/components/circular-explorer.tsx','utf8').includes("from'@/lib/content'"));
 const result=await build({stdin:{contents:`
 import {renderToStaticMarkup} from 'react-dom/server';
 import {parseDocument} from 'htmlparser2';import {findAll} from 'domutils';
 import Circular,{circularModes} from './src/components/circular-explorer';
 import assert from 'node:assert/strict';
 const items=[[Circular,circularModes]];
 function verify(raw,label){const doc=parseDocument(raw),nodes=findAll(n=>!!n.attribs,doc.children),ids=nodes.filter(n=>n.attribs.id).map(n=>n.attribs.id);assert.equal(new Set(ids).size,ids.length,label+' duplicate IDs');assert(!raw.includes('katex-error'),label);assert(raw.includes('class="katex"'),label+' missing typeset formulas');for(const node of nodes){for(const key of ['for','aria-labelledby','aria-describedby'])for(const id of (node.attribs[key]??'').split(/\\s+/).filter(Boolean))assert(ids.includes(id),label+' missing '+key+' '+id);if(node.attribs['marker-end']){const m=/url\\(#(.+)\\)/.exec(node.attribs['marker-end']);assert(m&&ids.includes(m[1]),label+' missing marker');}if(node.name==='title')assert(node.children.length===1&&node.children[0].type==='text',label+' unstable SVG title');}}
 for(const [Component,modes] of items)for(const exploration of modes)verify(renderToStaticMarkup(<Component exploration={exploration}/>),exploration);
 verify(renderToStaticMarkup(<>{items.flatMap(([Component,modes])=>modes.map(exploration=><Component key={exploration} exploration={exploration}/>) )}</>),'all explorers on one page');
 `,resolveDir:process.cwd(),loader:'tsx'},bundle:true,platform:'node',format:'cjs',jsx:'automatic',packages:'external',loader:{'.css':'empty'},write:false,outfile:path.resolve('.local/circular-owner-20261208/native-explorers-ssr.cjs'),logLevel:'silent'});
 const javascript=result.outputFiles.find(f=>f.path.endsWith('.cjs'));assert(javascript);const folder=path.resolve('.local/circular-owner-20261208');mkdirSync(folder,{recursive:true});const file=path.join(folder,'native-explorers-ssr.cjs');writeFileSync(file,javascript.contents);createRequire(import.meta.url)(file);
});
