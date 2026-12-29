// 本次段考 4500（12-2）：題庫內容、比對規則，以及實際頁面（登入閘門、權限、儲存流程）瀏覽器測試。
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import {pathToFileURL} from 'node:url';
import {firebaseFixture} from './study-browser-fixture.mjs';
import {SECOND_VOCAB as words,VOCAB_UNITS as units} from '../en-4500-202612-data.js';
import {judgeAnswer,acceptedChinese,normalizeEnglish} from '../study-quiz-core.js';
import {makeGrader} from '../vocab-grade.js';

// 書上 p.254–260 的 51 個編號主單字（依頁序），與 8 組「片」。
const expectedMain=['explanation','farewell','feedback','flatter','gang','gossip','greeting','greetings','harmony','interact','interaction',
 'invitation','mob','mutual','nickname','oppose','owe','participation','partnership','permission','permit','persuade','protest','quarrel',
 'rebel','reception','refusal','rejection','representation','reputation','request','rescue','resistance','respectable','respectful','response',
 'responsibility','revenge','rumor','scold','staff','steal','sue','suggestion','tease','torture','transfer','troop','union','unite','wed',
 // 13-1：p.264–268 的 42 個主單字，與 5 組「片」。
 'acid','apron','arch','arms','ash','audio','baggage','barrel','battery','bead','bin','blade','bracelet','brick','broom','bucket','bulb','bullet','cable','cane',
 'cargo','carpet','cart','cigarette','clay','clothe','cone','container','cooker','copper','cord','cotton','cushion','device','disk','drill','earphone','explosive','faucet','flashlight','fossil','frame',
 // 13-2：p.270–274 的 37 個主單字，與 3 組「片」。
 'fuel','goods','gum','hammer','handkerchief','hanger','hardware','helmet','holder','hook','horn','hose','ingredient','jar','jewel','jewelry','junk','kettle','keyboard','kit','knob','lace','ladder','lipstick','lock','luggage','magnet','manufacture','marker','medal','memorial','microphone','microscope','monument','napkin','obstacle','oval'];
const main=words.filter(w=>w.kind==='main'),phrases=words.filter(w=>w.kind==='phrase');
assert.deepEqual(main.map(w=>w.word),expectedMain);
assert.equal(phrases.length,16);assert.equal(words.length,146);assert.equal(new Set(words.map(w=>w.id)).size,146);
assert.deepEqual(units.map(u=>[u.id,u.count,u.pages]),[['12-2',59,'254–260'],['13-1',47,'264–268'],['13-2',40,'270–274']]);
const pageOf={explanation:254,interaction:254,invitation:255,owe:255,participation:256,quarrel:256,rebel:257,rescue:257,resistance:258,rumor:258,scold:259,transfer:259,troop:260,wed:260,acid:264,bead:264,bin:265,cane:265,cargo:266,copper:266,cord:267,earphone:267,explosive:268,frame:268,fuel:270,hardware:270,helmet:271,jewelry:271,junk:272,magnet:272,manufacture:273,microscope:273,monument:274,oval:274};
for(const [word,page] of Object.entries(pageOf))assert.equal(main.find(w=>w.word===word).page,page,word+' page');
for(const w of words){
 assert.match(w.id,/^\d{2}-\d-p?\d+$/);assert.equal(w.distractors.length,3,w.word);
 assert.equal(new Set([w.word,...w.distractors].map(normalizeEnglish)).size,4,w.word);
 assert.ok(w.note&&w.senses.length&&w.senses.every(s=>s.pos&&s.meaning),w.word);
 for(const c of acceptedChinese(w))assert.ok(judgeAnswer(w,c,'en-cn'),w.word+' '+c);
 assert.ok(!judgeAnswer(w,'完全沒有這個意思','en-cn'),w.word);
 if(w.kind==='main'){assert.ok(judgeAnswer(w,w.word.toUpperCase().split('').join(' '),'cn-en'));assert.ok(!judgeAnswer(w,w.word+'x','cn-en'));assert.match(w.level,/^L[34]$/);}
}
const source=fs.readFileSync(new URL('../en-4500-202612.js',import.meta.url),'utf8');
assert.ok(source.includes("variants:{rumor:['rumour'],disk:['disc'],microphone:['mike','mic'],jewelry:['jewellery']}"),'page grading settings');
const grade=makeGrader({variants:{rumor:['rumour'],disk:['disc'],microphone:['mike','mic'],jewelry:['jewellery']}});
const find=term=>words.find(w=>w.word===term);
for(const [term,input] of [['in harmony with sb./sth.','in harmony with'],['come/go to sb’s rescue','go to his rescue'],['come/go to sb’s rescue','come to the rescue'],
  ['at sb’s request','at my request'],['at sb’s request','at the request of'],['revenge oneself on sb.','revenge myself on him'],['live up to one’s reputation','LIVE UP TO HIS REPUTATION'],
  ['in revenge for sb./sth.','in revenge for'],['owing to',' owing  to '],['on request','on request'],['a drop in the bucket/ocean','a drop in the ocean'],['a drop in the bucket/ocean','drop in the bucket'],['be tied to one’s mother’s apron strings','be tied to his mother\'s apron strings'],['clothe oneself in sth.','clothe themselves in'],['clothe oneself in sth.','be clothed in'],['let/get sb. off the hook','let me off the hook'],['lock horns with sb.','lock horns with him'],['add fuel to the flames','add fuel to the fire']])assert.ok(grade(find(term),input,'cn-en'),term+' ← '+input);
