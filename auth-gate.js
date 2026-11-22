import {
  auth,authStateReady,clearAuthTransition,collection,consumeAuthTransition,currentDay,db,doc,getDoc,getDocs,increment,isLocalPreview,
  loadProfile,onAuthStateChanged,pageIdFromPath,serverTimestamp,setDoc,signOut,subjectFromPage,writeBatch
} from './firebase-core.js';
import {attemptIdFromScoreId,bestScore,discardLegacyScores,highestScores} from './stats-utils.js';
import {clean,correctAnswerFrom,userAnswerFrom} from './attempt-utils.js';
import {SECOND_VOCAB_ACCESS_KEY} from './study-quiz-core.js';

const SPECIAL_PAGES=new Set(['index','me','manage','history','login','access-admin']);
const pageId=pageIdFromPath();
const subject=subjectFromPage(pageId);
let currentSession=null;
let activity=null;
let scoreQueue=Promise.resolve();
let quizStartedAt=null;
let accessConfigPromise=null;
const recordedScores=new Set();
const SCORE_ERA='firebase-v1';
const nativeStorageSet=Storage.prototype.setItem;

function reveal(){
  if(window.NX_AUTH_TIMEOUT) clearTimeout(window.NX_AUTH_TIMEOUT);
  document.documentElement.classList.remove('nx-auth-pending');
}

function normalizedName(value){
  return String(value||'').normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase('zh-Hant');
}

function namedAccess(session,value){
  if(session.profile.role==='admin') return true;
  const current=normalizedName(session.profile.nameKey||session.profile.name);
  return String(value||'').split(',').map(normalizedName).filter(Boolean).includes(current);
}

function loadAccessConfig(session){
  if(session.preview) return Promise.resolve({});
  if(!accessConfigPromise) accessConfigPromise=getDoc(doc(db,'settings','system')).then(function(snapshot){return snapshot.exists()?snapshot.data():{};});
  return accessConfigPromise;
}

async function grantedAccess(session,key){
  return (await accessState(session,key)).allowed;
}

async function accessState(session,key){
  if(session.profile.role==='admin') return{configured:true,allowed:true};
  if(!key) return{configured:false,allowed:false};
  const config=await loadAccessConfig(session),list=config[key],configured=Array.isArray(list);
  return{configured,allowed:configured&&list.includes(session.user.uid)};
}

async function setSession(session){
  clearAuthTransition();
  session.contentAccess={secondVocab:(await accessState(session,SECOND_VOCAB_ACCESS_KEY)).allowed,magWeek1:(await accessState(session,'magWeek1AllowedUids')).allowed,magWeek3:(await accessState(session,'magWeek3AllowedUids')).allowed,magWeek4:(await accessState(session,'magWeek4AllowedUids')).allowed,mag1123:(await accessState(session,'mag1123AllowedUids')).allowed,bookL6:(await accessState(session,'bookL6AllowedUids')).allowed,bookReview46:(await accessState(session,'bookReview46AllowedUids')).allowed,bookL4:(await accessState(session,'bookL4AllowedUids')).allowed,bookL5:(await accessState(session,'bookL5AllowedUids')).allowed};
  currentSession=session;window.NX_SESSION=session;
  document.querySelectorAll('[data-admin-visible]').forEach(function(element){
    element.hidden=session.profile.role!=='admin';
  });
  document.querySelectorAll('[data-user-visible]').forEach(function(element){
    if(element.dataset.accessVisible||element.dataset.accessGroup)return;
    element.hidden=!namedAccess(session,element.dataset.userVisible);
  });
  const accessElements=Array.from(document.querySelectorAll('[data-access-visible]'));
  for(const element of accessElements){
    const state=await accessState(session,element.dataset.accessVisible);
    const allowedByName=!state.configured&&namedAccess(session,element.dataset.userVisible);
    element.hidden=!allowedByName&&!state.allowed;
  }
  const accessGroups=Array.from(document.querySelectorAll('[data-access-group]'));
  for(const element of accessGroups){
    const keys=String(element.dataset.accessGroup||'').split(',').map(function(key){return key.trim();}).filter(Boolean);
    let allowed=false;
    for(const key of keys){if((await accessState(session,key)).allowed){allowed=true;break;}}
    const legacyState=await accessState(session,element.dataset.userAccessKey);
    if(!legacyState.configured&&namedAccess(session,element.dataset.userVisible))allowed=true;
    element.hidden=!allowed;
  }
  window.dispatchEvent(new CustomEvent('nx:auth-ready',{detail:session}));
}

