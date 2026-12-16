import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import {pathToFileURL} from 'node:url';
import {firebaseFixture} from './study-browser-fixture.mjs';
import {SECOND_VOCAB as words,VOCAB_UNITS as units} from '../en-mag-202612-u1-3-data.js';
import {judgeAnswer,acceptedChinese,normalizeEnglish} from '../study-quiz-core.js';

const inventory={
 U1:{main:['drift','launch','debris','fragment','risky','observation'],phrase:['pose a danger to','result in']},
 U2:{main:['percent','core','concept','yield','deserve','guarantee','recall','cram','session','absorb','retain','memorize','overwhelming'],phrase:['it pays to','in one sitting','half the battle',"in sb's favor",'make sth count']},
 U3:{main:['symbolic','carve','impulse','resemble','uncover','witness','humanity'],phrase:['take pleasure in','date back']}
};
assert.equal(words.length,35);assert.equal(new Set(words.map(w=>w.id)).size,35);
assert.deepEqual(units.map(u=>[u.id,u.count]),[['U1',8],['U2',18],['U3',9]]);
for(const [unit,kinds] of Object.entries(inventory))for(const [kind,expected] of Object.entries(kinds))assert.deepEqual(words.filter(w=>w.unit===unit&&w.kind===kind).map(w=>w.word),expected);
for(const w of words){
 assert.ok(w.kind!=='reference');assert.equal(w.distractors.length,3);assert.equal(new Set([w.word,...w.distractors].map(normalizeEnglish)).size,4);
 assert.ok(w.note&&w.senses.length);for(const c of acceptedChinese(w))assert.ok(judgeAnswer(w,c,'en-cn'));
 assert.ok(!judgeAnswer(w,'完全沒有這個意思','en-cn'));
 if(w.kind==='main'){assert.ok(judgeAnswer(w,w.word.toUpperCase().split('').join(' '),'cn-en'));assert.ok(!judgeAnswer(w,w.word+'x','cn-en'));}
}
// Exercise the shared phrase judge with this page's exact settings (en-mag-202612-u1-3.js).
const source=fs.readFileSync(new URL('../en-mag-202612-u1-3.js',import.meta.url),'utf8');
assert.ok(source.includes("variants:{memorize:['memorise']}")&&source.includes("phraseForms:{'date back':['date back to','date from']}"),'page grading settings');
const {makeGrader}=await import('../vocab-grade.js');
const judgeContext={grade:makeGrader({variants:{memorize:['memorise']},phraseForms:{'date back':['date back to','date from']}})};
for(const [term,input] of [["in sb's favor",'IN YOUR FAVOR'],['it pays to','It pays to V.'],['half the battle','only half the battle'],['make sth count','make it count'],['date back','date back to'],['take pleasure in',' TAKE  PLEASURE IN ']])assert.ok(judgeContext.grade(words.find(w=>w.word===term),input,'cn-en'),input);
assert.ok(judgeContext.grade(words.find(w=>w.word==='memorize'),'memorise','cn-en'));
console.log('PASS: photo inventory 26 headwords + 9 phrases, distractors, Chinese meanings, spelling and phrase variants.');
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
// Optional CJK font fixture for test hosts without Chinese system fonts. It is not shipped to the site.
const fontRoot=process.env.TEST_CJK_FONT_ROOT;
const fontCSS=fontRoot?[400,700].map(weight=>fs.readFileSync(path.join(fontRoot,weight+'.css'),'utf8').replaceAll('./files/','/__qa-font/')).join('\n')+'\nbody,body.v2,dialog.vocab-access-dialog{font-family:"Noto Sans TC",sans-serif!important}':'';
let assertions=0;const contexts=[];
const check=(value,message)=>{assert.ok(value,message);assertions++;};
const file='en-mag-202612-u1-3.html';
async function create(role='admin',system={},uid){
 const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});contexts.push(context);
 await context.addInitScript(({role,system,uid})=>{
  window.__TEST_ROLE=role;window.__TEST_SYSTEM=system;window.__TEST_UID=uid;
  localStorage.setItem('nx:score-era','firebase-v1');
  localStorage.setItem('nx:mag-week3:'+(uid||'test-'+role)+':draft','{"sentinel":true}');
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
async function getDraft(page,uid='test-admin'){return page.evaluate(uid=>JSON.parse(localStorage.getItem('nx:mag-202612:'+uid+':draft')),uid);}
async function answerCurrent(page){const d=await getDraft(page),w=words.find(w=>w.id===d.ids[d.index]);await page.locator('#typedAnswer').fill(w.word.toUpperCase().replaceAll(' ','   '));await page.locator('#typedAnswer').press('Enter');}
try{
 const {page,errors}=await create('admin',{magWeek3AllowedUids:['old-user']});
 await loaded(page,'index.html');check(await page.locator('#currentMagazineWorkspace').isVisible(),'admin current card');
 await loaded(page);
 check(await page.locator('.word-card').count()===26,'default headwords');
 check(await page.locator('#wordKind option[value="reference"]').count()===0,'no reference option');
 for(const [kind,count] of [['phrase',9],['required',35],['all',35],['main',26]]){await page.locator('#wordKind').selectOption(kind);check(await page.locator('.word-card').count()===count,kind+' count');}
 const red=await page.locator('.word-title').first().evaluate(el=>getComputedStyle(el).color);
 await page.locator('#wordKind').selectOption('phrase');const blue=await page.locator('.word-title').first().evaluate(el=>getComputedStyle(el).color);check(red!==blue,'red headwords / blue phrases');
 await page.locator('#wordKind').selectOption('main');await page.locator('#wordOrder').selectOption('az');
 const titles=await page.locator('.word-title').allTextContents();check(JSON.stringify(titles)===JSON.stringify([...titles].sort((a,b)=>a.localeCompare(b,'en'))),'A-Z order');
 await page.locator('[data-mode="tap"]').click();check(await page.locator('.word-meaning').count()===0,'concealed Chinese');
 await page.locator('[data-action="reveal"]').first().click();check(await page.locator('[data-action="conceal"]').count()===1,'tap reveal');
 await page.locator('[data-mode="show"]').click();
 await page.locator('[data-id="dec26-u1-main-1"] [data-action="star"]').click();
 await page.waitForFunction(()=>window.__WRITES.some(w=>Object.keys(w.patch||{}).some(k=>k.startsWith('mag202612.starred.'))));
 check(!await page.evaluate(()=>window.__WRITES.some(w=>Object.keys(w.patch||{}).some(k=>k.startsWith('magWeek3.')))),'old flags untouched');
 for(const width of [320,390,768]){await page.setViewportSize({width,height:900});await fits(page);}
 await page.setViewportSize({width:390,height:844});await page.screenshot({path:path.join(shots,'current-mag-mobile.png'),fullPage:true});
 await page.locator('#quizTab').click();check(await page.locator('#poolCount').textContent()==='26','main quiz count');
 await page.locator('#quizKind').selectOption('phrase');check(await page.locator('#poolCount').textContent()==='9','phrase quiz count');
 await page.locator('[data-mode="type-en"]').click();await page.locator('#quizCount').selectOption('all');await page.locator('#startQuiz').click();
 check(!await page.locator('#questionOptions').isVisible(),'typing hides choices');
 await answerCurrent(page);check(await page.locator('#answerFeedback.vok').isVisible(),'upper-case spaced phrase accepted');
 check((await page.locator('#questionProgress').textContent()).startsWith('1 /'),'manual next');await page.locator('#typedAnswer').press('Enter');check((await page.locator('#questionProgress').textContent()).startsWith('2 /'),'Enter next');
 await page.locator('#pauseQuiz').click();await page.reload();await page.locator('#studyContent').waitFor();await page.locator('#quizTab').click();check(await page.locator('#resumeBanner').isVisible(),'independent draft resumes');
 check(await page.evaluate(()=>JSON.parse(localStorage.getItem('nx:mag-week3:test-admin:draft')).sentinel),'old draft unchanged');
 await page.locator('[data-open-vocab-access]').click();await page.locator('input[data-uid="classmate-1"]').check();await page.locator('#saveVocabAccess').click();
 await page.waitForFunction(()=>window.__SYSTEM.mag202612AllowedUids?.includes('classmate-1'));
 check(await page.evaluate(()=>window.__SYSTEM.magWeek3AllowedUids.join(','))==='old-user','old grants retained');
 check(await page.evaluate(()=>Object.keys(window.__WRITES.find(w=>w.ref==='settings/system').patch).sort().join(','))==='mag202612AllowedUids,updatedAt','only new grant key');
 await page.locator('#closeVocabAccess').click();
 // The mock profile is reset on reload; reselect the word in this fixture.
 await page.locator('#wordsTab').click();await page.locator('[data-id="dec26-u1-main-1"] [data-action="star"]').click();await page.locator('#quizTab').click();
 await page.locator('#quizKind').selectOption('main');await page.locator('[data-mode="choice"]').click();await page.locator('#quizScope').selectOption('starred');await page.locator('#startQuiz').click();await page.locator('#confirmDiscard').click();
 check(await page.locator('#questionOptions').isVisible(),'choice mode restored from fresh setup');
 check(!await page.locator('#typedAnswer').isVisible(),'choice hides input');
 await page.locator('[data-choice="drift"]').click();await page.locator('#nextQuestion').click();
 await page.waitForFunction(()=>window.__WRITES.some(w=>w.kind==='transaction'&&w.data.pageId==='en-mag-202612-u1-3'));
 check(await page.evaluate(()=>window.__WRITES.find(w=>w.data?.pageId==='en-mag-202612-u1-3').data.totalQuestions)===1,'new attempt uploaded separately');
 await page.locator('#newQuiz').click();await page.locator('[data-mode="type-en"]').click();await page.locator('#startQuiz').click();await page.locator('#typedAnswer').fill('drifft');await page.locator('#typedAnswer').press('Enter');
 check(await page.locator('#answerFeedback.vno').isVisible(),'misspelling rejected');check((await page.locator('#answerFeedback').textContent()).includes('drift'),'wrong answer explains correct spelling');
 check(errors.length===0,errors.join('\n'));

 const denied=await create('user',{magWeek3AllowedUids:['test-user'],magWeek1AllowedUids:['test-user']});let bankFetched=false;
 denied.page.on('request',r=>{if(r.url().includes('en-mag-202612-u1-3-data'))bankFetched=true;});
 await loaded(denied.page,'index.html');check(!await denied.page.locator('#currentMagazineWorkspace').isVisible(),'old grant no new card');await denied.page.goto(base+'/'+file);await denied.page.waitForURL('**/index.html');check(!bankFetched,'unauthorized data never loaded');
 const granted=await create('user',{mag202612AllowedUids:['classmate-1']},'classmate-1');
 await loaded(granted.page,'index.html');check(await granted.page.locator('#currentMagazineWorkspace').isVisible(),'explicit UID grant shows card');await loaded(granted.page);
 check(await granted.page.locator('#vocabAccessDialog').count()===0,'student cannot manage permissions');
 await granted.page.locator('#quizTab').click();await granted.page.locator('#quizLetter').selectOption('D');await granted.page.locator('[data-mode="type-cn"]').click();await granted.page.locator('#startQuiz').click();
 const d=await getDraft(granted.page,'classmate-1'),w=words.find(w=>w.id===d.ids[0]);
 await granted.page.locator('#typedAnswer').fill('「'+w.aliases[0]+'！」');await granted.page.locator('#typedAnswer').press('Enter');check(await granted.page.locator('#answerFeedback.vok').isVisible(),'Chinese synonym and punctuation accepted');
 await granted.page.locator('#typedAnswer').press('Enter');await granted.page.locator('#typedAnswer').fill('這個說法未列在同義清單');await granted.page.locator('#typedAnswer').press('Enter');await granted.page.locator('#acceptMeaning').click();check(await granted.page.locator('#answerFeedback.vok').isVisible(),'manual meaning correction available');
 await granted.page.emulateMedia({colorScheme:'dark'});await fits(granted.page);
 check(granted.errors.length===0,granted.errors.join('\n'));check(denied.errors.length===0,denied.errors.join('\n'));
 console.log('PASS: '+assertions+' current magazine browser checks.');
}finally{await Promise.all(contexts.map(c=>c.close()));await browser.close();if(server)await new Promise(resolve=>server.close(resolve));}
