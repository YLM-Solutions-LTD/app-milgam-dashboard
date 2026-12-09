import { createRequire } from 'node:module';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
const require = createRequire(import.meta.url);
const { chromium } = require('/usr/local/lib/node_modules/@playwright/test/node_modules/playwright');
const preview = 'https://af3639ff.app-milgam-dashboard.pages.dev';
const head = '03c47862e320c73db39d3f714007eea7231ba49f';
const outDir = await mkdtemp(join(tmpdir(), 'milgam-ui-designer-'));
const bridge = await readFile('/workspace/.simplyvibe/input/controller-host-harness/vendor/guest-bridge.js', 'utf8');
const harnessRoot = '/workspace/.simplyvibe/input/controller-host-harness';
const fixture = { Items: [{ ScopeKey: 'overall', TotalCount: 1, OpenCount: 1 }], TotalCount: 1 };
const data = {
  events: { Items: [{ ScopeKey:'overall',TotalCount:12,OpenCount:5,AsOf:'2026-12-01' },{ ScopeKey:'headquarters',TotalCount:4,OpenCount:2,AsOf:'2026-12-01' },{ ScopeKey:'branches',TotalCount:8,OpenCount:3,AsOf:'2026-12-01' }], TotalCount:3 },
  equipment: { Items:[{ EquipmentId:101,EquipmentTypeName:'משאבה',IsActive:true }], TotalCount:1 },
  permits: { EvaluationDate:'2026-12-01', Totals:{Required:7}, Charts:{ CoverageGauge:{Data:[{Key:'Requirements',Values:[{Key:'InEffect',Value:4},{Key:'Uncovered',Value:3}]}]}, IssuesGauge:{Data:[{Key:'Requirements',Values:[{Key:'ApproachingExpiration',Value:1},{Key:'Expired',Value:1},{Key:'VeryLate',Value:0},{Key:'Missing',Value:2}]}]} } },
  category: { Items:[{ScopeKey:'headquarters',ScopeLabel:'מטה',ScopeOrder:1,CategoryName:'כללי',EventCount:3},{ScopeKey:'branches',ScopeLabel:'סניפים',ScopeOrder:2,CategoryName:'כללי',EventCount:9}], TotalCount:2 },
  closure: { Items:[{ScopeKey:'headquarters',ScopeLabel:'מטה',ScopeOrder:1,CategoryName:'כללי',ClosedCount:1,EligibleDurationCount:1,InvalidDurationCount:0,AverageCloseDays:2},{ScopeKey:'branches',ScopeLabel:'סניפים',ScopeOrder:2,CategoryName:'כללי',ClosedCount:2,EligibleDurationCount:2,InvalidDurationCount:0,AverageCloseDays:3}], TotalCount:2 },
  periods: { Items:[{Year:2026,Month:11,Label:'11/26',EventCount:12}], TotalCount:1 },
  summary: { Items:[{ScopeKey:'headquarters',ScopeLabel:'מטה',ScopeOrder:1,EventCount:3,ClosedCount:1,EligibleDurationCount:1,InvalidDurationCount:0,AverageCloseDays:2},{ScopeKey:'branches',ScopeLabel:'סניפים',ScopeOrder:2,EventCount:9,ClosedCount:2,EligibleDurationCount:2,InvalidDurationCount:0,AverageCloseDays:3}], TotalCount:2 },
  division: { Items:[{DivisionName:'Milgam',EventCount:12}], TotalCount:1 }
};
const endpoint = u => { const p = new URL(u).pathname; if (p.includes('ClosureByCategory')) return 'closure'; for (const k of Object.keys(data)) if (p.includes({events:'CurrentEvents',equipment:'CurrentEquipment',category:'ByCategory',periods:'ByMonth',summary:'Summary',division:'ByDivision'}[k] || '__none__')) return k; if (p.endsWith('/EventStatistics/permitsDashboard')) return 'permits'; return null; };
function hostHtml(dir='rtl') { return `<!doctype html><iframe id="guest" title="Milgam dashboard" style="width:100%;height:95vh;border:0"></iframe><script>window.SimplyLog={};</script><script>${bridge}</script><script>(()=>{const f=document.querySelector('#guest'),p=${JSON.stringify(preview)};let gen=1,auth=true;const effects=[];const manager={async executeChecked(n,x,s){if(!auth||!s.isActive())throw Object.assign(Error('denied'),{code:'COMMAND_DENIED'});if(n!=='Navigate'||x?.Url!=='#/Permits/Dashboard')throw Error('bad');effects.push({name:n,url:x.Url,generation:gen});location.hash=x.Url;}};const b=SimplyLog.GuestBridge[SimplyLog.GuestBridge.length-1];const ctx=()=>({ApiAddress:'https://api.ylm.co.il',Token:{token_type:'Bearer',access_token:'synthetic-'+gen},LanguageCode:${JSON.stringify(dir==='rtl'?'he':'en')},LanguageDirection:${JSON.stringify(dir)},ApplicationName:'milgam-dashboard'});const bridge=b(window,{when:v=>Promise.resolve(v)},manager,{onAll(){return()=>{}}});let d=bridge.attach(f,p,ctx);f.src=p;window.controllerHarness={effects,revoke(){auth=false;d()},reenter(){d();gen++;auth=true;d=bridge.attach(f,p,ctx);f.src=p},state(){return{auth,gen,effects}}}})()</script>`; }
async function run({dir='rtl',viewport={width:390,height:844},mode='ready'}) {
  const browser=run.browser, ctx=await browser.newContext({viewport,locale:dir==='rtl'?'he-IL':'en-US'}), page=await ctx.newPage(), req=[], errors=[];
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())}); page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://milgam.ylm.co.il/controller-host-fixture/**',async r=>{
    const pathname = new URL(r.request().url()).pathname;
    const relative = pathname.replace('/controller-host-fixture/','');
    const files = {
      'index.html': ['text/html', `${await readFile(`${harnessRoot}/index.html`, 'utf8')}`],
      'host-fixture.js': ['text/javascript', `${await readFile(`${harnessRoot}/host-fixture.js`, 'utf8')}`],
      'vendor/guest-bridge.js': ['text/javascript', `${await readFile(`${harnessRoot}/vendor/guest-bridge.js`, 'utf8')}`]
    };
    const asset = files[relative];
    if (!asset) return r.abort();
    return r.fulfill({status:200,contentType:asset[0],body:asset[1]});
  });
  await page.route('https://api.ylm.co.il/**',async r=>{const k=endpoint(r.request().url());req.push({k,method:r.request().method()});if(!k)return r.abort();if(mode==='error'&&(k==='category'||k==='closure'))return r.fulfill({status:500,contentType:'application/json',body:JSON.stringify({error:'synthetic'})});if(mode==='auth'&&k==='events')return r.fulfill({status:403,contentType:'application/json',body:'{"error":"denied"}'});return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(data[k]||fixture)});});
  await page.route('**/*',r=>{const o=new URL(r.request().url()).origin;if(o===preview||o==='https://milgam.ylm.co.il'||o==='https://api.ylm.co.il')return r.fallback();return r.abort()});
  const identity=await page.goto(`https://milgam.ylm.co.il/controller-host-fixture/index.html?dir=${dir}`,{waitUntil:'domcontentloaded',timeout:20000}); await page.waitForTimeout(mode==='ready'?3000:1000);
  const app=page.frameLocator('#guest'), body=app.locator('body'), footer=await app.locator('footer[data-simplyvibe-release]').allTextContents().catch(()=>[]), text=await body.innerText().catch(()=>''), metrics=await body.evaluate(b=>({dir:document.documentElement.dir,scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth,dom:b.querySelectorAll('*').length})).catch(()=>null);
  const snap=await body.ariaSnapshot().catch(()=>''), screenshot=join(outDir,`${mode}-${dir}-${viewport.width}.png`); await page.screenshot({path:screenshot,fullPage:true});
  const focus=await app.locator('button,input,[role="tab"],a').first().focus().then(()=>app.locator(':focus').evaluate(e=>({tag:e.tagName,outline:getComputedStyle(e).outline,boxShadow:getComputedStyle(e).boxShadow})).catch(()=>null)).catch(()=>null);
  let permitNavigation = null;
  let permitCount = 0;
  if (mode === 'ready') {
    const permit = app.locator('button[data-permit]').first();
    permitCount = await app.locator('button[data-permit]').count();
    if (permitCount) {
      await permit.click();
      await page.waitForTimeout(100);
      permitNavigation = { hash: new URL(page.url()).hash, effects: await page.evaluate(() => window.controllerHarness?.effects || []) };
    }
  }
  const result={mode,dir,viewport,identityStatus:identity?.status(),footerCount:footer.length,footer:footer[0]||'',metrics,requestCount:req.length,requests:req,errors,text:text.slice(0,1800),aria:snap,focus,permitCount,permitNavigation,screenshot};
  await ctx.close(); return result;
}
const browser=await chromium.launch({headless:true,args:['--no-sandbox']}); run.browser=browser; const results=[];
try { for (const dir of ['rtl','ltr']) for (const viewport of [{width:320,height:844},{width:390,height:844},{width:1440,height:900}]) results.push(await run({dir,viewport,mode:'ready'})); results.push(await run({dir:'rtl',viewport:{width:320,height:844},mode:'error'})); results.push(await run({dir:'rtl',viewport:{width:390,height:844},mode:'auth'}));
  const direct=await browser.newPage({viewport:{width:390,height:844}}); const directReq=[]; direct.on('request',r=>{if(r.url().startsWith('https://api.ylm.co.il/'))directReq.push(r.url())}); await direct.goto(preview,{waitUntil:'domcontentloaded',timeout:20000}); await direct.waitForTimeout(2500); results.push({mode:'no-context',directReq:directReq.length,body:(await direct.locator('body').innerText()).slice(0,1800),footerCount:await direct.locator('footer[data-simplyvibe-release]').count(),screenshot:join(outDir,'no-context.png')}); await direct.screenshot({path:join(outDir,'no-context.png'),fullPage:true}); await direct.close();
} finally { await browser.close(); }
await mkdir('/workspace/src/apps/milgam-dashboard/.agents/ui-designer/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/preview-review-1/evidence',{recursive:true}); await writeFile('/workspace/src/apps/milgam-dashboard/.agents/ui-designer/runs/event-436697-batch-1d21a45b1e9eda7bfb8c/preview-review-1/evidence/playwright-results.json',JSON.stringify({preview,head,outDir,results},null,2)); console.log(JSON.stringify({preview,head,outDir,results},null,2));
