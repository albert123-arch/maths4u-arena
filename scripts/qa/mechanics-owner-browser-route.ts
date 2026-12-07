// Local acceptance harness. Run from the Arena root against an isolated test database only.
// Test-only isolation of Kaspersky's injected external head node. App responses are never rewritten.
import type{BrowserContext}from'@playwright/test';
export async function localOnly(context:BrowserContext,base:string){
 await context.addInitScript(`(function(){function clean(){document.querySelectorAll('script[src]').forEach(function(script){if((script.getAttribute('src')||'').indexOf('://gc.kis.v2.scr.kaspersky-labs.com/')>0)script.remove()})}new MutationObserver(clean).observe(document,{childList:true,subtree:true});clean()})()`);
 await context.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.abort());
}
