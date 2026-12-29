import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {firebaseFixture} from './study-browser-fixture.mjs';

const root=path.resolve(import.meta.dirname,'..');
const active=new Set(['index.html','login.html','me.html','history.html','manage.html','en-mag-202612-u1-3.html','en-4500-202612.html','en-book-202612.html']);
const html=fs.readdirSync(root).filter(f=>f.endsWith('.html'));
const archived=html.filter(f=>!active.has(f));
const prelude=fs.readFileSync(path.join(root,'auth-prelude.js'),'utf8');
for(const file of html){
  if(file==='login.html')continue;
  assert.ok(fs.readFileSync(path.join(root,file),'utf8').includes('src="auth-prelude.js"'),file+' has early gate');
  let replacement=null,timers=0;
  const context={document:{documentElement:{classList:{add(){}}}},window:{},location:{pathname:'/notes/'+file,replace:v=>replacement=v},setTimeout:()=>++timers};
  vm.runInNewContext(prelude,context);
  assert.equal(replacement,archived.includes(file)?'index.html':null,file+' routing');
  assert.equal(timers,archived.includes(file)?0:1,file+' no redirect timeout');
}
// Old lesson files and banks are byte-for-byte preserved in GitHub.
// 2026-12 改版：目前使用中的頁面（首頁、登入、學習狀況、管理）與新的共用模組可以改；封存內容一律不動。
const redesigned=['index.html','login.html','me.html','history.html','manage.html','home.js','manage.js','auth-prelude.js','auth-gate.js','vocab-app.js','vocab-grade.js','vocab-202612-store.js','book-202612-store.js'];
for(const file of fs.readdirSync(root).filter(f=>/\.(html|js)$/.test(f)&& !f.startsWith('en-mag-202612') && !f.startsWith('mag-202612') && !f.startsWith('en-4500-202612') && !f.startsWith('en-book-202612') && !redesigned.includes(f))){
  assert.equal(fs.readFileSync(path.join(root,file),'utf8'),execFileSync('git',['show','12daa6d:'+file],{cwd:root,encoding:'utf8',maxBuffer:10*1024*1024}),file+' preserved');
}
for(const file of ['index.html','manage.html']){
  const links=[...fs.readFileSync(path.join(root,file),'utf8').matchAll(/href="([^"?#]+\.html)/g)].map(m=>m[1]);
  assert.ok(links.every(f=>!archived.includes(f)),file+' has no archived entry');
}

// Execute the real homepage module against both roles without Firebase writes.
const homeSource=fs.readFileSync(path.join(root,'home.js'),'utf8').replace(/^import .*;\n/gm,'').replace(/start\(\);\s*$/,'await start();');
for(const role of ['admin','user']){
  const elements=new Map();
  const document={getElementById:id=>{if(!elements.has(id))elements.set(id,{hidden:false,textContent:''});return elements.get(id);}};
  const session={profile:{role,name:'Test'},user:{uid:'test-'+role},contentAccess:{secondVocab:true,magWeek1:true,magWeek3:true,bookL6:true}};
  const context=vm.createContext({document,console,waitForSession:async()=>session,getUserStats:async()=>({totalSeconds:0,topSubject:null}),formatDuration:()=> '0 分'});
  await vm.runInContext('(async()=>{'+homeSource+'})()',context);
  assert.equal(elements.get('currentMagazineWorkspace').hidden,role!=='admin');
  assert.equal(elements.get('preparingPanel').hidden,role==='admin');
  assert.equal(elements.get('manageLink').hidden,role!=='admin');
}
assert.match(fs.readFileSync(path.join(root,'auth-gate.js'),'utf8'),/async function start\(\)\{\s+if\(window.NX_PAGE_ARCHIVED\)return;/);
assert.match(fs.readFileSync(path.join(root,'auth-gate.js'),'utf8'),/session.contentAccess=\{mag202612:/);
console.log('PASS: '+archived.length+' archived routes, unchanged lesson files and banks, role-specific home, no old entries or inherited grants.');
// Optional full browser verification on hosts with Playwright Chromium installed.
if(!process.env.TEST_BROWSER)process.exit(0);

const modules=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES;
const {chromium}=modules?await import(pathToFileURL(path.join(modules,'playwright/index.mjs'))):await import('playwright');
const server=http.createServer((req,res)=>{
  const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return;}
  res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.css':'text/css'})[path.extname(file)]||'application/octet-stream');
  res.end(fs.readFileSync(file));
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true,...(process.env.TEST_CHROMIUM_PATH?{executablePath:process.env.TEST_CHROMIUM_PATH}:{}),args:['--no-sandbox']});
const core=fs.readFileSync(path.join(root,'firebase-core.js'),'utf8');
const mocked=firebaseFixture+'\n'+core.slice(core.indexOf('export function normalizeName'));
try{
  for(const role of ['admin','user']){
    const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});
    await context.addInitScript(role=>{
      window.__TEST_ROLE=role;
      // Even all previous grants must never restore an archived exam.
      window.__TEST_SYSTEM=Object.fromEntries(['secondVocab','magWeek1','magWeek3','magWeek4','mag1123','bookL4','bookL5','bookL6','bookReview46','finalReview','quickReview','morningQuiz','vocabAz','bookVocab','magCloze'].map(k=>[k+'AllowedUids',['test-user']]));
      localStorage.setItem('nx:score-era','firebase-v1');
      localStorage.setItem('nx:score:en-book-l4','100');
    },role);
    await context.route('**/*',async route=>{
      const url=new URL(route.request().url());
      if(url.origin!==base){await route.abort();return;}
      if(url.pathname.endsWith('/firebase-core.js'))await route.fulfill({contentType:'application/javascript',body:mocked});
      else await route.continue();
    });
    const page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(base+'/index.html');
    await page.waitForFunction(()=>window.NX_SESSION);
    assert.equal(await page.locator('#currentMagazineWorkspace').isVisible(),role==='admin');
    assert.equal(await page.locator('#preparingPanel').isVisible(),role!=='admin');
    for(const width of [320,390,768]){
      await page.setViewportSize({width,height:900});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'home fits '+width);
    }
    assert.equal(await page.evaluate(()=>window.NX_SESSION.contentAccess.mag202612),role==='admin');
    assert.equal(await page.locator('a[href*="en-"]:visible').count(),role==='admin'?12:0,'only current entries (textbook + magazine + 4500)');
    assert.equal(errors.length,0,errors.join('\n'));
    for(const file of archived){
      await page.goto(base+'/'+file+'?tab=quiz#old');
      await page.waitForURL(base+'/index.html');
    }
    await page.waitForFunction(()=>window.NX_SESSION);
    assert.equal(await page.evaluate(()=>localStorage.getItem('nx:score:en-book-l4')),'100');
    assert.ok(await page.evaluate(()=>window.__WRITES.every(w=>!w.ref?.startsWith('settings/')&&!w.patch&&!w.data?.role)),'no account or permissions mutation');
    if(role==='admin'){
      await page.goto(base+'/manage.html#content');
      await page.locator('#contentPanel').waitFor({state:'visible'});
      assert.equal(await page.locator('#contentPanel a').count(),1,'only current admin link');
      assert.equal(await page.locator('[data-open-vocab-access]').count(),0,'no archived grant controls');
      assert.ok((await page.locator('#archivedPermissions').textContent()).includes('已封存'));
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'admin fits tablet');
    }else{
      await page.goto(base+'/manage.html');await page.waitForURL(base+'/index.html');
    }
    await context.close();
  }
  console.log('PASS: '+archived.length+' archived routes for both roles, preserved files/scores, no inherited grants, clean home/admin entries, 320–768px layout.');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