for(const [term,input] of [['come/go to sb’s rescue','come to rescue me please'],['owing to','owe to'],['on request','on demand']])assert.ok(!grade(find(term),input,'cn-en'),term+' ✗ '+input);
assert.ok(grade(find('rumor'),'Rumour','cn-en'));assert.ok(!grade(find('rumor'),'rumer','cn-en'));
assert.ok(grade(find('disk'),'disc','cn-en'));assert.ok(grade(find('microphone'),'mike','cn-en'));for(const [w,c] of [['cargo','貨物'],['drill','訓練'],['ash','灰燼'],['bead','珠子'],['clothe','給…衣服穿'],['barrel','桶'],['explosive','爆炸性的'],['earphone','耳機'],['gum','牙齦'],['horn','喇叭'],['hook','釣魚'],['lace','鞋帶'],['oval','橢圓形的'],['kettle','水壺']])assert.ok(grade(find(w),c,'en-cn'),w+' '+c);
assert.ok(grade(find('transfer'),'調動','en-cn'));assert.ok(grade(find('sue'),'提起訴訟','en-cn'));assert.ok(grade(find('owe'),'歸功於','en-cn'));
console.log('PASS: 12-2 + 13-1 + 13-2 inventory 130 headwords + 16 phrases, pages, distractors, Chinese meanings, spelling and phrase variants.');