async function allowPage(session){
  // The new preview and management pages never inherit legacy named-user grants.
  if(document.documentElement.dataset.adminStrict==='true'){
    if(session.profile.role==='admin')return true;
    location.replace('index.html');return false;
  }
  const state=await accessState(session,document.documentElement.dataset.accessKey);
  const allowedByName=!state.configured&&namedAccess(session,document.documentElement.dataset.userAllow);
  const allowedByGrant=state.allowed;
  if(document.documentElement.dataset.adminOnly==='true'&&session.profile.role!=='admin'&&!allowedByName&&!allowedByGrant){
    location.replace(document.documentElement.dataset.adminFallback||'index.html');
    return false;
  }
  return true;
}

function nextLoginUrl(){
  const next=location.pathname.split('/').pop()+(location.search||'')+(location.hash||'');
  return 'login.html?next='+encodeURIComponent(next||'index.html');
}

function initial(value){return Array.from(String(value||'？').trim())[0]||'？';}

function injectAccount(session){
  document.body.classList.add('nx-has-account');
  const root=document.createElement('div');root.className='nx-account';
  const button=document.createElement('button');button.type='button';button.className='nx-account__button';
  button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','開啟帳戶選單');
  const avatar=document.createElement('span');avatar.className='nx-account__avatar';avatar.textContent=initial(session.profile.name);
  const copy=document.createElement('span');copy.className='nx-account__copy';
  const name=document.createElement('span');name.className='nx-account__name';name.textContent=session.profile.name;
  const role=document.createElement('span');role.className='nx-account__role';role.textContent=session.profile.role==='admin'?'管理員':'學習者';
  copy.append(name,role);button.append(avatar,copy);
  const menu=document.createElement('div');menu.className='nx-account__menu';menu.hidden=true;
  const me=document.createElement('a');me.href='me.html';me.textContent='我的學習狀況';menu.append(me);
  if(session.profile.role==='admin'){
    const manage=document.createElement('a');manage.href='manage.html';manage.textContent='管理中心';menu.append(manage);
  }
  const logout=document.createElement('button');logout.type='button';logout.className='nx-danger';logout.textContent='登出';menu.append(logout);
  button.addEventListener('click',function(event){
    event.stopPropagation();menu.hidden=!menu.hidden;button.setAttribute('aria-expanded',String(!menu.hidden));
  });
  document.addEventListener('click',function(event){if(!root.contains(event.target)){menu.hidden=true;button.setAttribute('aria-expanded','false');}});
  document.addEventListener('keydown',function(event){if(event.key==='Escape'&&!menu.hidden){menu.hidden=true;button.setAttribute('aria-expanded','false');button.focus();}});
  logout.addEventListener('click',async function(){logout.disabled=true;await flushActivity();await signOut(auth);location.replace('login.html');});
  root.append(button,menu);(document.querySelector('[data-account-slot]')||document.body).append(root);
}

function isStudyPage(){return !SPECIAL_PAGES.has(pageId)&&!pageId.startsWith('s-');}

async function beginActivity(session){
  if(!isStudyPage()||isLocalPreview()) return;
  const id=crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(16).slice(2);
  const day=currentDay();
  const eventRef=doc(db,'users',session.user.uid,'events',id);
  const dailyRef=doc(db,'users',session.user.uid,'daily',day);
  activity={eventRef,dailyRef,lastTick:performance.now(),pendingSeconds:0,flushing:false};
  const batch=writeBatch(db);
  batch.set(eventRef,{uid:session.user.uid,pageId,pageTitle:document.title,subject,path:location.pathname,
    startedAt:serverTimestamp(),lastSeenAt:serverTimestamp(),activeSeconds:0});
  batch.set(dailyRef,{uid:session.user.uid,day,pageViews:increment(1),activeSeconds:increment(0),
    subjectSeconds:{[subject]:increment(0)},lastActiveAt:serverTimestamp()},{merge:true});
  try{await batch.commit();}catch(error){console.warn('Activity start was not recorded',error);}
  setInterval(function(){tickActivity();flushActivity();},15000);
  document.addEventListener('visibilitychange',function(){tickActivity();if(document.hidden) flushActivity();else activity.lastTick=performance.now();});
  window.addEventListener('pagehide',function(){tickActivity();flushActivity();});
}

function tickActivity(){
  if(!activity) return;
  const now=performance.now();
  if(!document.hidden) activity.pendingSeconds+=Math.max(0,Math.min(30,(now-activity.lastTick)/1000));
  activity.lastTick=now;
}