const modules=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES;
const {chromium}=modules?await import(pathToFileURL(path.join(modules,'playwright/index.mjs'))):await import('playwright');
const root=path.resolve(import.meta.dirname,'..');
let base=process.env.TEST_BASE_URL,server;
if(!base){
  server=http.createServer((req,res)=>{
    const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
    if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return;}
    res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png'})[path.extname(file)]||'application/octet-stream');
    res.end(fs.readFileSync(file));
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));base='http://127.0.0.1:'+server.address().port;
}
const shots=process.env.TEST_SCREENSHOTS||'/tmp/notes-study-v2-tests';fs.mkdirSync(shots,{recursive:true});
const executablePath=process.env.TEST_CHROMIUM_PATH;
const browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{}),args:['--no-sandbox','--disable-gpu']});
const core=fs.readFileSync(path.join(root,'firebase-core.js'),'utf8');
const mockedCore=firebaseFixture+'\n'+core.slice(core.indexOf('export function normalizeName'));
let assertions=0;const contexts=[];
const check=(value,message)=>{assert.ok(value,message);assertions++;};
const file='en-4500-202612.html';
async function create(role='admin',system={},uid){
 const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});contexts.push(context);
 await context.addInitScript(({role,system,uid})=>{
  window.__TEST_ROLE=role;window.__TEST_SYSTEM=system;window.__TEST_UID=uid;
  localStorage.setItem('nx:score-era','firebase-v1');
  localStorage.setItem('nx:mag-202612:'+(uid||'test-'+role)+':draft','{"sentinel":true}');
 },{role,system,uid});
 await context.route('**/*',async route=>{
  const url=new URL(route.request().url());
  if(url.origin!==new URL(base).origin){await route.abort();return;}
  if(url.pathname.endsWith('/firebase-core.js'))await route.fulfill({contentType:'application/javascript',body:mockedCore});
  else await route.continue();
 });
 const page=await context.newPage(),errors=[];page.on('pageerror',error=>errors.push(error.message));return{page,context,errors};
}
async function loaded(page,target=file){await page.goto(base+'/'+target);await page.waitForFunction(()=>window.NX_SESSION);if(target.startsWith(file))await page.locator('#studyContent').waitFor();}
async function fits(page){check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal overflow: '+page.url());}
async function getDraft(page,uid='test-admin'){return page.evaluate(uid=>JSON.parse(localStorage.getItem('nx:vocab-202612:'+uid+':draft')),uid);}
try{
 const {page,errors}=await create('admin');
 await loaded(page,'index.html');check(await page.locator('a[href="en-4500-202612.html?unit=13-1"]').isVisible(),'admin sees 4500 card');
 await loaded(page);
 check(await page.locator('.word-card').count()===130,'default 130 headwords');
 check(await page.locator('[data-kind-control]').first().isVisible(),'type filter shown (phrases exist)');
 check(await page.locator('#wordUnits [data-unit]').count()===3,'three range chips');
 for(const [kind,count] of [['phrase',16],['required',146],['all',146],['main',130]]){await page.locator('#wordKind').selectOption(kind);check(await page.locator('.word-card').count()===count,kind+' count');}
 check((await page.locator('.word-title').first().textContent())==='explanation','book order first');
 check((await page.locator('[data-id="12-2-47"] .badge--exam').textContent()).includes('111'),'exam years badge');
 await page.locator('#wordSearch').fill('互動');check(await page.locator('.word-card').count()===2,'Chinese search');await page.locator('#wordSearch').fill('');
 await page.locator('[data-id="12-2-1"] [data-action="star"]').click();
 await page.waitForFunction(()=>window.__WRITES.some(w=>Object.keys(w.patch||{}).some(k=>k==='vocab202612.starred.12-2-1')));
 check(!await page.evaluate(()=>window.__WRITES.some(w=>Object.keys(w.patch||{}).some(k=>k.startsWith('mag202612.')))),'magazine flags untouched');
 check((await page.locator('#statStarred').textContent())==='1','starred stat');
 for(const width of [320,390,768]){await page.setViewportSize({width,height:900});await fits(page);}
 await page.setViewportSize({width:390,height:844});
 await page.locator('#quizTab').click();check(await page.locator('#poolCount').textContent()==='130','main quiz count');
 await page.locator('#quizKind').selectOption('phrase');check(await page.locator('#poolCount').textContent()==='16','phrase quiz count');
 await page.locator('[data-mode="type-en"]').click();await page.locator('#quizCount').selectOption('all');await page.locator('#startQuiz').click();
 check(await page.evaluate(()=>document.body.classList.contains('is-running')),'dock hidden while answering');
 const d=await getDraft(page),w=words.find(w=>w.id===d.ids[0]);
 await page.locator('#typedAnswer').fill((w.forms[0]||w.word).replace(/sb’s|sb\.\/sth\.|sb\.|oneself|one’s/g,'').toUpperCase());await page.locator('#typedAnswer').press('Enter');
 check(await page.locator('#answerFeedback.vok').isVisible(),'phrase without placeholders accepted: '+w.word);
 await page.locator('#typedAnswer').press('Enter');check((await page.locator('#questionProgress').textContent()).startsWith('2 /'),'Enter next');
 await page.locator('#pauseQuiz').click();check(!await page.evaluate(()=>document.body.classList.contains('is-running')),'dock back after pause');
 await page.reload();await page.locator('#studyContent').waitFor();await page.locator('#quizTab').click();check(await page.locator('#resumeBanner').isVisible(),'draft resumes');
 check(await page.evaluate(()=>JSON.parse(localStorage.getItem('nx:mag-202612:test-admin:draft')).sentinel),'magazine draft unchanged');
 await page.locator('#quizKind').selectOption('main');await page.locator('[data-mode="choice"]').click();await page.locator('#quizLetter').selectOption('W');await page.locator('#startQuiz').click();await page.locator('#confirmDiscard').click();
 check(await page.locator('#questionOptions').isVisible(),'choice mode');await page.locator('[data-choice="wed"]').click();await page.locator('#nextQuestion').click();
 await page.waitForFunction(()=>window.__WRITES.some(w=>w.kind==='transaction'&&w.data.pageId==='en-4500-202612'));
 const attempt=await page.evaluate(()=>window.__WRITES.find(w=>w.data?.pageId==='en-4500-202612').data);
 check(attempt.id.startsWith('m3w-')&&attempt.totalQuestions===1&&attempt.score===100&&attempt.period==='2026-12','attempt record');
 check(await page.locator('#resultScore').textContent()==='100%','result score');
 await page.locator('#newQuiz').click();await page.locator('[data-mode="type-en"]').click();await page.locator('#quizLetter').selectOption('R');await page.locator('#quizKind').selectOption('main');
 await page.locator('#startQuiz').click();
 const d2=await getDraft(page),w2=words.find(w=>w.id===d2.ids[0]);await page.locator('#typedAnswer').fill(w2.word+'q');await page.locator('#typedAnswer').press('Enter');
 check(await page.locator('#answerFeedback.vno').isVisible(),'misspelling rejected');check((await page.locator('#answerFeedback').textContent()).includes(w2.word),'shows correct spelling');
 await page.waitForFunction(id=>window.__WRITES.some(w=>w.patch&&w.patch['vocab202612.wrong.'+id]===true),w2.id,{timeout:5000});check(true,'wrong flag saved');
 await loaded(page,file+'?unit=13-1');check(await page.locator('.word-card').count()===42,'13-1 link shows 42 headwords');check(await page.locator('[data-id="13-1-35"] .word-title').textContent()==='disk/disc','book spelling shown');
 await page.locator('[data-id="13-1-35"] [data-action="star"]').click();await page.waitForFunction(()=>window.__WRITES.some(w=>w.patch&&w.patch['vocab202612.starred.13-1-35']===true));
 await loaded(page,file+'?unit=13-1&tab=quiz');check(await page.locator('#poolCount').textContent()==='42','13-1 quiz link');
 check(errors.length===0,errors.join('\n'));

 const denied=await create('user',{mag202612AllowedUids:['someone-else']});let bankFetched=false;
 denied.page.on('request',r=>{if(r.url().includes('en-4500-202612-data'))bankFetched=true;});
 await loaded(denied.page,'index.html');check(!await denied.page.locator('a[href="en-4500-202612.html?unit=13-1"]').isVisible(),'no card without grant');
 await denied.page.goto(base+'/'+file);await denied.page.waitForURL('**/index.html');check(!bankFetched,'unauthorized bank never loaded');
 const granted=await create('user',{mag202612AllowedUids:['classmate-1']},'classmate-1');
 await loaded(granted.page,'index.html');check(await granted.page.locator('a[href="en-4500-202612.html?unit=13-1"]').isVisible(),'shared exam grant shows card');
 await loaded(granted.page);check(await granted.page.locator('[data-open-vocab-access]').isHidden(),'student cannot manage permissions');
 await granted.page.locator('#quizTab').click();await granted.page.locator('#quizLetter').selectOption('T');await granted.page.locator('[data-mode="type-cn"]').click();await granted.page.locator('#startQuiz').click();
 const d3=await getDraft(granted.page,'classmate-1'),w3=words.find(w=>w.id===d3.ids[0]);
 await granted.page.locator('#typedAnswer').fill('「'+w3.aliases[0]+'！」');await granted.page.locator('#typedAnswer').press('Enter');check(await granted.page.locator('#answerFeedback.vok').isVisible(),'Chinese synonym accepted: '+w3.word);
 await granted.page.emulateMedia({colorScheme:'dark'});await fits(granted.page);
 check(granted.errors.length===0,granted.errors.join('\n'));check(denied.errors.length===0,denied.errors.join('\n'));
 console.log('PASS: '+assertions+' current 4500 browser checks.');
}finally{await Promise.all(contexts.map(c=>c.close()));await browser.close();if(server)await new Promise(resolve=>server.close(resolve));}