async function flushActivity(){
  if(!activity||activity.flushing||activity.pendingSeconds<1) return;
  const seconds=Math.round(activity.pendingSeconds);activity.pendingSeconds=0;activity.flushing=true;
  const batch=writeBatch(db);
  batch.set(activity.eventRef,{uid:currentSession.user.uid,activeSeconds:increment(seconds),lastSeenAt:serverTimestamp()},{merge:true});
  batch.set(activity.dailyRef,{uid:currentSession.user.uid,day:currentDay(),activeSeconds:increment(seconds),
    subjectSeconds:{[subject]:increment(seconds)},lastActiveAt:serverTimestamp()},{merge:true});
  try{await batch.commit();}catch(error){activity.pendingSeconds+=seconds;console.warn('Activity update was not recorded',error);}
  finally{activity.flushing=false;}
}

function textWithout(element,selectors){
  const clone=element.cloneNode(true);selectors.forEach(function(selector){clone.querySelectorAll(selector).forEach(function(el){el.remove();});});
  return clean(clone.textContent);
}

function collectWrongItems(){
  const values=[],seen=new Set(),lesson=document.title;
  function add(item){
    const key=[item.term,item.question,item.correctAnswer,item.userAnswer].join('\u0000');
    if((item.term||item.question)&&!seen.has(key)){seen.add(key);values.push(item);}
  }
  document.querySelectorAll('#rWrong .wrongrow').forEach(function(row){
    const bold=row.querySelector('b');if(!bold)return;
    const primary=clean(bold.textContent),note=clean(row.querySelector('span')?.textContent);
    let remainder=textWithout(row,['b','span']),question=primary,correct=correctAnswerFrom(remainder+' '+note);
    if(subject==='english'){
      add({term:primary,meaning:remainder,question:remainder||primary,correctAnswer:primary,
        userAnswer:userAnswerFrom(note),lesson,subject});return;
    }
    if(remainder.includes('→')){
      const parts=remainder.split('→');question=clean(primary+' '+parts.shift());correct=clean(parts.join('→'))||correct;
    }else if(pageId==='ch-glyph'&&remainder){question=remainder;correct=primary;}
    add({question,correctAnswer:correct,userAnswer:userAnswerFrom(note),lesson,subject});
  });
  document.querySelectorAll('#rWrong .wi').forEach(function(row){
    add({question:clean(row.querySelector('.qq')?.textContent),correctAnswer:clean(row.querySelector('.aa')?.textContent),
      userAnswer:userAnswerFrom(row.querySelector('.mine')?.textContent),lesson,subject});
  });
  document.querySelectorAll('.q.wrong').forEach(function(row){
    const correct=clean(row.querySelector('.answer b')?.textContent);if(!correct)return;
    add({term:subject==='english'?correct:'',question:clean(row.querySelector('.prompt,.qtext')?.textContent)||correct,
      correctAnswer:correct,userAnswer:'',lesson,subject});
  });
  return values.slice(0,30);
}

function collectAttemptMeta(score,stamp){
  const sources=['rLine','rDetail'].map(function(id){return document.getElementById(id)?.textContent||'';});
  document.querySelectorAll('.result').forEach(function(el){sources.push(el.textContent||'');});
  let correctCount=null,totalQuestions=null;
  for(const source of sources){const match=source.match(/(\d+)\s*\/\s*(\d+)/);if(match){correctCount=Number(match[1]);totalQuestions=Number(match[2]);break;}}
  if(pageId==='ch-dictation'){correctCount=Number(score)===100?1:0;totalQuestions=1;}
  const durationSeconds=quizStartedAt?Math.max(1,Math.round((stamp-quizStartedAt)/1000)):null;
  return{correctCount,totalQuestions,durationSeconds};
}

async function recordAttempt(id,score,at){
  if(!currentSession||isLocalPreview()) return;
  const stamp=Number(at)||Date.now();
  const dedupe=location.pathname+'|'+stamp;
  if(recordedScores.has(dedupe)) return;recordedScores.add(dedupe);
  const attemptId=id+'-'+stamp+'-'+Math.random().toString(36).slice(2,8);
  const attemptRef=doc(db,'users',currentSession.user.uid,'attempts',attemptId);
  const meta=collectAttemptMeta(score,stamp);
  const batch=writeBatch(db);
  batch.set(attemptRef,{uid:currentSession.user.uid,pageId:id,pageTitle:document.title,subject:subjectFromPage(id),
    score:Number(score),wrongItems:collectWrongItems(),correctCount:meta.correctCount,totalQuestions:meta.totalQuestions,
    durationSeconds:meta.durationSeconds,completedAtMs:stamp,at:serverTimestamp(),path:location.pathname});
  batch.set(doc(db,'users',currentSession.user.uid,'daily',currentDay()),{uid:currentSession.user.uid,day:currentDay(),
    quizAttempts:increment(1),lastActiveAt:serverTimestamp()},{merge:true});
  try{await batch.commit();quizStartedAt=null;}
  catch(error){recordedScores.delete(dedupe);console.warn('Quiz attempt was not recorded',error);}
}

function patchScoreStorage(){
  const original=Storage.prototype.setItem;
  if(original.__nxPatched) return;
  ['startBtn','btnStart','againWrong','btnRetryWrong'].forEach(function(id){document.getElementById(id)?.addEventListener('click',function(){quizStartedAt=Date.now();});});
  const writtenAnswer=document.getElementById('answer');
  if(writtenAnswer)writtenAnswer.addEventListener('input',function(){if(!quizStartedAt)quizStartedAt=Date.now();});
  function patched(key,value){
    if(this===localStorage&&String(key).startsWith('nx:score:')){
      const current=Number(localStorage.getItem(String(key))),incoming=Number(value);
      const highest=bestScore(current,incoming);
      original.call(this,key,highest===null?value:String(highest));
      const rawId=String(key).slice('nx:score:'.length);
      const id=attemptIdFromScoreId(rawId);if(!id)return;
      setTimeout(function(){
        const at=Number(localStorage.getItem('nx:time:'+rawId))||Date.now();
        scoreQueue=scoreQueue.then(function(){return recordAttempt(id,incoming,at);});
      },0);
      return;
    }
    original.call(this,key,value);
  }
  patched.__nxPatched=true;Storage.prototype.setItem=patched;
}

async function syncEnglishHighScores(session){
  if(pageId!=='s-english'||session.preview)return;
  const cards=Array.from(document.querySelectorAll('.it[data-id]'));if(!cards.length)return;
  const snapshot=await getDocs(collection(db,'users',session.user.uid,'attempts'));
  const cloud=highestScores(snapshot.docs.map(function(item){return item.data();}));
  cards.forEach(function(card){
    const id=card.dataset.id,badge=card.querySelector('[data-badge]');if(!id||!badge)return;
    const stored=localStorage.getItem('nx:score:'+id),local=stored===null?null:Number(stored);
    const highest=bestScore(local,cloud.get(id));
    if(highest===null)return;
    try{nativeStorageSet.call(localStorage,'nx:score:'+id,String(highest));}catch(error){}
    badge.className='badge sc';badge.textContent=Math.round(highest)+'%';
  });
}

function clearOldLocalScores(){
  try{
    return discardLegacyScores(localStorage,SCORE_ERA);
  }catch(error){console.warn('Legacy scores could not be cleared',error);return false;}
}

async function start(){
  try{localStorage.removeItem('nx:hide');}catch(error){}
  if(isLocalPreview()){
    const role=new URLSearchParams(location.search).get('role')==='admin'?'admin':'user';
    const session={user:{uid:'preview-user'},profile:{uid:'preview-user',name:role==='admin'?'Chen 管理員':'測試同學',role},preview:true};
    if(!await allowPage(session))return;
    await setSession(session);reveal();injectAccount(session);return;
  }
  try{await authStateReady;}
  catch(error){console.error(error);showConnectionError(true);return;}
  onAuthStateChanged(auth,async function(user){
    try{
      if(!user){location.replace(nextLoginUrl()+(consumeAuthTransition()?'&error=session-lost':''));return;}
      const profile=await loadProfile(user.uid);
      if(!profile){await signOut(auth);location.replace('login.html?error=profile');return;}
      if(clearOldLocalScores()){location.reload();return;}
      const session={user,profile};if(!await allowPage(session))return;
      await setSession(session);reveal();injectAccount(session);patchScoreStorage();
      syncEnglishHighScores(session).catch(function(error){console.warn('Highest English scores could not be loaded',error);});
      updateProfileLogin(session).catch(function(error){console.warn('Login timestamp was not updated',error);});
      beginActivity(session);
    }catch(error){console.error(error);showConnectionError(false);}
  },function(error){console.error(error);showConnectionError(false);});
}

async function updateProfileLogin(session){
  // Keep the existing identity fields and role untouched.
  await setDoc(doc(db,'users',session.user.uid),{uid:session.user.uid,lastLoginAt:serverTimestamp()},{merge:true});
}

function showConnectionError(storageUnavailable){
  const copy=storageUnavailable?'這個瀏覽器無法保存登入狀態，請用右上角選單改在 Safari 或 Chrome 開啟。':'目前無法確認帳戶狀態，為了保護資料，頁面沒有繼續載入。';
  reveal();document.body.innerHTML='<div class="nx-connection-error"><div class="nx-connection-error__card"><h1>無法連上登入服務</h1><p>'+copy+'</p><button type="button" id="nxRetry">重新整理</button></div></div>';
  document.getElementById('nxRetry').addEventListener('click',function(){location.reload();});
}

start();
